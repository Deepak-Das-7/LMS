import { env } from "@/config/env";
import { connectDB } from "@/lib/db/connect";
import { AIQuotaUsage } from "@/models/AIQuotaUsage";
import { AiQuotaExceededError } from "@/lib/ai/types";

export interface OrgBudgetUsageRecord {
  dateKey: string;
  totalRequests: number;
  totalTokens: number;
  byProvider: Record<string, { requests: number; tokens: number; failures: number }>;
}

export interface OrgBudgetStore {
  reserveAtomic(params: {
    organizationId: string;
    dateKey: string;
    estimatedTokens: number;
    requestLimit: number;
    tokenLimit: number;
  }): Promise<{
    allowed: boolean;
    reason?: "ORG_REQUEST_LIMIT" | "ORG_TOKEN_LIMIT";
    totalRequests: number;
    totalTokens: number;
  }>;
  settleAtomic(params: {
    organizationId: string;
    dateKey: string;
    provider: string;
    estimatedTokens: number;
    actualTokens: number;
    failed?: boolean;
  }): Promise<void>;
  getUsage(organizationId: string, dateKey: string): Promise<OrgBudgetUsageRecord>;
}

/**
 * Mongo-backed atomic budget store using conditional `findOneAndUpdate` so
 * burst concurrent calls cannot exceed AI_DAILY_ORG_REQUEST_LIMIT or AI_DAILY_ORG_TOKEN_LIMIT.
 */
export const mongoOrgBudgetStore: OrgBudgetStore = {
  async reserveAtomic({
    organizationId,
    dateKey,
    estimatedTokens,
    requestLimit,
    tokenLimit,
  }) {
    await connectDB();

    // Step 1: Ensure today's usage document exists idempotently
    try {
      await AIQuotaUsage.findOneAndUpdate(
        { organizationId, dateKey },
        {
          $setOnInsert: {
            organizationId,
            dateKey,
            totalRequests: 0,
            totalTokens: 0,
            byProvider: {},
          },
        },
        { upsert: true, returnDocument: "after" }
      );
    } catch {
      // Ignore concurrent upsert E11000 race; document now exists
    }

    // Step 2: Conditional atomic reservation before upstream dispatch
    const reserveTokens = Math.max(0, Math.floor(estimatedTokens));
    const updated = await AIQuotaUsage.findOneAndUpdate(
      {
        organizationId,
        dateKey,
        totalRequests: { $lt: requestLimit },
        totalTokens: { $lt: tokenLimit },
      },
      {
        $inc: {
          totalRequests: 1,
          totalTokens: reserveTokens,
        },
      },
      { returnDocument: "after" }
    ).lean();

    if (!updated) {
      const snap = await AIQuotaUsage.findOne({ organizationId, dateKey }).lean();
      const totalReqs = snap?.totalRequests ?? requestLimit;
      const totalToks = snap?.totalTokens ?? 0;
      const reason =
        totalReqs >= requestLimit ? "ORG_REQUEST_LIMIT" : "ORG_TOKEN_LIMIT";
      return {
        allowed: false,
        reason,
        totalRequests: totalReqs,
        totalTokens: totalToks,
      };
    }

    return {
      allowed: true,
      totalRequests: updated.totalRequests,
      totalTokens: updated.totalTokens,
    };
  },

  async settleAtomic({
    organizationId,
    dateKey,
    provider,
    estimatedTokens,
    actualTokens,
    failed,
  }) {
    await connectDB();

    if (failed) {
      // Release the pre-reserved 1 request + estimated tokens on upstream failure before completion
      await AIQuotaUsage.findOneAndUpdate(
        { organizationId, dateKey },
        {
          $inc: {
            totalRequests: -1,
            totalTokens: -Math.max(0, Math.floor(estimatedTokens)),
            [`byProvider.${provider}.failures`]: 1,
          },
        }
      );
      await AIQuotaUsage.updateMany(
        {
          organizationId,
          dateKey,
          $or: [{ totalRequests: { $lt: 0 } }, { totalTokens: { $lt: 0 } }],
        },
        { $max: { totalRequests: 0, totalTokens: 0 } }
      ).catch(() => {});
      return;
    }

    const tokenDelta = Math.floor(actualTokens) - Math.max(0, Math.floor(estimatedTokens));
    await AIQuotaUsage.findOneAndUpdate(
      { organizationId, dateKey },
      {
        $inc: {
          totalTokens: tokenDelta,
          [`byProvider.${provider}.requests`]: 1,
          [`byProvider.${provider}.tokens`]: Math.max(0, Math.floor(actualTokens)),
        },
      },
      { upsert: true }
    );
    if (tokenDelta < 0) {
      await AIQuotaUsage.updateOne(
        { organizationId, dateKey, totalTokens: { $lt: 0 } },
        { $set: { totalTokens: 0 } }
      ).catch(() => {});
    }
  },

  async getUsage(organizationId, dateKey) {
    await connectDB();
    const doc = await AIQuotaUsage.findOne({ organizationId, dateKey }).lean();
    return {
      dateKey,
      totalRequests: doc?.totalRequests || 0,
      totalTokens: doc?.totalTokens || 0,
      byProvider:
        (doc?.byProvider as Record<
          string,
          { requests: number; tokens: number; failures: number }
        >) || {},
    };
  },
};

export function createInMemoryOrgBudgetStore(): OrgBudgetStore {
  const store = new Map<
    string,
    {
      totalRequests: number;
      totalTokens: number;
      byProvider: Record<string, { requests: number; tokens: number; failures: number }>;
    }
  >();

  const getOrInit = (orgId: string, dateKey: string) => {
    const key = `${orgId}:${dateKey}`;
    let entry = store.get(key);
    if (!entry) {
      entry = { totalRequests: 0, totalTokens: 0, byProvider: {} };
      store.set(key, entry);
    }
    return entry;
  };

  return {
    async reserveAtomic({
      organizationId,
      dateKey,
      estimatedTokens,
      requestLimit,
      tokenLimit,
    }) {
      const entry = getOrInit(organizationId, dateKey);
      if (entry.totalRequests >= requestLimit) {
        return {
          allowed: false,
          reason: "ORG_REQUEST_LIMIT",
          totalRequests: entry.totalRequests,
          totalTokens: entry.totalTokens,
        };
      }
      if (entry.totalTokens >= tokenLimit) {
        return {
          allowed: false,
          reason: "ORG_TOKEN_LIMIT",
          totalRequests: entry.totalRequests,
          totalTokens: entry.totalTokens,
        };
      }
      entry.totalRequests += 1;
      entry.totalTokens += Math.max(0, Math.floor(estimatedTokens));
      return {
        allowed: true,
        totalRequests: entry.totalRequests,
        totalTokens: entry.totalTokens,
      };
    },

    async settleAtomic({
      organizationId,
      dateKey,
      provider,
      estimatedTokens,
      actualTokens,
      failed,
    }) {
      const entry = getOrInit(organizationId, dateKey);
      if (!entry.byProvider[provider]) {
        entry.byProvider[provider] = { requests: 0, tokens: 0, failures: 0 };
      }
      if (failed) {
        entry.totalRequests = Math.max(0, entry.totalRequests - 1);
        entry.totalTokens = Math.max(
          0,
          entry.totalTokens - Math.max(0, Math.floor(estimatedTokens))
        );
        entry.byProvider[provider].failures += 1;
      } else {
        entry.totalTokens = Math.max(
          0,
          entry.totalTokens + Math.floor(actualTokens) - Math.max(0, Math.floor(estimatedTokens))
        );
        entry.byProvider[provider].requests += 1;
        entry.byProvider[provider].tokens += Math.max(0, Math.floor(actualTokens));
      }
    },

    async getUsage(organizationId, dateKey) {
      const entry = getOrInit(organizationId, dateKey);
      return {
        dateKey,
        totalRequests: entry.totalRequests,
        totalTokens: entry.totalTokens,
        byProvider: entry.byProvider,
      };
    },
  };
}

export function buildOrgQuotaError(
  reason: "ORG_REQUEST_LIMIT" | "ORG_TOKEN_LIMIT",
  totalRequests: number,
  totalTokens: number,
  requestLimit = env.AI_DAILY_ORG_REQUEST_LIMIT,
  tokenLimit = env.AI_DAILY_ORG_TOKEN_LIMIT
): AiQuotaExceededError {
  if (reason === "ORG_REQUEST_LIMIT") {
    return new AiQuotaExceededError(
      `Daily organization AI request quota exhausted (${totalRequests}/${requestLimit}). Resets at 00:00 UTC.`,
      "ORG_REQUEST_LIMIT"
    );
  }
  return new AiQuotaExceededError(
    `Daily organization AI token quota exhausted (${totalTokens}/${tokenLimit}). Resets at 00:00 UTC.`,
    "ORG_TOKEN_LIMIT"
  );
}

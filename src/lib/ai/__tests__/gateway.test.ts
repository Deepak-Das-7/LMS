import assert from "node:assert/strict";
import test from "node:test";
import { createInMemoryOrgBudgetStore } from "@/lib/ai/budget";
import { redactSecrets, resolveKeyGroupBuckets } from "@/lib/ai/config";
import { createAiGateway, type GatewayClock } from "@/lib/ai/gateway";
import { AiQuotaExceededError, type AiGatewayMetric } from "@/lib/ai/types";

interface ScheduledTimer {
  id: number;
  fireAt: number;
  fn: () => void;
  cancelled: boolean;
}

/**
 * Deterministic virtual event-loop clock so burst queueing, RPM token bucket refills,
 * Retry-After backoffs, and timeout/abort tests execute in milliseconds with zero flakiness.
 */
function createVirtualClock(initialNow = 1_800_000_000_000): {
  clock: GatewayClock;
  stop: () => void;
} {
  let currentNow = initialNow;
  let nextTimerId = 1;
  let stopped = false;
  const timers: ScheduledTimer[] = [];
  let pumpScheduled = false;

  const schedulePump = () => {
    if (pumpScheduled || stopped) return;
    pumpScheduled = true;
    setImmediate(() => {
      pumpScheduled = false;
      if (stopped) return;
      const active = timers
        .filter((t) => !t.cancelled)
        .sort((a, b) => a.fireAt - b.fireAt);
      if (active.length === 0) return;

      const earliest = active[0];
      if (earliest.fireAt > currentNow) {
        currentNow = earliest.fireAt;
      }
      earliest.cancelled = true;
      earliest.fn();

      // Re-pump if more virtual timers remain
      if (timers.some((t) => !t.cancelled)) {
        schedulePump();
      }
    });
  };

  const setTimer = (fn: () => void, ms: number) => {
    const id = nextTimerId++;
    timers.push({
      id,
      fireAt: currentNow + Math.max(0, ms),
      fn,
      cancelled: false,
    });
    schedulePump();
    return id as unknown as ReturnType<typeof setTimeout>;
  };

  const clearTimer = (handle: ReturnType<typeof setTimeout>) => {
    const numId = handle as unknown as number;
    const found = timers.find((t) => t.id === numId);
    if (found) found.cancelled = true;
  };

  return {
    stop: () => {
      stopped = true;
      timers.length = 0;
    },
    clock: {
      now: () => currentNow,
      setTimer,
      clearTimer,
      sleep: (ms: number, signal?: AbortSignal) =>
        new Promise<void>((resolve, reject) => {
          if (signal?.aborted) {
            reject(new Error("Request aborted"));
            return;
          }
          const timerHandle = setTimer(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
          }, ms);
          const onAbort = () => {
            clearTimer(timerHandle);
            reject(new Error("Request aborted"));
          };
          signal?.addEventListener("abort", onAbort, { once: true });
        }),
    },
  };
}

function makeGeminiOkJson(text = "ok-response", tokens = 40) {
  return new Response(
    JSON.stringify({
      candidates: [{ content: { parts: [{ text }] } }],
      usageMetadata: {
        promptTokenCount: Math.floor(tokens / 2),
        candidatesTokenCount: Math.ceil(tokens / 2),
        totalTokenCount: tokens,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function makeOpenAiOkJson(text = "ok-fallback", tokens = 35) {
  return new Response(
    JSON.stringify({
      choices: [{ message: { content: text } }],
      usage: {
        prompt_tokens: 15,
        completion_tokens: 20,
        total_tokens: tokens,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

test("1. Burst of 20 requests respects AI_CONCURRENCY_CAP and per-provider RPM via FIFO queue", async () => {
  const { clock, stop } = createVirtualClock();
  let inFlight = 0;
  let maxObservedInFlight = 0;
  const callTimestamps: number[] = [];

  const gw = createAiGateway({
    clock,
    globalConcurrencyCap: 2,
    maxQueueWaitMs: 300_000,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini"],
    providers: {
      gemini: {
        keys: [{ keyIndex: 0, secret: "AIzaTestKeyZero00001", bucketId: "b0" }],
        limits: { rpm: 5, tpm: 500_000, rpd: 1000, concurrency: 2 },
      },
    },
    fetchFn: (async (_input, init) => {
      inFlight += 1;
      maxObservedInFlight = Math.max(maxObservedInFlight, inFlight);
      callTimestamps.push(clock.now());
      try {
        await clock.sleep(50, init?.signal ?? undefined);
        return makeGeminiOkJson("burst-ok", 25);
      } finally {
        inFlight -= 1;
      }
    }) as typeof fetch,
  });

  try {
    const startNow = clock.now();
    const results = await Promise.all(
      Array.from({ length: 20 }, (_, idx) =>
        gw.chat({
          ctx: { organizationId: "org-burst", actorRole: "TEACHER", task: "test" },
          systemPrompt: "sys",
          prompt: `prompt-${idx}`,
        })
      )
    );

    assert.equal(results.length, 20);
    assert.equal(maxObservedInFlight, 2, "Must never exceed global AI_CONCURRENCY_CAP=2");
    assert.equal(inFlight, 0, "All concurrency slots must be released cleanly");
    const elapsedMs = clock.now() - startNow;
    assert.ok(
      elapsedMs >= 168_000,
      `20 calls at 5 RPM with burst bucket 5 requires >=168s virtual time, got ${elapsedMs}ms`
    );
    assert.equal(gw.getObservabilitySummary().queuedWaiters, 0);
  } finally {
    stop();
  }
});

test("2. 429 triggers Retry-After jittered backoff and retry, then falls back cleanly to next provider", async () => {
  const { clock, stop } = createVirtualClock();
  const geminiTimes: number[] = [];
  const groqTimes: number[] = [];
  const metrics: AiGatewayMetric[] = [];

  const gw = createAiGateway({
    clock,
    randomFn: () => 0.5,
    maxRetries: 2,
    retryBaseMs: 500,
    retryMaxMs: 8000,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini", "groq"],
    providers: {
      gemini: {
        keys: [{ keyIndex: 0, secret: "AIzaTestKeyOne00001", bucketId: "b0" }],
        limits: { rpm: 60, tpm: 500_000, rpd: 1000, concurrency: 2, failureThreshold: 5 },
      },
      groq: {
        keys: [{ keyIndex: 0, secret: "gsk_TestKeyOne00001", bucketId: "b0" }],
        limits: { rpm: 60, tpm: 500_000, rpd: 1000, concurrency: 2 },
      },
    },
    logFn: (_level, m) => metrics.push(m),
    fetchFn: (async (input) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.includes("generativelanguage.googleapis.com")) {
        geminiTimes.push(clock.now());
        return new Response(JSON.stringify({ error: { message: "Rate limit hit" } }), {
          status: 429,
          headers: { "Retry-After": "2" },
        });
      }
      if (url.includes("api.groq.com")) {
        groqTimes.push(clock.now());
        return makeOpenAiOkJson("groq-fallback-success", 42);
      }
      throw new Error(`Unexpected URL ${url}`);
    }) as typeof fetch,
  });

  try {
    const res = await gw.chat({
      ctx: { organizationId: "org-fallback", actorRole: "TEACHER", task: "test" },
      systemPrompt: "sys",
      prompt: "hello",
    });

    assert.equal(res.provider, "groq");
    assert.equal(res.text, "groq-fallback-success");
    assert.equal(geminiTimes.length, 3, "1 initial try + 2 retries on 429 before fallback");
    assert.equal(groqTimes.length, 1);
    assert.ok(
      geminiTimes[1] - geminiTimes[0] >= 2000,
      `Must respect Retry-After: 2 (2000ms), got ${geminiTimes[1] - geminiTimes[0]}ms`
    );
    assert.ok(
      geminiTimes[2] - geminiTimes[1] >= 2000,
      `Retry backoff must not immediately hit same key`
    );
    assert.equal(metrics.filter((m) => m.provider === "gemini" && m.status === 429).length, 3);
  } finally {
    stop();
  }
});

test("3. Multi-key LRU rotation cycles cleanly across N configured keys", async () => {
  const { clock, stop } = createVirtualClock();
  const seenKeysOrder: string[] = [];

  const gw = createAiGateway({
    clock,
    globalConcurrencyCap: 3,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini"],
    providers: {
      gemini: {
        keys: [
          { keyIndex: 0, secret: "AIzaRotateKeyZero1111", bucketId: "proj0" },
          { keyIndex: 1, secret: "AIzaRotateKeyOne2222", bucketId: "proj1" },
          { keyIndex: 2, secret: "AIzaRotateKeyTwo3333", bucketId: "proj2" },
        ],
        limits: { rpm: 100, tpm: 500_000, rpd: 1000, concurrency: 3 },
      },
    },
    fetchFn: (async (input) => {
      const url = typeof input === "string" ? input : input.toString();
      const keyParam = new URL(url).searchParams.get("key") || "";
      seenKeysOrder.push(keyParam);
      await clock.sleep(10);
      return makeGeminiOkJson("ok", 20);
    }) as typeof fetch,
  });

  try {
    const keyIndices: number[] = [];
    for (let i = 0; i < 6; i += 1) {
      const out = await gw.chat({
        ctx: { organizationId: "org-rotate", actorRole: "TEACHER", task: "test" },
        systemPrompt: "sys",
        prompt: `p-${i}`,
      });
      keyIndices.push(out.keyIndex);
    }

    assert.deepEqual(keyIndices, [0, 1, 2, 0, 1, 2]);
    assert.deepEqual(seenKeysOrder, [
      "AIzaRotateKeyZero1111",
      "AIzaRotateKeyOne2222",
      "AIzaRotateKeyTwo3333",
      "AIzaRotateKeyZero1111",
      "AIzaRotateKeyOne2222",
      "AIzaRotateKeyTwo3333",
    ]);
  } finally {
    stop();
  }
});

test("4. Shared quota-bucket grouping prevents key rotation from bypassing shared limits", async () => {
  const { clock, stop } = createVirtualClock();
  // Verify comma + JSON group parsing helpers
  assert.deepEqual(resolveKeyGroupBuckets(3, "projA,projA,projB"), ["projA", "projA", "projB"]);
  assert.deepEqual(resolveKeyGroupBuckets(3, '{"0":"shared","1":"shared"}'), [
    "shared",
    "shared",
    "bucket-2",
  ]);

  let upstreamCalls = 0;
  const gw = createAiGateway({
    clock,
    globalConcurrencyCap: 3,
    maxRetries: 0,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini"],
    providers: {
      gemini: {
        // Key 0 and Key 1 share projA; Key 2 is on projB. RPD=2 per bucket -> total max 4, NOT 6!
        keys: [
          { keyIndex: 0, secret: "AIzaSharedA_00001", bucketId: "projA" },
          { keyIndex: 1, secret: "AIzaSharedA_00002", bucketId: "projA" },
          { keyIndex: 2, secret: "AIzaSharedB_00003", bucketId: "projB" },
        ],
        limits: { rpm: 100, tpm: 500_000, rpd: 2, concurrency: 3 },
      },
    },
    fetchFn: (async () => {
      upstreamCalls += 1;
      return makeGeminiOkJson("bucket-ok", 20);
    }) as typeof fetch,
  });

  try {
    const usedBuckets: string[] = [];
    for (let i = 0; i < 4; i += 1) {
      const out = await gw.chat({
        ctx: { organizationId: "org-buckets", actorRole: "TEACHER", task: "test" },
        systemPrompt: "sys",
        prompt: `b-${i}`,
      });
      usedBuckets.push(out.bucketId);
    }

    assert.equal(upstreamCalls, 4);
    assert.equal(usedBuckets.filter((b) => b === "projA").length, 2);
    assert.equal(usedBuckets.filter((b) => b === "projB").length, 2);

    await assert.rejects(
      () =>
        gw.chat({
          ctx: { organizationId: "org-buckets", actorRole: "TEACHER", task: "test" },
          systemPrompt: "sys",
          prompt: "b-5-must-fail",
        }),
      /quota buckets exhausted|failed or skipped/i
    );
    assert.equal(upstreamCalls, 4, "5th call must be blocked cleanly without bypassing shared projA limit");
  } finally {
    stop();
  }
});

test("5. Atomic org daily request and token budgets enforce caps before dispatch", async () => {
  const { clock, stop } = createVirtualClock();
  let reqFetchCount = 0;

  const budgetStore = createInMemoryOrgBudgetStore();
  const gwReqCap = createAiGateway({
    clock,
    globalConcurrencyCap: 5,
    orgRequestLimit: 3,
    orgTokenLimit: 100_000,
    orgBudgetStore: budgetStore,
    llmProviderOrder: ["gemini"],
    providers: {
      gemini: {
        keys: [{ keyIndex: 0, secret: "AIzaOrgLimitKey001", bucketId: "b0" }],
        limits: { rpm: 100, tpm: 500_000, rpd: 1000, concurrency: 5 },
      },
    },
    fetchFn: (async () => {
      reqFetchCount += 1;
      await clock.sleep(10);
      return makeGeminiOkJson("budget-ok", 30);
    }) as typeof fetch,
  });

  // Token cap test instance
  let tokFetchCount = 0;
  const gwTokenCap = createAiGateway({
    clock,
    globalConcurrencyCap: 4,
    orgRequestLimit: 100,
    orgTokenLimit: 120,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini"],
    providers: {
      gemini: {
        keys: [{ keyIndex: 0, secret: "AIzaOrgTokenKey001", bucketId: "b0" }],
        limits: { rpm: 100, tpm: 500_000, rpd: 1000, concurrency: 4 },
      },
    },
    fetchFn: (async () => {
      tokFetchCount += 1;
      return makeGeminiOkJson("tok-ok", 130);
    }) as typeof fetch,
  });

  try {
    const settled = await Promise.allSettled(
      Array.from({ length: 20 }, (_, i) =>
        gwReqCap.chat({
          ctx: { organizationId: "org-atomic", actorRole: "TEACHER", task: "test" },
          systemPrompt: "s",
          prompt: `msg-${i}`,
        })
      )
    );

    const successes = settled.filter((r) => r.status === "fulfilled");
    const failures = settled.filter((r) => r.status === "rejected");

    assert.equal(successes.length, 3);
    assert.equal(failures.length, 17);
    assert.equal(reqFetchCount, 3, "Atomic pre-dispatch budget must prevent blocked calls from reaching upstream");
    for (const f of failures) {
      assert.ok(f.reason instanceof AiQuotaExceededError);
      assert.equal(f.reason.status, 429);
      assert.equal(f.reason.code, "ORG_REQUEST_LIMIT");
    }

    // Token limit test: first call succeeds using 130 > 120; second call is atomically blocked
    await gwTokenCap.chat({
      ctx: { organizationId: "org-tok", actorRole: "TEACHER", task: "test" },
      systemPrompt: "s",
      prompt: "first",
    });
    await assert.rejects(
      () =>
        gwTokenCap.chat({
          ctx: { organizationId: "org-tok", actorRole: "TEACHER", task: "test" },
          systemPrompt: "s",
          prompt: "second",
        }),
      (err: unknown) =>
        err instanceof AiQuotaExceededError &&
        err.code === "ORG_TOKEN_LIMIT" &&
        err.status === 429
    );
    assert.equal(tokFetchCount, 1);
  } finally {
    stop();
  }
});

test("6. Secret keys never leak into structured logs, thrown errors, or health snapshots", async () => {
  const { clock, stop } = createVirtualClock();
  const capturedLogs: AiGatewayMetric[] = [];
  const geminiSecret = "AIzaVerySecretGeminiKey987654321";
  const groqSecret = "gsk_VerySecretGroqKey987654321";
  const orSecret = "sk-or-VerySecretOpenRouter987654";

  assert.equal(
    redactSecrets(`Failed URL https://x.test?key=${geminiSecret} Header Bearer ${groqSecret}`),
    "Failed URL https://x.test?key=[REDACTED] Header Bearer [REDACTED]"
  );

  const gw = createAiGateway({
    clock,
    maxRetries: 0,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini", "groq", "openrouter"],
    providers: {
      gemini: { keys: [{ keyIndex: 0, secret: geminiSecret, bucketId: "b0" }] },
      groq: { keys: [{ keyIndex: 0, secret: groqSecret, bucketId: "b0" }] },
      openrouter: { keys: [{ keyIndex: 0, secret: orSecret, bucketId: "b0" }] },
    },
    logFn: (_level, m) => capturedLogs.push(m),
    fetchFn: (async (input, init) => {
      const url = typeof input === "string" ? input : input.toString();
      const auth =
        (init?.headers as Record<string, string> | undefined)?.Authorization || "";
      // Deliberately echo secret inside upstream error response body
      return new Response(
        `Upstream rejected url=${url} auth=${auth} key=${geminiSecret}`,
        { status: 401 }
      );
    }) as typeof fetch,
  });

  try {
    let thrownMessage = "";
    try {
      await gw.chat({
        ctx: { organizationId: "org-sec", actorRole: "TEACHER", task: "test" },
        systemPrompt: "sys",
        prompt: "hi",
      });
    } catch (err) {
      thrownMessage = err instanceof Error ? err.message : String(err);
    }

    const dump = JSON.stringify({
      thrownMessage,
      capturedLogs,
      observability: gw.getObservabilitySummary(),
    });

    assert.ok(!dump.includes(geminiSecret), "Gemini API key leaked!");
    assert.ok(!dump.includes(groqSecret), "Groq API key leaked!");
    assert.ok(!dump.includes(orSecret), "OpenRouter API key leaked!");
    assert.ok(dump.includes("[REDACTED]"));
  } finally {
    stop();
  }
});

test("7. Timeouts and caller cancellation release concurrency slots and aux adapters work through gateway", async () => {
  const { clock, stop } = createVirtualClock();

  const gw = createAiGateway({
    clock,
    globalConcurrencyCap: 1,
    requestTimeoutMs: 250,
    maxRetries: 0,
    orgBudgetStore: createInMemoryOrgBudgetStore(),
    llmProviderOrder: ["gemini"],
    imageProviderOrder: ["pollinations", "huggingface"],
    ttsProviderOrder: ["edge_tts", "heygen"],
    providers: {
      gemini: { keys: [{ keyIndex: 0, secret: "AIzaTimeoutKey0001", bucketId: "b0" }] },
      pollinations: { limits: { rpm: 30, concurrency: 1 } },
      huggingface: { keys: [{ keyIndex: 0, secret: "hf_TestToken00001", bucketId: "b0" }] },
      edge_tts: { limits: { rpm: 30, concurrency: 1 } },
      heygen: { keys: [{ keyIndex: 0, secret: "hey_TestKey00001", bucketId: "b0" }] },
      youtube: { keys: [{ keyIndex: 0, secret: "yt_TestKey00001", bucketId: "b0" }] },
    },
    edgeTtsSynthesizer: async () => Buffer.from("mp3-bytes"),
    fetchFn: (async (input, init) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.includes("hang=true") || (typeof init?.body === "string" && init.body.includes("HANG"))) {
        // Never resolves unless signal aborts
        return await new Promise<Response>((_res, rej) => {
          init?.signal?.addEventListener("abort", () => rej(new Error("aborted")), {
            once: true,
          });
        });
      }
      if (url.includes("image.pollinations.ai")) {
        // Valid PNG magic header bytes
        return new Response(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]), {
          status: 200,
        });
      }
      if (url.includes("googleapis.com/youtube/v3/search")) {
        return new Response(
          JSON.stringify({
            items: [{ id: { videoId: "dQw4w9WgXcQ" }, snippet: { title: "Lesson Video" } }],
          }),
          { status: 200 }
        );
      }
      return makeGeminiOkJson("recovered-after-cancel", 20);
    }) as typeof fetch,
  });

  try {
    // 7a. Timeout aborts call and releases slot
    await assert.rejects(() =>
      gw.chat({
        ctx: { organizationId: "org-slot", actorRole: "TEACHER", task: "test" },
        systemPrompt: "sys",
        prompt: "HANG",
      })
    );
    assert.equal(gw.getObservabilitySummary().activeGlobalConcurrency, 0);

    // 7b. Caller cancellation aborts queued/active call and releases slot
    const ac = new AbortController();
    const cancelTimer = clock.setTimer?.(() => ac.abort(), 40);
    await assert.rejects(() =>
      gw.chat({
        ctx: { organizationId: "org-slot", actorRole: "TEACHER", task: "test" },
        systemPrompt: "sys",
        prompt: "HANG",
        signal: ac.signal,
      })
    );
    if (cancelTimer) clock.clearTimer?.(cancelTimer);
    assert.equal(gw.getObservabilitySummary().activeGlobalConcurrency, 0);

    // 7c. Slot works cleanly afterward + aux adapters (Pollinations, Edge TTS, YouTube) work through gateway
    const chatOk = await gw.chat({
      ctx: { organizationId: "org-slot", actorRole: "TEACHER", task: "test" },
      systemPrompt: "sys",
      prompt: "NORMAL",
    });
    assert.equal(chatOk.text, "recovered-after-cancel");

    const img = await gw.generateImage({ prompt: "Prism diagram" });
    assert.equal(img.provider, "pollinations");
    assert.equal(img.mimeType, "image/png");

    const tts = await gw.synthesizeSpeech({ text: "Light travels in a straight line." });
    assert.equal(tts.provider, "edge_tts");
    assert.equal(tts.buffer.toString(), "mp3-bytes");

    const yt = await gw.searchYouTube({ query: "NCERT Light", maxResults: 2 });
    assert.equal(yt.usedOfficialApi, true);
    assert.equal(yt.videos[0].youtubeVideoId, "dQw4w9WgXcQ");

    assert.equal(gw.getObservabilitySummary().activeGlobalConcurrency, 0);
    assert.equal(gw.getHealthSnapshot().length, 8, "All 8 adapters must be present in health snapshot");
  } finally {
    stop();
  }
});

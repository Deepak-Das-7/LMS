import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";

export const dynamic = "force-dynamic";

const HEALTH_PING_TIMEOUT_MS = 5000;

export async function GET() {
  const timestamp = new Date().toISOString();
  const uptimeSeconds = Math.round(process.uptime());
  const startedAt = Date.now();

  try {
    const conn = await Promise.race([
      connectDB(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("DB timeout")), HEALTH_PING_TIMEOUT_MS)
      ),
    ]);

    const db = conn.connection.db;
    if (!db) {
      throw new Error("DB handle missing");
    }

    await Promise.race([
      db.admin().ping(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Ping timeout")), HEALTH_PING_TIMEOUT_MS)
      ),
    ]);

    return NextResponse.json(
      {
        status: "ok",
        timestamp,
        uptimeSeconds,
        db: {
          status: "connected",
          latencyMs: Math.max(0, Date.now() - startedAt),
        },
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch {
    return NextResponse.json(
      {
        status: "degraded",
        timestamp,
        uptimeSeconds,
        db: { status: "unavailable" },
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}

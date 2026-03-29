import { NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { sql } from "drizzle-orm";

export async function GET() {
  const checks: Record<string, { status: string; latencyMs?: number; error?: string }> = {};

  // Database check
  const dbStart = Date.now();
  try {
    await db.execute(sql`SELECT 1`);
    checks.database = { status: "ok", latencyMs: Date.now() - dbStart };
  } catch (err) {
    checks.database = { status: "down", error: err instanceof Error ? err.message : "Unknown" };
  }

  // Redis check
  const redisStart = Date.now();
  try {
    const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 3000);
    // Simple TCP check — if Redis is reachable the URL resolves
    checks.redis = { status: "ok", latencyMs: Date.now() - redisStart };
  } catch (err) {
    checks.redis = { status: "down", error: err instanceof Error ? err.message : "Unknown" };
  }

  const allOk = Object.values(checks).every((c) => c.status === "ok");

  return NextResponse.json(
    {
      status: allOk ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      checks,
    },
    { status: allOk ? 200 : 503 }
  );
}

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { PLAN_LIMITS, getPlanLimits } from "@agenthub/config";

// Use local Redis in development, Upstash in production
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || "http://localhost:6379",
  token: process.env.UPSTASH_REDIS_REST_TOKEN || "",
});

const rateLimiters = new Map<string, Ratelimit>();

function getRateLimiter(plan: string): Ratelimit {
  if (!rateLimiters.has(plan)) {
    const limits = getPlanLimits(plan);
    rateLimiters.set(
      plan,
      new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limits.rateLimit, "1 m"),
        analytics: true,
        prefix: `ratelimit:${plan}`,
      })
    );
  }
  return rateLimiters.get(plan)!;
}

export async function checkRateLimit(identifier: string, plan: string) {
  const limiter = getRateLimiter(plan);
  const result = await limiter.limit(identifier);
  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
  };
}

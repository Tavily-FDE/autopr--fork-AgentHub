import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { usageRecords, agents } from "@agenthub/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { getPlanLimits } from "@agenthub/config";

export async function GET(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const [usage] = await db
    .select()
    .from(usageRecords)
    .where(and(eq(usageRecords.workspaceId, authCtx.workspaceId), eq(usageRecords.periodStart, periodStart)))
    .limit(1);

  const [agentCount] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(agents)
    .where(and(eq(agents.workspaceId, authCtx.workspaceId), sql`${agents.status} != 'deleted'`));

  const limits = getPlanLimits(authCtx.plan);

  return NextResponse.json({
    plan: authCtx.plan,
    limits,
    usage: {
      taskCount: usage?.taskCount || 0,
      tokensUsed: usage?.tokensUsed || 0,
      estimatedCost: usage?.estimatedCost || "0",
      agentCount: agentCount?.count || 0,
    },
    period: { start: periodStart.toISOString(), end: periodEnd.toISOString() },
  });
}

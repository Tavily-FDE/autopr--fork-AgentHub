import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { tasks } from "@agenthub/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: { agentId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const metrics = await db
    .select({
      date: sql<string>`CONVERT(DATE, ${tasks.createdAt})`,
      taskCount: sql<number>`COUNT(*)`,
      successCount: sql<number>`SUM(CASE WHEN ${tasks.status} = 'completed' THEN 1 ELSE 0 END)`,
      failCount: sql<number>`SUM(CASE WHEN ${tasks.status} = 'failed' THEN 1 ELSE 0 END)`,
      avgDurationMs: sql<number>`AVG(${tasks.durationMs})`,
      tokensUsed: sql<number>`SUM(${tasks.tokensUsed})`,
    })
    .from(tasks)
    .where(
      and(
        eq(tasks.agentId, params.agentId),
        eq(tasks.workspaceId, authCtx.workspaceId),
        sql`${tasks.createdAt} >= DATEADD(day, -30, GETUTCDATE())`
      )
    )
    .groupBy(sql`CONVERT(DATE, ${tasks.createdAt})`)
    .orderBy(sql`CONVERT(DATE, ${tasks.createdAt})`);

  return NextResponse.json({ data: metrics });
}

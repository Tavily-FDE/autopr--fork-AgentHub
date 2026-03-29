import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { tasks } from "@agenthub/db/schema";
import { eq, and, desc, gt } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const cursor = searchParams.get("cursor");
  const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 100);
  const status = searchParams.get("status");
  const agentId = searchParams.get("agentId");

  const conditions = [eq(tasks.workspaceId, authCtx.workspaceId)];
  if (status) conditions.push(eq(tasks.status, status));
  if (agentId) conditions.push(eq(tasks.agentId, agentId));
  if (cursor) conditions.push(gt(tasks.id, cursor));

  const results = await db
    .select()
    .from(tasks)
    .where(and(...conditions))
    .orderBy(desc(tasks.createdAt))
    .limit(limit + 1);

  const hasMore = results.length > limit;
  const data = results.slice(0, limit);

  return NextResponse.json({
    data,
    nextCursor: hasMore ? data[data.length - 1]?.id : undefined,
    hasMore,
  });
}

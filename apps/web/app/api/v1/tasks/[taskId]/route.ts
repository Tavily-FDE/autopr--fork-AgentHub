import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { tasks } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: { taskId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const [task] = await db
    .select()
    .from(tasks)
    .where(and(eq(tasks.id, params.taskId), eq(tasks.workspaceId, authCtx.workspaceId)))
    .limit(1);

  if (!task) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Task not found" } }, { status: 404 });
  }

  return NextResponse.json(task);
}

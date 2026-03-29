import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { tasks } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { taskQueue } from "@/lib/queue";

export async function POST(request: NextRequest, { params }: { params: { taskId: string } }) {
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

  if (!["queued", "pending"].includes(task.status)) {
    return NextResponse.json(
      { error: { code: "CONFLICT", message: `Cannot cancel task in ${task.status} state` } },
      { status: 409 }
    );
  }

  // Try to remove from queue
  const job = await taskQueue.getJob(params.taskId);
  if (job) {
    await job.remove();
  }

  await db
    .update(tasks)
    .set({ status: "cancelled", completedAt: new Date() })
    .where(eq(tasks.id, params.taskId));

  return NextResponse.json({ cancelled: true });
}

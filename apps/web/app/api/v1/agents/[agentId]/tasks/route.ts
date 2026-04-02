import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agents, tasks, usageRecords } from "@agenthub/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { submitTaskSchema } from "@agenthub/validators";
import { getPlanLimits, canUseTools } from "@agenthub/config";
import { enqueueTask } from "@/lib/queue";

export async function POST(request: NextRequest, { params }: { params: { agentId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();
  const parsed = submitTaskSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid input", details: parsed.error.flatten() } },
      { status: 400 }
    );
  }

  // Verify agent exists and is deployed
  const [agent] = await db
    .select()
    .from(agents)
    .where(and(eq(agents.id, params.agentId), eq(agents.workspaceId, authCtx.workspaceId)))
    .limit(1);

  if (!agent) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Agent not found" } }, { status: 404 });
  }

  if (agent.status !== "deployed") {
    return NextResponse.json(
      { error: { code: "CONFLICT", message: "Agent must be deployed to accept tasks" } },
      { status: 409 }
    );
  }

  // Check if agent uses autonomous tools and if the plan supports it
  const rawAgentConfig = agent.config;
  const parsedConfig = typeof rawAgentConfig === "string" ? JSON.parse(rawAgentConfig) : (rawAgentConfig as Record<string, any>);
  const agentTools: string[] = parsedConfig.tools || [];

  if (agentTools.length > 0 && !canUseTools(authCtx.plan)) {
    return NextResponse.json(
      {
        error: {
          code: "PLAN_UPGRADE_REQUIRED",
          message: "Autonomous tools require a Pro or Team subscription. Upgrade to enable file editing, shell commands, web search, and more.",
          upgradeUrl: "/settings/billing",
        },
      },
      { status: 402 }
    );
  }

  // Check plan limits
  const limits = getPlanLimits(authCtx.plan);
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [usage] = await db
    .select({ taskCount: sql<number>`COALESCE(SUM(${usageRecords.taskCount}), 0)` })
    .from(usageRecords)
    .where(
      and(
        eq(usageRecords.workspaceId, authCtx.workspaceId),
        sql`${usageRecords.periodStart} >= ${periodStart}`
      )
    );

  if ((usage?.taskCount || 0) >= limits.maxTasksPerMonth) {
    return NextResponse.json(
      { error: { code: "PLAN_LIMIT_EXCEEDED", message: `Monthly task limit (${limits.maxTasksPerMonth}) reached` } },
      { status: 402 }
    );
  }

  const { input, priority = "normal", callbackUrl, metadata } = parsed.data;

  // Insert task (JSON stored as NVARCHAR(MAX) in Fabric SQL)
  const insertResult = await db
    .insert(tasks)
    .values({
      agentId: params.agentId,
      workspaceId: authCtx.workspaceId,
      input: JSON.stringify(typeof input === "string" ? { text: input } : input),
      priority,
      callbackUrl: callbackUrl || null,
      metadata: metadata ? JSON.stringify(metadata) : null,
      status: "queued",
      queuedAt: new Date(),
    })
    .returning();

  const task = { id: insertResult[0].id };

  // Enqueue to BullMQ
  await enqueueTask({
    taskId: task.id,
    agentId: params.agentId,
    workspaceId: authCtx.workspaceId,
    input,
    priority,
    timeout: parsedConfig.timeout || 300000,
  });

  return NextResponse.json({ id: task.id, status: "queued" }, { status: 202 });
}

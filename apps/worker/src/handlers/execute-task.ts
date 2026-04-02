import { mkdir } from "fs/promises";
import { resolve } from "path";
import { db } from "@agenthub/db";
import { tasks, agents, usageRecords } from "@agenthub/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { DefaultAgentEngine } from "../engine/agent-engine.js";
import { checkBudget } from "../engine/budget.js";
import { calculateCost } from "../engine/cost.js";
import { fireWebhooks } from "./fire-webhooks.js";

const WORKSPACE_BASE_DIR =
  process.env.WORKSPACE_BASE_DIR || "/tmp/agenthub-workspaces";

const engine = new DefaultAgentEngine();

interface TaskJobData {
  taskId: string;
  agentId: string;
  workspaceId: string;
  input: string | Record<string, unknown>;
  priority: string;
  timeout: number;
}

export async function executeTask(data: TaskJobData) {
  const { taskId, agentId, workspaceId, input, timeout } = data;

  // Update task to running
  await db
    .update(tasks)
    .set({ status: "running", startedAt: new Date() })
    .where(eq(tasks.id, taskId));

  try {
    // Load agent config
    const [agent] = await db
      .select()
      .from(agents)
      .where(eq(agents.id, agentId))
      .limit(1);

    if (!agent) {
      throw new Error(`Agent ${agentId} not found`);
    }

    if (agent.status !== "deployed") {
      throw new Error(`Agent ${agentId} is not deployed (status: ${agent.status})`);
    }

    const rawConfig = agent.config;
    const agentConfig = typeof rawConfig === "string" ? JSON.parse(rawConfig) : rawConfig as any;

    // Check budget before execution
    const budgetCheck = await checkBudget(workspaceId, agentConfig.budget);
    if (!budgetCheck.allowed) {
      throw new Error(`Budget exceeded: ${budgetCheck.reason}`);
    }

    // Ensure workspace directory exists for sandboxed tool execution
    const workspaceDir = resolve(WORKSPACE_BASE_DIR, workspaceId);
    await mkdir(workspaceDir, { recursive: true });

    // Execute via engine with workspace-scoped directory
    const result = await engine.executeTask({
      agentConfig,
      input,
      timeout: timeout || agentConfig.timeout || 300000,
      workspaceDir,
    });

    // Update task to completed
    await db
      .update(tasks)
      .set({
        status: "completed",
        output: JSON.stringify(result.output),
        tokensUsed: result.tokensUsed,
        modelCalls: result.modelCalls,
        toolCalls: result.toolCalls,
        durationMs: result.durationMs,
        completedAt: new Date(),
      })
      .where(eq(tasks.id, taskId));

    // Update usage records
    const now = new Date();
    const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // MSSQL upsert: try update first, insert if no rows affected
    const updateResult = await db
      .update(usageRecords)
      .set({
        taskCount: sql`${usageRecords.taskCount} + 1`,
        tokensUsed: sql`${usageRecords.tokensUsed} + ${result.tokensUsed}`,
      })
      .where(
        and(
          eq(usageRecords.workspaceId, workspaceId),
          eq(usageRecords.periodStart, periodStart)
        )
      );

    // If no existing record, insert a new one
    const existing = await db
      .select()
      .from(usageRecords)
      .where(
        and(
          eq(usageRecords.workspaceId, workspaceId),
          eq(usageRecords.periodStart, periodStart)
        )
      )
      .limit(1);

    if (existing.length === 0) {
      await db.insert(usageRecords).values({
        workspaceId,
        periodStart,
        periodEnd,
        taskCount: 1,
        tokensUsed: result.tokensUsed,
      });
    }

    // Fire webhooks
    await fireWebhooks(workspaceId, "task.completed", {
      taskId,
      agentId,
      output: result.output,
      metrics: {
        tokensUsed: result.tokensUsed,
        durationMs: result.durationMs,
      },
    }).catch(console.error);

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    const isTimeout = errorMessage.includes("timed out");

    await db
      .update(tasks)
      .set({
        status: isTimeout ? "timeout" : "failed",
        error: JSON.stringify({
          code: isTimeout ? "AGENT_TIMEOUT" : "AGENT_EXECUTION_ERROR",
          message: errorMessage,
        }),
        completedAt: new Date(),
      })
      .where(eq(tasks.id, taskId));

    await fireWebhooks(workspaceId, "task.failed", {
      taskId,
      agentId,
      error: {
        code: isTimeout ? "AGENT_TIMEOUT" : "AGENT_EXECUTION_ERROR",
        message: errorMessage,
      },
    }).catch(console.error);

    throw error;
  }
}

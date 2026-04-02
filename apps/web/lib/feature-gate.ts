import { db } from "@agenthub/db";
import { subscriptions, usageRecords, agents } from "@agenthub/db/schema";
import { eq, and, count } from "drizzle-orm";
import { getPlanLimits, getTierFromSubscription, type PlanTier } from "./plans";

export interface GateResult {
  allowed: boolean;
  tier: PlanTier;
  reason?: string;
  upgradeRequired?: boolean;
}

/** Check if workspace can create a new agent */
export async function gateAgentCreation(
  workspaceId: string
): Promise<GateResult> {
  const tier = await getWorkspaceTier(workspaceId);
  const limits = getPlanLimits(tier);

  if (limits.maxAgents === -1) {
    return { allowed: true, tier };
  }

  const [result] = await db
    .select({ total: count() })
    .from(agents)
    .where(eq(agents.workspaceId, workspaceId));

  const agentCount = result?.total ?? 0;

  if (agentCount >= limits.maxAgents) {
    return {
      allowed: false,
      tier,
      reason: `Agent limit reached (${agentCount}/${limits.maxAgents}). Upgrade to create more agents.`,
      upgradeRequired: true,
    };
  }

  return { allowed: true, tier };
}

/** Check if workspace can submit a new task */
export async function gateTaskSubmission(
  workspaceId: string
): Promise<GateResult> {
  const tier = await getWorkspaceTier(workspaceId);
  const limits = getPlanLimits(tier);

  if (limits.maxTasksPerMonth === -1) {
    return { allowed: true, tier };
  }

  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [usage] = await db
    .select({ taskCount: usageRecords.taskCount })
    .from(usageRecords)
    .where(
      and(
        eq(usageRecords.workspaceId, workspaceId),
        eq(usageRecords.periodStart, periodStart)
      )
    )
    .limit(1);

  const currentTasks = usage?.taskCount ?? 0;

  if (currentTasks >= limits.maxTasksPerMonth) {
    return {
      allowed: false,
      tier,
      reason: `Monthly task limit reached (${currentTasks}/${limits.maxTasksPerMonth}). Upgrade for more tasks.`,
      upgradeRequired: true,
    };
  }

  return { allowed: true, tier };
}

/** Check if workspace can use autonomous tools */
export async function gateToolUsage(
  workspaceId: string,
  requestedTools: string[]
): Promise<GateResult> {
  if (!requestedTools || requestedTools.length === 0) {
    return { allowed: true, tier: "free" };
  }

  const tier = await getWorkspaceTier(workspaceId);
  const limits = getPlanLimits(tier);

  if (!limits.canUseTools) {
    return {
      allowed: false,
      tier,
      reason:
        "Autonomous tools require a Pro or Team subscription. Upgrade to enable file editing, shell commands, web search, and more.",
      upgradeRequired: true,
    };
  }

  return { allowed: true, tier };
}

/** Get the current tier for a workspace */
export async function getWorkspaceTier(
  workspaceId: string
): Promise<PlanTier> {
  const [sub] = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.workspaceId, workspaceId))
    .limit(1);

  return getTierFromSubscription(sub ?? null);
}

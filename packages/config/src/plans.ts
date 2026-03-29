export const PLAN_LIMITS = {
  free: {
    maxAgents: 1,
    maxTasksPerMonth: 100,
    maxTeamMembers: 1,
    maxWorkspaces: 1,
    rateLimit: 60,
    mcpRateLimit: 30,
    taskLogRetentionDays: 7,
  },
  starter: {
    maxAgents: 3,
    maxTasksPerMonth: 1000,
    maxTeamMembers: 3,
    maxWorkspaces: 3,
    rateLimit: 300,
    mcpRateLimit: 60,
    taskLogRetentionDays: 30,
  },
  pro: {
    maxAgents: 10,
    maxTasksPerMonth: 10000,
    maxTeamMembers: 10,
    maxWorkspaces: 10,
    rateLimit: 1000,
    mcpRateLimit: 120,
    taskLogRetentionDays: 90,
  },
  enterprise: {
    maxAgents: Infinity,
    maxTasksPerMonth: Infinity,
    maxTeamMembers: Infinity,
    maxWorkspaces: Infinity,
    rateLimit: 5000,
    mcpRateLimit: 500,
    taskLogRetentionDays: 365,
  },
} as const;

export type PlanName = keyof typeof PLAN_LIMITS;
export type PlanLimits = (typeof PLAN_LIMITS)[PlanName];

export function getPlanLimits(plan: string): PlanLimits {
  const limits = PLAN_LIMITS[plan as PlanName];
  if (!limits) {
    throw new Error(`Unknown plan: ${plan}`);
  }
  return limits;
}

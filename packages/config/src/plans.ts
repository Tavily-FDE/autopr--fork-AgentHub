export const PLAN_LIMITS = {
  free: {
    maxAgents: 3,
    maxTasksPerMonth: 100,
    maxTeamMembers: 1,
    maxWorkspaces: 1,
    rateLimit: 60,
    mcpRateLimit: 30,
    taskLogRetentionDays: 7,
    canUseTools: false,
    priorityQueue: false,
  },
  starter: {
    // Legacy tier — maps to free limits
    maxAgents: 3,
    maxTasksPerMonth: 100,
    maxTeamMembers: 1,
    maxWorkspaces: 1,
    rateLimit: 60,
    mcpRateLimit: 30,
    taskLogRetentionDays: 7,
    canUseTools: false,
    priorityQueue: false,
  },
  pro: {
    maxAgents: Infinity,
    maxTasksPerMonth: 1000,
    maxTeamMembers: 3,
    maxWorkspaces: 5,
    rateLimit: 1000,
    mcpRateLimit: 120,
    taskLogRetentionDays: 90,
    canUseTools: true,
    priorityQueue: false,
  },
  team: {
    maxAgents: Infinity,
    maxTasksPerMonth: 5000,
    maxTeamMembers: Infinity,
    maxWorkspaces: Infinity,
    rateLimit: 3000,
    mcpRateLimit: 300,
    taskLogRetentionDays: 90,
    canUseTools: true,
    priorityQueue: true,
  },
  enterprise: {
    maxAgents: Infinity,
    maxTasksPerMonth: Infinity,
    maxTeamMembers: Infinity,
    maxWorkspaces: Infinity,
    rateLimit: 5000,
    mcpRateLimit: 500,
    taskLogRetentionDays: 365,
    canUseTools: true,
    priorityQueue: true,
  },
} as const;

export type PlanName = keyof typeof PLAN_LIMITS;
export type PlanLimits = (typeof PLAN_LIMITS)[PlanName];

export function getPlanLimits(plan: string): PlanLimits {
  const limits = PLAN_LIMITS[plan as PlanName];
  if (!limits) {
    // Default to free if unknown plan
    return PLAN_LIMITS.free;
  }
  return limits;
}

export function canUseTools(plan: string): boolean {
  return getPlanLimits(plan).canUseTools;
}

export type PlanTier = "free" | "pro" | "team" | "enterprise";

export interface PlanLimits {
  maxAgents: number;
  maxTasksPerMonth: number;
  canUseTools: boolean;
  availableTools: string[];
  priorityQueue: boolean;
  customSkills: boolean;
  // Phase 2 features
  canUseSchedules: boolean;
  maxSchedules: number;
  canUseMemory: boolean;
  maxMemoriesPerAgent: number;
  canUseSwarms: boolean;
  maxSwarmWorkers: number;
}

export const PLAN_CONFIGS: Record<PlanTier, PlanLimits> = {
  free: {
    maxAgents: 3,
    maxTasksPerMonth: 100,
    canUseTools: false,
    availableTools: [],
    priorityQueue: false,
    customSkills: false,
    canUseSchedules: false,
    maxSchedules: 0,
    canUseMemory: false,
    maxMemoriesPerAgent: 0,
    canUseSwarms: false,
    maxSwarmWorkers: 0,
  },
  pro: {
    maxAgents: -1,
    maxTasksPerMonth: 1000,
    canUseTools: true,
    availableTools: [
      "file_read",
      "file_write",
      "file_edit",
      "bash",
      "grep",
      "glob",
      "web_fetch",
      "web_search",
    ],
    priorityQueue: false,
    customSkills: false,
    canUseSchedules: true,
    maxSchedules: 5,
    canUseMemory: true,
    maxMemoriesPerAgent: 100,
    canUseSwarms: true,
    maxSwarmWorkers: 3,
  },
  team: {
    maxAgents: -1,
    maxTasksPerMonth: 5000,
    canUseTools: true,
    availableTools: [
      "file_read",
      "file_write",
      "file_edit",
      "bash",
      "grep",
      "glob",
      "web_fetch",
      "web_search",
    ],
    priorityQueue: true,
    customSkills: true,
    canUseSchedules: true,
    maxSchedules: 25,
    canUseMemory: true,
    maxMemoriesPerAgent: 500,
    canUseSwarms: true,
    maxSwarmWorkers: 10,
  },
  enterprise: {
    maxAgents: -1,
    maxTasksPerMonth: -1,
    canUseTools: true,
    availableTools: [
      "file_read",
      "file_write",
      "file_edit",
      "bash",
      "grep",
      "glob",
      "web_fetch",
      "web_search",
    ],
    priorityQueue: true,
    customSkills: true,
    canUseSchedules: true,
    maxSchedules: -1,
    canUseMemory: true,
    maxMemoriesPerAgent: -1,
    canUseSwarms: true,
    maxSwarmWorkers: 25,
  },
};

export const PRICING = {
  pro: {
    monthly: 29,
    lifetime: 249,
    lifetimeLimit: 100,
  },
  team: {
    monthly: 79,
    lifetime: 599,
    lifetimeLimit: 50,
  },
  enterprise: {
    monthly: 499,
  },
};

export function canUseTools(tier: PlanTier): boolean {
  return PLAN_CONFIGS[tier].canUseTools;
}

export function canUseSchedules(tier: PlanTier): boolean {
  return PLAN_CONFIGS[tier].canUseSchedules;
}

export function canUseMemory(tier: PlanTier): boolean {
  return PLAN_CONFIGS[tier].canUseMemory;
}

export function canUseSwarms(tier: PlanTier): boolean {
  return PLAN_CONFIGS[tier].canUseSwarms;
}

export function getTaskLimit(tier: PlanTier): number {
  return PLAN_CONFIGS[tier].maxTasksPerMonth;
}

export function getAgentLimit(tier: PlanTier): number {
  return PLAN_CONFIGS[tier].maxAgents;
}

export function getPlanLimits(tier: PlanTier): PlanLimits {
  return PLAN_CONFIGS[tier];
}

/** Determine tier from Stripe subscription status */
export function getTierFromSubscription(
  subscription: {
    status: string;
    stripePriceId: string | null;
  } | null
): PlanTier {
  if (!subscription || subscription.status === "canceled") return "free";

  const priceId = subscription.stripePriceId || "";

  if (
    priceId === process.env.NEXT_PUBLIC_STRIPE_TEAM_PRICE_ID ||
    priceId === process.env.NEXT_PUBLIC_STRIPE_TEAM_LIFETIME_PRICE_ID
  ) {
    return "team";
  }

  if (
    priceId === process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID ||
    priceId === process.env.NEXT_PUBLIC_STRIPE_PRO_LIFETIME_PRICE_ID
  ) {
    return "pro";
  }

  if (priceId === process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_PRICE_ID) {
    return "enterprise";
  }

  if (
    subscription.status === "active" ||
    subscription.status === "lifetime"
  ) {
    return "pro";
  }

  return "free";
}

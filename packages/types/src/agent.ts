export type AgentStatus = 'draft' | 'deployed' | 'paused' | 'error' | 'deleted';

export type AgentModel =
  | 'claude-sonnet-4-6'
  | 'claude-haiku-4-5'
  | 'claude-opus-4-6'
  | 'gpt-4o'
  | 'gpt-4o-mini'
  | 'gpt-4.1';

export interface AgentTool {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export interface AgentRetryPolicy {
  maxRetries: number;
  backoffMultiplier: number;
}

export interface AgentBudget {
  maxTokensPerDay?: number;
  maxTokensPerMonth?: number;
  maxCostPerTask?: number;
}

export interface AgentConfig {
  systemPrompt?: string;
  model?: AgentModel;
  temperature?: number;
  maxTokens?: number;
  tools?: AgentTool[];
  retryPolicy?: AgentRetryPolicy;
  timeout?: number;
  budget?: AgentBudget;
}

export interface Agent {
  id: string;
  workspaceId: string;
  name: string;
  description: string | null;
  status: AgentStatus;
  config: AgentConfig;
  currentVersion: number;
  deployedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AgentTemplate {
  id: string;
  name: string;
  description: string;
  config: AgentConfig;
  category: string;
  createdAt: string;
  updatedAt: string;
}

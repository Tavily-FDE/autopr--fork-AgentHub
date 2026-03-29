export interface AgentEngine {
  executeTask(params: {
    agentConfig: AgentConfig;
    input: string | Record<string, unknown>;
    timeout: number;
    signal?: AbortSignal;
  }): Promise<TaskResult>;
}

export interface AgentConfig {
  systemPrompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
  tools?: Array<{ name: string; description: string; parameters?: Record<string, unknown> }>;
  retryPolicy?: { maxRetries: number; backoffMultiplier: number };
  timeout?: number;
  budget?: { maxTokensPerDay?: number; maxTokensPerMonth?: number; maxCostPerTask?: number };
}

export interface TaskResult {
  output: string | Record<string, unknown>;
  tokensUsed: number;
  modelCalls: number;
  toolCalls: number;
  durationMs: number;
}

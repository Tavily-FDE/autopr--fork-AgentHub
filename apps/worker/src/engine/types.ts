export interface AgentEngine {
  executeTask(params: {
    agentConfig: AgentConfig;
    input: string | Record<string, unknown>;
    timeout: number;
    signal?: AbortSignal;
    workspaceDir?: string;
  }): Promise<TaskResult>;
}

export interface AgentConfig {
  systemPrompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
  tools?: string[];
  retryPolicy?: { maxRetries: number; backoffMultiplier: number };
  timeout?: number;
  budget?: {
    maxTokensPerDay?: number;
    maxTokensPerMonth?: number;
    maxCostPerTask?: number;
  };
}

export interface ToolCallRecord {
  tool: string;
  params: Record<string, unknown>;
  result: string;
  durationMs: number;
}

export interface TaskResult {
  output: string | Record<string, unknown>;
  tokensUsed: number;
  modelCalls: number;
  toolCalls: number;
  toolCallHistory: ToolCallRecord[];
  durationMs: number;
}

export interface ToolContext {
  workspaceDir: string;
  signal?: AbortSignal;
}

export interface ToolDefinition {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
  execute: (
    params: Record<string, unknown>,
    context: ToolContext
  ) => Promise<string>;
}

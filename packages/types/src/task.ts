export type TaskStatus =
  | 'pending'
  | 'queued'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'timeout';

export type TaskPriority = 'low' | 'normal' | 'high';

export type TaskInput = string | Record<string, unknown>;

export interface TaskMetrics {
  tokensUsed: number;
  modelCalls: number;
  toolCalls: number;
  durationMs: number;
}

export interface TaskResult {
  output: unknown;
  metrics: TaskMetrics;
}

export interface Task {
  id: string;
  agentId: string;
  workspaceId: string;
  status: TaskStatus;
  input: TaskInput;
  output: unknown | null;
  priority: TaskPriority;
  metrics: TaskMetrics | null;
  callbackUrl: string | null;
  metadata: Record<string, unknown> | null;
  error: string | null;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

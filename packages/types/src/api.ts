import type { WorkspaceRole, WorkspacePlan } from './workspace';

export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: unknown;
    requestId: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor?: string;
  hasMore: boolean;
}

export interface AuthContext {
  userId: string;
  workspaceId: string;
  role: WorkspaceRole;
  plan: WorkspacePlan;
}

export type WebhookEvent =
  | 'task.completed'
  | 'task.failed'
  | 'agent.deployed'
  | 'agent.paused'
  | 'agent.error'
  | 'usage.threshold.80'
  | 'usage.threshold.90'
  | 'usage.threshold.100';

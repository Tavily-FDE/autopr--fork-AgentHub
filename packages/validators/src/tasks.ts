import { z } from 'zod';

export const taskPriorityEnum = z.enum(['low', 'normal', 'high']);

export const taskStatusEnum = z.enum([
  'pending',
  'queued',
  'running',
  'completed',
  'failed',
  'cancelled',
  'timeout',
]);

export const submitTaskSchema = z.object({
  input: z.union([z.string(), z.record(z.unknown())]),
  priority: taskPriorityEnum.optional(),
  callbackUrl: z.string().url().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const taskMetricsSchema = z.object({
  tokensUsed: z.number().int(),
  modelCalls: z.number().int(),
  toolCalls: z.number().int(),
  durationMs: z.number().int(),
});

export const taskResponseSchema = z.object({
  id: z.string().uuid(),
  agentId: z.string().uuid(),
  workspaceId: z.string().uuid(),
  status: taskStatusEnum,
  input: z.union([z.string(), z.record(z.unknown())]),
  output: z.unknown().nullable(),
  priority: taskPriorityEnum,
  metrics: taskMetricsSchema.nullable(),
  callbackUrl: z.string().url().nullable(),
  metadata: z.record(z.unknown()).nullable(),
  error: z.string().nullable(),
  startedAt: z.string().datetime().nullable(),
  completedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const taskFilterSchema = z.object({
  agentId: z.string().uuid().optional(),
  status: taskStatusEnum.optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  cursor: z.string().uuid().optional(),
  limit: z.number().int().min(1).max(100).default(50),
});

export type SubmitTaskInput = z.infer<typeof submitTaskSchema>;
export type TaskResponse = z.infer<typeof taskResponseSchema>;
export type TaskFilter = z.infer<typeof taskFilterSchema>;

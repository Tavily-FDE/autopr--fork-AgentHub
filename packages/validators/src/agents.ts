import { z } from 'zod';

export const agentModelEnum = z.enum([
  'claude-sonnet-4-6',
  'claude-haiku-4-5',
  'claude-opus-4-6',
]);

/** Tool names that can be enabled per agent */
export const availableToolNames = [
  'file_read',
  'file_write',
  'file_edit',
  'bash',
  'grep',
  'glob',
  'web_fetch',
  'web_search',
] as const;

const toolNameSchema = z.enum(availableToolNames);

const retryPolicySchema = z.object({
  maxRetries: z.number().int().min(0).max(5),
  backoffMultiplier: z.number().min(1).max(10),
});

const budgetSchema = z.object({
  maxTokensPerDay: z.number().int().positive().optional(),
  maxTokensPerMonth: z.number().int().positive().optional(),
  maxCostPerTask: z.number().positive().optional(),
});

export const createAgentSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  templateId: z.string().uuid().optional(),
  systemPrompt: z.string().max(10000).optional(),
  model: agentModelEnum.optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().int().min(1).max(100000).optional(),
  tools: z.array(toolNameSchema).optional(),
  memoryEnabled: z.boolean().optional(),
  retryPolicy: retryPolicySchema.optional(),
  timeout: z.number().int().min(1000).max(600000).optional(),
});

export const updateAgentSchema = createAgentSchema.partial();

export const agentConfigSchema = z.object({
  systemPrompt: z.string().max(10000).optional(),
  model: agentModelEnum.optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().int().min(1).max(100000).optional(),
  tools: z.array(toolNameSchema).optional(),
  retryPolicy: retryPolicySchema.optional(),
  timeout: z.number().int().min(1000).max(600000).optional(),
  budget: budgetSchema.optional(),
});

export const deployAgentSchema = z.object({}).strict().optional();

export const agentResponseSchema = z.object({
  id: z.string().uuid(),
  workspaceId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.enum(['draft', 'deployed', 'paused', 'error', 'deleted']),
  config: agentConfigSchema,
  currentVersion: z.number().int(),
  deployedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type UpdateAgentInput = z.infer<typeof updateAgentSchema>;
export type AgentConfig = z.infer<typeof agentConfigSchema>;
export type AgentResponse = z.infer<typeof agentResponseSchema>;

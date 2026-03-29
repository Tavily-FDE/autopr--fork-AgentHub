import { z } from 'zod';

export const webhookEventEnum = z.enum([
  'task.completed',
  'task.failed',
  'agent.deployed',
  'agent.paused',
  'agent.error',
  'usage.threshold.80',
  'usage.threshold.90',
  'usage.threshold.100',
]);

export const createWebhookSchema = z.object({
  url: z.string().url().startsWith('https://', 'Webhook URL must use HTTPS'),
  events: z.array(webhookEventEnum).min(1),
});

export const updateWebhookSchema = createWebhookSchema.partial();

export type CreateWebhookInput = z.infer<typeof createWebhookSchema>;
export type UpdateWebhookInput = z.infer<typeof updateWebhookSchema>;

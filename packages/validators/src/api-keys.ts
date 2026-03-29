import { z } from 'zod';

export const createApiKeySchema = z.object({
  name: z.string().min(1).max(100),
  expiresAt: z
    .string()
    .datetime()
    .refine((date) => new Date(date) > new Date(), {
      message: 'Expiration date must be in the future',
    })
    .optional(),
});

export type CreateApiKeyInput = z.infer<typeof createApiKeySchema>;

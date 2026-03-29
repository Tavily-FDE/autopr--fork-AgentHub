import { z } from 'zod';

export const checkoutSchema = z.object({
  priceId: z.string().min(1),
});

export const usageQuerySchema = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type UsageQueryInput = z.infer<typeof usageQuerySchema>;

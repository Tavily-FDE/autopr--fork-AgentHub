import { z } from "zod";

const CRON_FIELD_RANGES = [
  { name: "minute", min: 0, max: 59 },
  { name: "hour", min: 0, max: 23 },
  { name: "day of month", min: 1, max: 31 },
  { name: "month", min: 1, max: 12 },
  { name: "day of week", min: 0, max: 7 },
];

function isValidCron(expr: string): boolean {
  const fields = expr.trim().split(/\s+/);
  if (fields.length !== 5) return false;

  return fields.every((field, i) => {
    if (field === "*") return true;
    // Handle */N step values
    if (/^\*\/\d+$/.test(field)) return true;
    // Handle ranges like 1-5
    if (/^\d+-\d+$/.test(field)) return true;
    // Handle lists like 1,3,5
    if (/^[\d,]+$/.test(field)) return true;
    // Handle single number
    if (/^\d+$/.test(field)) {
      const num = parseInt(field);
      return num >= CRON_FIELD_RANGES[i].min && num <= CRON_FIELD_RANGES[i].max;
    }
    return false;
  });
}

export const createScheduleSchema = z.object({
  agentId: z.string().min(1),
  name: z.string().min(1).max(100),
  cronExpression: z
    .string()
    .min(9)
    .max(100)
    .refine(isValidCron, {
      message:
        "Invalid cron expression. Use 5-field format: minute hour day-of-month month day-of-week",
    }),
  timezone: z.string().max(50).default("UTC"),
  input: z.union([z.string(), z.record(z.unknown())]),
  priority: z.enum(["low", "normal", "high"]).default("normal"),
  recurring: z.boolean().default(true),
  maxRuns: z.number().int().positive().optional(),
  expiresAt: z.string().datetime().optional(),
});

export const updateScheduleSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  cronExpression: z
    .string()
    .min(9)
    .max(100)
    .refine(isValidCron, {
      message: "Invalid cron expression",
    })
    .optional(),
  timezone: z.string().max(50).optional(),
  input: z.union([z.string(), z.record(z.unknown())]).optional(),
  priority: z.enum(["low", "normal", "high"]).optional(),
  status: z.enum(["active", "paused"]).optional(),
  maxRuns: z.number().int().positive().nullable().optional(),
  expiresAt: z.string().datetime().nullable().optional(),
});

export type CreateScheduleInput = z.infer<typeof createScheduleSchema>;
export type UpdateScheduleInput = z.infer<typeof updateScheduleSchema>;

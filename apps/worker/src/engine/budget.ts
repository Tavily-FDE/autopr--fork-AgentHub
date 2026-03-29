import { db } from "@agenthub/db";
import { usageRecords } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";

interface BudgetConfig {
  maxTokensPerDay?: number;
  maxTokensPerMonth?: number;
  maxCostPerTask?: number;
}

export async function checkBudget(
  workspaceId: string,
  budget?: BudgetConfig
): Promise<{ allowed: boolean; reason?: string }> {
  if (!budget) return { allowed: true };

  if (budget.maxTokensPerMonth) {
    const now = new Date();
    const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const [usage] = await db
      .select({ tokensUsed: usageRecords.tokensUsed })
      .from(usageRecords)
      .where(
        and(
          eq(usageRecords.workspaceId, workspaceId),
          eq(usageRecords.periodStart, periodStart)
        )
      )
      .limit(1);

    if (usage && (usage.tokensUsed || 0) >= budget.maxTokensPerMonth) {
      return { allowed: false, reason: "Monthly token budget exceeded" };
    }
  }

  return { allowed: true };
}

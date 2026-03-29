import { mssqlTable, char, datetime2, int, decimal, unique } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";

export const usageRecords = mssqlTable(
  "usage_records",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    periodStart: datetime2("period_start").notNull(),
    periodEnd: datetime2("period_end").notNull(),
    taskCount: int("task_count").default(0),
    tokensUsed: int("tokens_used").default(0),
    estimatedCost: decimal("estimated_cost", { precision: 10, scale: 4 }).default("0"),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    unique("usage_records_workspace_period_unique").on(
      table.workspaceId,
      table.periodStart
    ),
  ]
);

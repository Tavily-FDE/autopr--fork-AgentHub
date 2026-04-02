import {
  mssqlTable,
  char,
  nvarchar,
  int,
  bit,
  datetime2,
  index,
} from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agents } from "./agents";
import { workspaces } from "./workspaces";
import { tasks } from "./tasks";

export const agentSchedules = mssqlTable(
  "agent_schedules",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    agentId: char("agent_id", { length: 36 })
      .references(() => agents.id)
      .notNull(),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    name: nvarchar("name", { length: 100 }).notNull(),
    cronExpression: nvarchar("cron_expression", { length: 100 }).notNull(),
    timezone: nvarchar("timezone", { length: 50 }).default("UTC"),
    input: nvarchar("input", { length: "max" }).notNull(),
    priority: nvarchar("priority", { length: 10 }).default("normal"),
    status: nvarchar("status", { length: 20 }).default("active"),
    recurring: bit("recurring").default(true),
    maxRuns: int("max_runs"),
    runCount: int("run_count").default(0),
    lastRunAt: datetime2("last_run_at"),
    nextRunAt: datetime2("next_run_at").notNull(),
    lastTaskId: char("last_task_id", { length: 36 }),
    lockedUntil: datetime2("locked_until"),
    expiresAt: datetime2("expires_at"),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
    updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("schedules_status_next_idx").on(table.status, table.nextRunAt),
    index("schedules_workspace_idx").on(table.workspaceId, table.agentId),
  ]
);

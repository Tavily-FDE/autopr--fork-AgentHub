import {
  mssqlTable,
  char,
  nvarchar,
  datetime2,
  index,
} from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agentSchedules } from "./agent-schedules";
import { tasks } from "./tasks";

export const scheduleRuns = mssqlTable(
  "schedule_runs",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    scheduleId: char("schedule_id", { length: 36 })
      .references(() => agentSchedules.id)
      .notNull(),
    taskId: char("task_id", { length: 36 })
      .references(() => tasks.id)
      .notNull(),
    triggeredAt: datetime2("triggered_at").default(sql`GETUTCDATE()`),
    scheduledFor: datetime2("scheduled_for").notNull(),
    status: nvarchar("status", { length: 20 }).default("triggered"),
  },
  (table) => [
    index("runs_schedule_triggered_idx").on(
      table.scheduleId,
      table.triggeredAt
    ),
  ]
);

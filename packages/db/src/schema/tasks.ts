import { mssqlTable, char, nvarchar, int, bit, datetime2, index } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agents } from "./agents";
import { workspaces } from "./workspaces";

export const tasks = mssqlTable(
  "tasks",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    agentId: char("agent_id", { length: 36 })
      .references(() => agents.id)
      .notNull(),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    parentTaskId: char("parent_task_id", { length: 36 }),
    isCoordinator: bit("is_coordinator").default(false),
    status: nvarchar("status", { length: 20 }).default("pending"),
    input: nvarchar("input", { length: "max" }).notNull(),
    output: nvarchar("output", { length: "max" }),
    error: nvarchar("error", { length: "max" }),
    priority: nvarchar("priority", { length: 10 }).default("normal"),
    callbackUrl: nvarchar("callback_url", { length: 2048 }),
    metadata: nvarchar("metadata", { length: "max" }),
    tokensUsed: int("tokens_used").default(0),
    modelCalls: int("model_calls").default(0),
    toolCalls: int("tool_calls").default(0),
    durationMs: int("duration_ms"),
    queuedAt: datetime2("queued_at"),
    startedAt: datetime2("started_at"),
    completedAt: datetime2("completed_at"),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("tasks_workspace_status_idx").on(table.workspaceId, table.status),
    index("tasks_agent_created_idx").on(table.agentId, table.createdAt),
  ]
);

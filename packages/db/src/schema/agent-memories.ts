import {
  mssqlTable,
  char,
  nvarchar,
  bit,
  datetime2,
  decimal,
  index,
} from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agents } from "./agents";
import { workspaces } from "./workspaces";
import { tasks } from "./tasks";

export const agentMemories = mssqlTable(
  "agent_memories",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    agentId: char("agent_id", { length: 36 })
      .references(() => agents.id)
      .notNull(),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    title: nvarchar("title", { length: 200 }).notNull(),
    content: nvarchar("content", { length: "max" }).notNull(),
    memoryType: nvarchar("memory_type", { length: 50 }).notNull(),
    source: nvarchar("source", { length: 20 }).default("auto"),
    sourceTaskId: char("source_task_id", { length: 36 }),
    relevanceScore: decimal("relevance_score", {
      precision: 5,
      scale: 2,
    }).default("1.00"),
    isActive: bit("is_active").default(true),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
    updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("memories_agent_active_idx").on(table.agentId, table.isActive),
    index("memories_agent_type_idx").on(table.agentId, table.memoryType),
  ]
);

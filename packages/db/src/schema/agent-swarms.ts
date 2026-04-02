import {
  mssqlTable,
  char,
  nvarchar,
  datetime2,
  index,
} from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agents } from "./agents";
import { workspaces } from "./workspaces";

export const agentSwarms = mssqlTable(
  "agent_swarms",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    name: nvarchar("name", { length: 100 }).notNull(),
    description: nvarchar("description", { length: "max" }),
    coordinatorAgentId: char("coordinator_agent_id", { length: 36 })
      .references(() => agents.id)
      .notNull(),
    config: nvarchar("config", { length: "max" }),
    status: nvarchar("status", { length: 20 }).default("active"),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
    updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("swarms_workspace_idx").on(table.workspaceId, table.status),
  ]
);

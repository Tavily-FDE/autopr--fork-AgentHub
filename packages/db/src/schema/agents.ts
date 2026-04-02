import { mssqlTable, char, nvarchar, int, bit, datetime2, index } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";

export const agents = mssqlTable(
  "agents",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    name: nvarchar("name", { length: 100 }).notNull(),
    description: nvarchar("description", { length: "max" }),
    status: nvarchar("status", { length: 20 }).default("draft"),
    config: nvarchar("config", { length: "max" }).notNull(),
    currentVersion: int("current_version").default(1),
    memoryEnabled: bit("memory_enabled").default(false),
    deployedAt: datetime2("deployed_at"),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
    updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("agents_workspace_status_idx").on(table.workspaceId, table.status),
  ]
);

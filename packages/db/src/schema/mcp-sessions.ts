import { mssqlTable, char, nvarchar, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";

export const mcpSessions = mssqlTable("mcp_sessions", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  workspaceId: char("workspace_id", { length: 36 })
    .references(() => workspaces.id)
    .notNull(),
  transport: nvarchar("transport", { length: 20 }).notNull(),
  connectedAt: datetime2("connected_at").default(sql`GETUTCDATE()`),
  lastActiveAt: datetime2("last_active_at"),
  disconnectedAt: datetime2("disconnected_at"),
  metadata: nvarchar("metadata", { length: "max" }),
});

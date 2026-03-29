import { mssqlTable, char, int, nvarchar, datetime2, unique } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { agents } from "./agents";
import { users } from "./users";

export const agentVersions = mssqlTable(
  "agent_versions",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    agentId: char("agent_id", { length: 36 })
      .references(() => agents.id)
      .notNull(),
    version: int("version").notNull(),
    config: nvarchar("config", { length: "max" }).notNull(),
    changelog: nvarchar("changelog", { length: "max" }),
    createdBy: nvarchar("created_by", { length: 255 }).references(() => users.id),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    unique("agent_versions_agent_version_unique").on(
      table.agentId,
      table.version
    ),
  ]
);

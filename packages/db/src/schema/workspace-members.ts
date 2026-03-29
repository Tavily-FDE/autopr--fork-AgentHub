import { mssqlTable, char, nvarchar, datetime2, unique } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";
import { users } from "./users";

export const workspaceMembers = mssqlTable(
  "workspace_members",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    userId: nvarchar("user_id", { length: 255 })
      .references(() => users.id)
      .notNull(),
    role: nvarchar("role", { length: 20 }).notNull(),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    unique("workspace_members_workspace_user_unique").on(
      table.workspaceId,
      table.userId
    ),
  ]
);

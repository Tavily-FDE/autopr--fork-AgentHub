import { mssqlTable, char, nvarchar, bit, int, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";

export const webhooks = mssqlTable("webhooks", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  workspaceId: char("workspace_id", { length: 36 })
    .references(() => workspaces.id)
    .notNull(),
  url: nvarchar("url", { length: 2048 }).notNull(),
  events: nvarchar("events", { length: "max" }).notNull(),
  secret: nvarchar("secret", { length: 512 }).notNull(),
  active: bit("active").default(true),
  failureCount: int("failure_count").default(0),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
});

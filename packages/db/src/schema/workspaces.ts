import { mssqlTable, char, nvarchar, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";

export const workspaces = mssqlTable("workspaces", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  name: nvarchar("name", { length: 100 }).notNull(),
  slug: nvarchar("slug", { length: 100 }).unique().notNull(),
  plan: nvarchar("plan", { length: 20 }).default("free"),
  settings: nvarchar("settings", { length: "max" }).default("{}"),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
});

import { mssqlTable, char, nvarchar, bit, int, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";

export const agentTemplates = mssqlTable("agent_templates", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  name: nvarchar("name", { length: 100 }).notNull(),
  description: nvarchar("description", { length: "max" }),
  category: nvarchar("category", { length: 50 }),
  config: nvarchar("config", { length: "max" }).notNull(),
  icon: nvarchar("icon", { length: 50 }),
  isPublic: bit("is_public").default(true),
  usageCount: int("usage_count").default(0),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
});

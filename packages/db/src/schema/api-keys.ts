import { mssqlTable, char, nvarchar, datetime2, index } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";
import { users } from "./users";

export const apiKeys = mssqlTable(
  "api_keys",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    workspaceId: char("workspace_id", { length: 36 })
      .references(() => workspaces.id)
      .notNull(),
    name: nvarchar("name", { length: 100 }).notNull(),
    keyPrefix: nvarchar("key_prefix", { length: 20 }).notNull(),
    keyHash: nvarchar("key_hash", { length: 512 }).notNull(),
    lastUsedAt: datetime2("last_used_at"),
    expiresAt: datetime2("expires_at"),
    createdBy: nvarchar("created_by", { length: 255 }).references(() => users.id),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("api_keys_key_prefix_idx").on(table.keyPrefix),
  ]
);

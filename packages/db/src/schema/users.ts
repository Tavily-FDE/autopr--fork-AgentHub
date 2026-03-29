import { mssqlTable, nvarchar, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";

export const users = mssqlTable("users", {
  id: nvarchar("id", { length: 255 }).primaryKey(),
  email: nvarchar("email", { length: 255 }).unique().notNull(),
  firstName: nvarchar("first_name", { length: 100 }),
  lastName: nvarchar("last_name", { length: 100 }),
  imageUrl: nvarchar("image_url", { length: 2048 }),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
});

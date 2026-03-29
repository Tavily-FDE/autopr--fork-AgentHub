import { mssqlTable, char, nvarchar, int, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { webhooks } from "./webhooks";

export const webhookDeliveries = mssqlTable("webhook_deliveries", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  webhookId: char("webhook_id", { length: 36 })
    .references(() => webhooks.id)
    .notNull(),
  event: nvarchar("event", { length: 50 }).notNull(),
  payload: nvarchar("payload", { length: "max" }).notNull(),
  statusCode: int("status_code"),
  responseBody: nvarchar("response_body", { length: "max" }),
  attemptNumber: int("attempt_number").default(1),
  deliveredAt: datetime2("delivered_at"),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
});

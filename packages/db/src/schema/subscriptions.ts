import { mssqlTable, char, nvarchar, datetime2 } from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { workspaces } from "./workspaces";

export const subscriptions = mssqlTable("subscriptions", {
  id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
  workspaceId: char("workspace_id", { length: 36 })
    .references(() => workspaces.id)
    .unique()
    .notNull(),
  stripeCustomerId: nvarchar("stripe_customer_id", { length: 255 }),
  stripeSubscriptionId: nvarchar("stripe_subscription_id", { length: 255 }),
  stripePriceId: nvarchar("stripe_price_id", { length: 255 }),
  status: nvarchar("status", { length: 20 }).default("active"),
  currentPeriodStart: datetime2("current_period_start"),
  currentPeriodEnd: datetime2("current_period_end"),
  createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  updatedAt: datetime2("updated_at").default(sql`GETUTCDATE()`),
});

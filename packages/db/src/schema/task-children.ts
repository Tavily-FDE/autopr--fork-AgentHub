import {
  mssqlTable,
  char,
  nvarchar,
  datetime2,
  index,
} from "drizzle-orm/mssql-core";
import { sql } from "drizzle-orm";
import { tasks } from "./tasks";

export const taskChildren = mssqlTable(
  "task_children",
  {
    id: char("id", { length: 36 }).primaryKey().default(sql`NEWID()`),
    parentTaskId: char("parent_task_id", { length: 36 })
      .references(() => tasks.id)
      .notNull(),
    childTaskId: char("child_task_id", { length: 36 })
      .references(() => tasks.id)
      .notNull()
      .unique(),
    role: nvarchar("role", { length: 50 }),
    description: nvarchar("description", { length: 500 }),
    createdAt: datetime2("created_at").default(sql`GETUTCDATE()`),
  },
  (table) => [
    index("children_parent_idx").on(table.parentTaskId),
  ]
);

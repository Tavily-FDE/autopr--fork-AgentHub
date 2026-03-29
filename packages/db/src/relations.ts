import { relations } from "drizzle-orm";
import { users } from "./schema/users";
import { workspaces } from "./schema/workspaces";
import { workspaceMembers } from "./schema/workspace-members";
import { agents } from "./schema/agents";
import { agentVersions } from "./schema/agent-versions";
import { tasks } from "./schema/tasks";
import { apiKeys } from "./schema/api-keys";
import { webhooks } from "./schema/webhooks";
import { webhookDeliveries } from "./schema/webhook-deliveries";
import { subscriptions } from "./schema/subscriptions";
import { usageRecords } from "./schema/usage-records";
import { mcpSessions } from "./schema/mcp-sessions";

export const usersRelations = relations(users, ({ many }) => ({
  workspaceMembers: many(workspaceMembers),
  agentVersions: many(agentVersions),
  apiKeys: many(apiKeys),
}));

export const workspacesRelations = relations(workspaces, ({ many, one }) => ({
  members: many(workspaceMembers),
  agents: many(agents),
  tasks: many(tasks),
  apiKeys: many(apiKeys),
  webhooks: many(webhooks),
  subscription: one(subscriptions),
  usageRecords: many(usageRecords),
  mcpSessions: many(mcpSessions),
}));

export const workspaceMembersRelations = relations(workspaceMembers, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [workspaceMembers.workspaceId],
    references: [workspaces.id],
  }),
  user: one(users, {
    fields: [workspaceMembers.userId],
    references: [users.id],
  }),
}));

export const agentsRelations = relations(agents, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [agents.workspaceId],
    references: [workspaces.id],
  }),
  versions: many(agentVersions),
  tasks: many(tasks),
}));

export const agentVersionsRelations = relations(agentVersions, ({ one }) => ({
  agent: one(agents, {
    fields: [agentVersions.agentId],
    references: [agents.id],
  }),
  creator: one(users, {
    fields: [agentVersions.createdBy],
    references: [users.id],
  }),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  agent: one(agents, {
    fields: [tasks.agentId],
    references: [agents.id],
  }),
  workspace: one(workspaces, {
    fields: [tasks.workspaceId],
    references: [workspaces.id],
  }),
}));

export const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [apiKeys.workspaceId],
    references: [workspaces.id],
  }),
  creator: one(users, {
    fields: [apiKeys.createdBy],
    references: [users.id],
  }),
}));

export const webhooksRelations = relations(webhooks, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [webhooks.workspaceId],
    references: [workspaces.id],
  }),
  deliveries: many(webhookDeliveries),
}));

export const webhookDeliveriesRelations = relations(webhookDeliveries, ({ one }) => ({
  webhook: one(webhooks, {
    fields: [webhookDeliveries.webhookId],
    references: [webhooks.id],
  }),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [subscriptions.workspaceId],
    references: [workspaces.id],
  }),
}));

export const usageRecordsRelations = relations(usageRecords, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [usageRecords.workspaceId],
    references: [workspaces.id],
  }),
}));

export const mcpSessionsRelations = relations(mcpSessions, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [mcpSessions.workspaceId],
    references: [workspaces.id],
  }),
}));

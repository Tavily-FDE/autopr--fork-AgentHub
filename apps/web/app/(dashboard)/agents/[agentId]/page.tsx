import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Bot } from "lucide-react";
import { StatusDot } from "@/components/ui/status-icon";
import { Badge } from "@/components/ui/badge";
import { TaskRow } from "@/components/tasks/task-row";
import { AgentDetailClient } from "./agent-detail-client";
import { AgentMetricsChart } from "@/components/agents/agent-metrics-chart";
import { DEV_AGENTS, DEV_TASKS } from "@/lib/dev-data";

export default async function AgentDetailPage({ params }: { params: { agentId: string } }) {
  const agent: any = DEV_AGENTS.find((a) => a.id === params.agentId);
  if (!agent) notFound();

  const config = typeof agent.config === "string" ? JSON.parse(agent.config) : (agent.config || {});
  const recentTasks = DEV_TASKS.filter((t) => t.agentId === params.agentId);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/agents" className="hover:text-foreground">Agents</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>{agent.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-md bg-primary/10 flex items-center justify-center">
          <Bot className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">{agent.name}</h1>
            <StatusDot status={agent.status} />
            <Badge variant="secondary" className="text-[10px] font-normal">{agent.status}</Badge>
          </div>
          {agent.description && <p className="text-sm text-muted-foreground">{agent.description}</p>}
        </div>
      </div>

      {/* Content + Properties */}
      <div className="flex gap-6">
        {/* Main */}
        <div className="flex-1 min-w-0 space-y-6">
          <AgentDetailClient agent={{ ...agent, config }} />

          <AgentMetricsChart agentId={params.agentId} />

          {/* Recent Tasks */}
          <div className="rounded-md border bg-card">
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Recent Tasks</p>
              <span className="text-xs text-muted-foreground">{recentTasks.length} tasks</span>
            </div>
            <div>
              {recentTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No tasks yet</p>
              ) : (
                recentTasks.map((task: any) => {
                  const input = typeof task.input === "string" ? JSON.parse(task.input) : task.input;
                  return (
                    <TaskRow
                      key={task.id}
                      id={task.id}
                      status={task.status}
                      inputPreview={(input?.text || "").slice(0, 50)}
                      durationMs={task.durationMs}
                      createdAt={task.createdAt}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Properties Panel */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="rounded-md border bg-card p-4 space-y-4 sticky top-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Properties</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium capitalize">{agent.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model</span>
                <span className="font-medium text-xs">{config.model || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Temperature</span>
                <span className="font-medium tabular-nums">{config.temperature ?? "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Tokens</span>
                <span className="font-medium tabular-nums">{config.maxTokens?.toLocaleString() || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span className="font-medium">v{agent.currentVersion || 1}</span>
              </div>
              {agent.deployedAt && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deployed</span>
                  <span className="font-medium text-xs">{new Date(agent.deployedAt).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span className="font-medium text-xs">{new Date(agent.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {config.systemPrompt && (
              <div className="pt-2 border-t">
                <p className="text-xs font-medium text-muted-foreground mb-1.5">System Prompt</p>
                <p className="text-xs text-muted-foreground line-clamp-4">{config.systemPrompt}</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

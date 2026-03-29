import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StatusIcon } from "@/components/ui/status-icon";
import { TaskTranscript } from "@/components/tasks/task-transcript";
import { DEV_TASKS } from "@/lib/dev-data";

export default async function TaskDetailPage({ params }: { params: { taskId: string } }) {
  const task: any = DEV_TASKS.find((t) => t.id === params.taskId);
  if (!task) notFound();

  const parseJson = (val: unknown) => {
    if (!val) return null;
    if (typeof val === "string") try { return JSON.parse(val); } catch { return val; }
    return val;
  };

  const input = parseJson(task.input);
  const output = parseJson(task.output);
  const error = parseJson(task.error);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/tasks" className="hover:text-foreground">Tasks</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-mono text-xs">{task.id.slice(0, 8)}...</span>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        <StatusIcon status={task.status} size={20} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">Task</h1>
            <Badge variant={
              task.status === "completed" ? "success" :
              task.status === "failed" || task.status === "timeout" ? "destructive" :
              task.status === "running" ? "default" : "secondary"
            }>
              {task.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {task.agentName} &middot; {task.createdAt ? new Date(task.createdAt).toLocaleString() : ""}
          </p>
        </div>
      </div>

      {/* Content + Metrics */}
      <div className="flex gap-6">
        {/* Transcript */}
        <div className="flex-1 min-w-0">
          <TaskTranscript input={input} output={output} error={error} status={task.status} />
        </div>

        {/* Metrics Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="rounded-md border bg-card p-4 space-y-4 sticky top-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Metrics</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tokens</span>
                <span className="font-medium tabular-nums">{task.tokensUsed?.toLocaleString() || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model Calls</span>
                <span className="font-medium tabular-nums">{task.modelCalls || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tool Calls</span>
                <span className="font-medium tabular-nums">{task.toolCalls || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium tabular-nums">{task.durationMs ? `${(task.durationMs / 1000).toFixed(1)}s` : "-"}</span>
              </div>
              {output?.cost && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost</span>
                  <span className="font-medium tabular-nums">${output.cost.toFixed(4)}</span>
                </div>
              )}
              {output?.model && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Model</span>
                  <span className="font-medium text-xs">{output.model}</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

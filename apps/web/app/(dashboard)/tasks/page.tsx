import { TaskRow } from "@/components/tasks/task-row";
import { DEV_TASKS } from "@/lib/dev-data";

export default async function TasksPage() {
  const taskList = DEV_TASKS;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">Tasks</h1>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{taskList.length} tasks</span>
          <span>{taskList.filter(t => t.status === "completed").length} completed</span>
          <span>{taskList.filter(t => t.status === "running").length} running</span>
        </div>
      </div>

      <div className="rounded-md border border-border/50 card-gradient">
        <div className="px-3 py-2 border-b flex items-center gap-4 text-xs text-muted-foreground">
          <button className="font-medium text-foreground">All</button>
          <button className="hover:text-foreground">Running</button>
          <button className="hover:text-foreground">Completed</button>
          <button className="hover:text-foreground">Failed</button>
        </div>
        <div>
          {taskList.map((task: any) => {
            const input = typeof task.input === "string" ? JSON.parse(task.input) : task.input;
            const preview = input?.text || JSON.stringify(input).slice(0, 80);
            return (
              <TaskRow
                key={task.id}
                id={task.id}
                status={task.status}
                inputPreview={preview.slice(0, 60)}
                agentName={task.agentName}
                durationMs={task.durationMs}
                createdAt={task.createdAt}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

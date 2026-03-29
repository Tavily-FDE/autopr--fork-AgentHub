import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartBar } from "@/components/dashboard/chart-bar";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { TaskRow } from "@/components/tasks/task-row";
import { DEV_METRICS, DEV_TASKS, DEV_AGENTS, DEV_USAGE } from "@/lib/dev-data";

function generateChartData() {
  const days: { label: string; completed: number; failed: number; timeout: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      label: d.toLocaleDateString("en", { month: "short", day: "numeric" }),
      completed: Math.floor(Math.random() * 8) + 2,
      failed: Math.floor(Math.random() * 2),
      timeout: Math.random() > 0.8 ? 1 : 0,
    });
  }
  return days;
}

function generateActivity() {
  return [
    { id: "a1", agentName: "Customer Support Bot", action: "completed task — resolved order inquiry", status: "completed", time: hoursAgo(1) },
    { id: "a2", agentName: "Blog Content Writer", action: "started task — writing comparison article", status: "running", time: hoursAgo(1.5) },
    { id: "a3", agentName: "Invoice Data Extractor", action: "completed task — extracted 6 line items", status: "completed", time: hoursAgo(3) },
    { id: "a4", agentName: "Code Review Agent", action: "completed task — reviewed PR #142", status: "completed", time: hoursAgo(4) },
    { id: "a5", agentName: "Customer Support Bot", action: "failed task — SKU not found", status: "failed", time: hoursAgo(6) },
    { id: "a6", agentName: "Research Assistant", action: "paused by user", status: "paused", time: hoursAgo(12) },
    { id: "a7", agentName: "Code Review Agent", action: "deployed (v4)", status: "deployed", time: hoursAgo(24) },
  ];
}

function hoursAgo(n: number) {
  const d = new Date();
  d.setHours(d.getHours() - n);
  return d;
}

export default async function DashboardPage() {
  const metrics = DEV_METRICS;
  const usage = DEV_USAGE;
  const chartData = generateChartData();
  const activity = generateActivity();
  const recentTasks = DEV_TASKS.slice(0, 8);

  const successRate = metrics.successRate;
  const successColor = successRate >= 80 ? "bg-green-500" : successRate >= 50 ? "bg-yellow-500" : "bg-red-500";

  const statusCounts = { completed: 7, running: 1, queued: 1, failed: 1, timeout: 1, cancelled: 0, pending: 0 };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <MetricCard
          title="Agents Enabled"
          value={metrics.activeAgents}
          subtitle={`/ ${metrics.totalAgents}`}
          breakdown={`${DEV_AGENTS.filter(a => a.status === "deployed").length} deployed, ${DEV_AGENTS.filter(a => a.status === "paused").length} paused, ${DEV_AGENTS.filter(a => a.status === "draft").length} draft`}
        />
        <MetricCard
          title="Tasks In Progress"
          value={DEV_TASKS.filter(t => t.status === "running").length + DEV_TASKS.filter(t => t.status === "queued").length}
          subtitle="active"
          breakdown={`${DEV_TASKS.filter(t => t.status === "running").length} running, ${DEV_TASKS.filter(t => t.status === "queued").length} queued`}
        />
        <MetricCard
          title="Month Spend"
          value={`$${usage.estimatedCost}`}
          progress={(usage.taskCount / usage.maxTasks) * 100}
          progressColor={usage.taskCount / usage.maxTasks > 0.9 ? "bg-red-500" : usage.taskCount / usage.maxTasks > 0.7 ? "bg-yellow-500" : "bg-primary"}
          breakdown={`${usage.taskCount} / ${usage.maxTasks} tasks used`}
        />
        <MetricCard
          title="Success Rate"
          value={`${successRate}%`}
          progress={successRate}
          progressColor={successColor}
          breakdown="Last 7 days"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ChartBar
          title="Run Activity (14d)"
          data={chartData.map(d => ({
            label: d.label,
            segments: [
              { value: d.completed, color: "oklch(0.627 0.194 149.214)" },
              { value: d.failed, color: "oklch(0.577 0.245 27.325)" },
              { value: d.timeout, color: "oklch(0.769 0.188 70.08)" },
            ],
          }))}
          legend={[
            { label: "Completed", color: "oklch(0.627 0.194 149.214)" },
            { label: "Failed", color: "oklch(0.577 0.245 27.325)" },
            { label: "Timeout", color: "oklch(0.769 0.188 70.08)" },
          ]}
        />

        <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">By Status</p>
          <div className="space-y-2">
            {Object.entries(statusCounts).filter(([,v]) => v > 0).map(([status, count]) => (
              <div key={status} className="flex items-center gap-2 text-xs">
                <span className="w-16 text-muted-foreground capitalize">{status}</span>
                <div className="flex-1 h-1.5 bg-muted rounded-full">
                  <div className="h-1.5 rounded-full bg-primary" style={{ width: `${(count / 12) * 100}%` }} />
                </div>
                <span className="tabular-nums w-4 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">By Agent</p>
          <div className="space-y-2">
            {DEV_AGENTS.filter(a => a.status === "deployed").slice(0, 5).map(agent => {
              const count = DEV_TASKS.filter(t => t.agentId === agent.id).length;
              return (
                <div key={agent.id} className="flex items-center gap-2 text-xs">
                  <span className="w-20 truncate text-muted-foreground">{agent.name.split(" ")[0]}</span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: `${(count / 5) * 100}%` }} />
                  </div>
                  <span className="tabular-nums w-4 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border bg-card p-4 flex flex-col items-center justify-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-2">Success Rate</p>
          <span className={`text-4xl font-bold tabular-nums ${successRate >= 80 ? "text-green-600" : successRate >= 50 ? "text-yellow-600" : "text-red-600"}`}>
            {successRate}%
          </span>
          <p className="text-xs text-muted-foreground mt-1">7-day average</p>
        </div>
      </div>

      {/* Activity + Recent Tasks */}
      <div className="grid md:grid-cols-2 gap-3">
        <ActivityFeed items={activity} />

        <div className="rounded-md border border-border/50 card-gradient">
          <div className="px-4 py-3 border-b">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Recent Tasks</p>
          </div>
          <div>
            {recentTasks.map((task: any) => {
              const input = typeof task.input === "string" ? JSON.parse(task.input) : task.input;
              const preview = input?.text || JSON.stringify(input).slice(0, 60);
              return (
                <TaskRow
                  key={task.id}
                  id={task.id}
                  status={task.status}
                  inputPreview={preview.slice(0, 50)}
                  agentName={task.agentName}
                  durationMs={task.durationMs}
                  createdAt={task.createdAt}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

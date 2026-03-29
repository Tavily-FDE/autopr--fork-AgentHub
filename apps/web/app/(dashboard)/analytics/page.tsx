import { MetricCard } from "@/components/dashboard/metric-card";
import { TrendingUp, Clock, DollarSign, Zap } from "lucide-react";
import { DEV_ROI } from "@/lib/dev-data";

export default function AnalyticsPage() {
  const roi = DEV_ROI;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Analytics & ROI</h1>
        <p className="text-sm text-muted-foreground">See exactly how much AgentHub saves you.</p>
      </div>

      {/* Big ROI Banner */}
      <div className="rounded-md border border-border/50 card-gradient p-6 text-center glow-sm">
        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Your Return on Investment</p>
        <p className="text-5xl font-bold gradient-text">{roi.roi.toLocaleString()}%</p>
        <p className="text-sm text-muted-foreground mt-2">
          You saved <strong className="text-foreground">${roi.moneySaved.toLocaleString()}</strong> while spending <strong className="text-foreground">${roi.agentHubCost}</strong> on AgentHub this month.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <MetricCard title="Tasks Automated" value={roi.tasksAutomated.toLocaleString()} subtitle="this month" breakdown="vs doing manually" />
        <MetricCard title="Hours Saved" value={roi.hoursSaved.toString()} subtitle="hours" breakdown={`@ ${roi.manuallyCostPerHour}/hr manual rate`} />
        <MetricCard title="Money Saved" value={`$${roi.moneySaved.toLocaleString()}`} subtitle="net savings" breakdown={`After $${roi.agentHubCost} platform cost`} />
        <MetricCard title="Cost Per Task" value={`$${roi.costPerTask.toFixed(3)}`} subtitle="avg" breakdown="Decreasing as volume grows" />
      </div>

      {/* Trend */}
      <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Monthly Trend</p>
        <div className="space-y-2">
          {roi.trend.map((month) => (
            <div key={month.month} className="flex items-center gap-3">
              <span className="text-xs w-8 text-muted-foreground">{month.month}</span>
              <div className="flex-1 h-5 bg-muted rounded-sm overflow-hidden flex">
                <div className="h-full bg-[hsl(var(--primary))]" style={{ width: `${(month.tasks / 900) * 100}%` }} />
              </div>
              <span className="text-xs tabular-nums w-16 text-right">{month.tasks} tasks</span>
              <span className="text-xs tabular-nums w-20 text-right text-green-400">${month.saved.toLocaleString()} saved</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Agent */}
      <div className="rounded-md border border-border/50 card-gradient p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-3">Top Performing Agent</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">{roi.topAgent.name}</p>
            <p className="text-xs text-muted-foreground">{roi.topAgent.tasksSaved} tasks &middot; {roi.topAgent.hoursSaved} hours saved</p>
          </div>
          <span className="text-lg font-bold text-green-400">#{1}</span>
        </div>
      </div>
    </div>
  );
}

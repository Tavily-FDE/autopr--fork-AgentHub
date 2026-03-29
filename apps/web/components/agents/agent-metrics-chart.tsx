"use client";

import useSWR from "swr";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface MetricDay {
  date: string;
  taskCount: number;
  successCount: number;
  failCount: number;
  avgDurationMs: number;
  tokensUsed: number;
}

export function AgentMetricsChart({ agentId }: { agentId: string }) {
  const { data, isLoading } = useSWR(`/api/v1/agents/${agentId}/metrics`, fetcher);

  if (isLoading) {
    return (
      <Card>
        <CardHeader><CardTitle>Metrics (30 days)</CardTitle></CardHeader>
        <CardContent><div className="h-32 animate-pulse bg-muted rounded" /></CardContent>
      </Card>
    );
  }

  const metrics: MetricDay[] = data?.data || [];
  if (metrics.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle>Metrics (30 days)</CardTitle></CardHeader>
        <CardContent><p className="text-sm text-muted-foreground">No task data yet.</p></CardContent>
      </Card>
    );
  }

  const maxTasks = Math.max(...metrics.map((m) => m.taskCount), 1);
  const totalTasks = metrics.reduce((sum, m) => sum + m.taskCount, 0);
  const totalTokens = metrics.reduce((sum, m) => sum + (m.tokensUsed || 0), 0);
  const avgDuration = Math.round(
    metrics.reduce((sum, m) => sum + (m.avgDurationMs || 0), 0) / metrics.length
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Metrics (30 days)</CardTitle>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <span>{totalTasks} tasks</span>
          <span>{totalTokens.toLocaleString()} tokens</span>
          <span>{avgDuration}ms avg</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-1 h-24">
          {metrics.map((m) => {
            const successH = (m.successCount / maxTasks) * 100;
            const failH = (m.failCount / maxTasks) * 100;
            return (
              <div key={m.date} className="flex-1 flex flex-col justify-end gap-0.5" title={`${m.date}: ${m.taskCount} tasks`}>
                {m.failCount > 0 && (
                  <div className="bg-destructive rounded-t-sm" style={{ height: `${failH}%`, minHeight: m.failCount ? 2 : 0 }} />
                )}
                <div className="bg-primary rounded-t-sm" style={{ height: `${successH}%`, minHeight: m.successCount ? 2 : 0 }} />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

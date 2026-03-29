import { Bot, Activity, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ElementType;
}

function MetricCard({ title, value, description, icon: Icon }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

interface MetricsCardsProps {
  totalAgents: number;
  activeAgents: number;
  tasksToday: number;
  successRate: number;
}

export function MetricsCards({ totalAgents, activeAgents, tasksToday, successRate }: MetricsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard title="Total Agents" value={totalAgents} description="Across all states" icon={Bot} />
      <MetricCard title="Active Agents" value={activeAgents} description="Currently deployed" icon={Activity} />
      <MetricCard title="Tasks Today" value={tasksToday} description="Submitted today" icon={Clock} />
      <MetricCard title="Success Rate" value={`${successRate}%`} description="Last 7 days" icon={CheckCircle} />
    </div>
  );
}

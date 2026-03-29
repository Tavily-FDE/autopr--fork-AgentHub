import { Bot, Play, Pause, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface ActivityItem {
  id: string;
  agentName: string;
  action: string;
  status?: string;
  time: Date;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

const actionIcons: Record<string, React.ElementType> = {
  completed: CheckCircle,
  failed: XCircle,
  deployed: Play,
  paused: Pause,
  timeout: AlertTriangle,
};

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="rounded-md border border-border/50 card-gradient p-4 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-3">Recent Activity</p>
      <div className="space-y-0">
        {items.map((item) => {
          const Icon = actionIcons[item.status || ""] || Bot;
          return (
            <div key={item.id} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
              <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">
                  <span className="font-medium">{item.agentName}</span>
                  <span className="text-muted-foreground"> {item.action}</span>
                </p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0 tabular-nums">{timeAgo(item.time)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { Shield, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DEV_AUDIT_LOG } from "@/lib/dev-data";

const actionColors: Record<string, string> = {
  "agent.deployed": "text-green-400",
  "task.completed": "text-green-400",
  "bundle.deployed": "text-[hsl(var(--primary))]",
  "agent.config_updated": "text-blue-400",
  "api_key.created": "text-blue-400",
  "task.failed": "text-red-400",
  "agent.paused": "text-yellow-400",
  "webhook.fired": "text-muted-foreground",
  "billing.upgraded": "text-green-400",
  "member.invited": "text-blue-400",
  "usage.threshold": "text-yellow-400",
  "agent.created": "text-[hsl(var(--primary))]",
};

function timeAgo(date: Date): string {
  const s = Math.floor((Date.now() - date.getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function ActivityPage() {
  const logs = DEV_AUDIT_LOG;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
            <Shield className="h-5 w-5 text-muted-foreground" /> Audit Trail
          </h1>
          <p className="text-sm text-muted-foreground">Complete log of all actions in your workspace.</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border/50 rounded-md px-3 py-1.5">
          <Filter className="h-3 w-3" /> Filter
        </button>
      </div>

      <div className="rounded-md border border-border/50 card-gradient overflow-hidden">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-3 px-4 py-3 border-b border-border/30 last:border-0">
            <div className="mt-0.5 h-2 w-2 rounded-full bg-border/80 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className={`text-[9px] font-mono ${actionColors[log.action] || ""}`}>
                  {log.action}
                </Badge>
                <span className="text-xs text-muted-foreground">{log.actor}</span>
              </div>
              <p className="text-sm mt-0.5">
                <span className="font-medium">{log.target}</span>
                {log.details && <span className="text-muted-foreground"> — {log.details}</span>}
              </p>
            </div>
            <span className="text-[10px] text-muted-foreground tabular-nums shrink-0">{timeAgo(new Date(log.timestamp))}</span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-muted-foreground text-center">
        Audit logs are retained for 90 days on your plan. Upgrade to Enterprise for unlimited retention.
      </p>
    </div>
  );
}

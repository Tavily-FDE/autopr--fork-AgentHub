import Link from "next/link";
import { StatusDot } from "@/components/ui/status-icon";
import { Badge } from "@/components/ui/badge";

interface AgentRowProps {
  id: string;
  name: string;
  description?: string | null;
  status: string;
  model?: string;
  taskCount?: number;
  lastActive?: Date | null;
}

export function AgentRow({ id, name, description, status, model, taskCount, lastActive }: AgentRowProps) {
  return (
    <Link
      href={`/agents/${id}`}
      className="flex items-center gap-3 px-3 py-2.5 border-b border-border/50 hover:bg-accent/50 transition-colors group"
    >
      <StatusDot status={status} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{name}</p>
        {description && (
          <p className="text-xs text-muted-foreground truncate hidden sm:block">{description}</p>
        )}
      </div>
      <div className="hidden md:flex items-center gap-3 shrink-0">
        {model && (
          <Badge variant="secondary" className="text-[10px] font-normal px-1.5 py-0">
            {model}
          </Badge>
        )}
        {taskCount !== undefined && (
          <span className="text-xs text-muted-foreground tabular-nums w-16 text-right">{taskCount} tasks</span>
        )}
      </div>
    </Link>
  );
}

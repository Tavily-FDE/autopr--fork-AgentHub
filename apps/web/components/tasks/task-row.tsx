import Link from "next/link";
import { StatusIcon } from "@/components/ui/status-icon";

interface TaskRowProps {
  id: string;
  status: string;
  inputPreview: string;
  agentName?: string;
  tokensUsed?: number;
  durationMs?: number | null;
  createdAt?: Date | null;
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

export function TaskRow({ id, status, inputPreview, agentName, tokensUsed, durationMs, createdAt }: TaskRowProps) {
  return (
    <Link
      href={`/tasks/${id}`}
      className="flex items-center gap-3 px-3 py-2.5 border-b border-border/50 hover:bg-accent/50 transition-colors"
    >
      <StatusIcon status={status} size={14} />
      <span className="font-mono text-xs text-muted-foreground shrink-0">{id.slice(0, 8)}</span>
      <span className="text-sm truncate flex-1 min-w-0">{inputPreview}</span>
      <div className="hidden sm:flex items-center gap-3 shrink-0 text-xs text-muted-foreground">
        {agentName && <span className="max-w-[120px] truncate">{agentName}</span>}
        {durationMs && <span className="tabular-nums w-12 text-right">{(durationMs / 1000).toFixed(1)}s</span>}
        {createdAt && <span className="tabular-nums w-14 text-right">{timeAgo(new Date(createdAt))}</span>}
      </div>
    </Link>
  );
}

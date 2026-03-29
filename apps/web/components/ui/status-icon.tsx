import { Check, X, Loader2, Clock, MinusCircle, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const config: Record<string, { icon: React.ElementType; className: string }> = {
  completed: { icon: Check, className: "text-green-600 dark:text-green-400" },
  failed: { icon: X, className: "text-red-600 dark:text-red-400" },
  running: { icon: Loader2, className: "text-blue-600 dark:text-blue-400 animate-spin" },
  queued: { icon: Clock, className: "text-muted-foreground" },
  pending: { icon: Clock, className: "text-muted-foreground" },
  timeout: { icon: AlertTriangle, className: "text-orange-600 dark:text-orange-400" },
  cancelled: { icon: MinusCircle, className: "text-muted-foreground" },
};

export function StatusIcon({ status, size = 16 }: { status: string; size?: number }) {
  const { icon: Icon, className } = config[status] || config.pending;
  return <Icon className={cn(className, "shrink-0")} size={size} />;
}

const dotColors: Record<string, string> = {
  deployed: "bg-green-500",
  running: "bg-blue-500 animate-pulse",
  paused: "bg-yellow-500",
  draft: "bg-gray-400",
  error: "bg-red-500",
  deleted: "bg-gray-300",
};

export function StatusDot({ status }: { status: string }) {
  return (
    <span className={cn("inline-block h-2 w-2 rounded-full shrink-0", dotColors[status] || "bg-gray-400")} />
  );
}

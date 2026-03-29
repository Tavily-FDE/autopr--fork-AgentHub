import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  progress?: number; // 0-100
  progressColor?: string;
  breakdown?: string;
}

export function MetricCard({ title, value, subtitle, progress, progressColor, breakdown }: MetricCardProps) {
  return (
    <div className="rounded-md border border-border/50 card-gradient p-4 space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tabular-nums">{value}</span>
        {subtitle && <span className="text-sm text-muted-foreground">{subtitle}</span>}
      </div>
      {progress !== undefined && (
        <div className="h-1.5 w-full rounded-full bg-muted">
          <div
            className={cn("h-1.5 rounded-full transition-all", progressColor || "bg-primary")}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
      {breakdown && <p className="text-xs text-muted-foreground">{breakdown}</p>}
    </div>
  );
}

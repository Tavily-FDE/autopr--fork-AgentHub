interface BarData {
  label: string;
  segments: { value: number; color: string }[];
}

interface ChartBarProps {
  title: string;
  data: BarData[];
  legend: { label: string; color: string }[];
  height?: number;
}

export function ChartBar({ title, data, legend, height = 96 }: ChartBarProps) {
  const maxValue = Math.max(...data.map((d) => d.segments.reduce((s, seg) => s + seg.value, 0)), 1);

  return (
    <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="flex items-end gap-[3px]" style={{ height }}>
        {data.map((bar, i) => {
          const total = bar.segments.reduce((s, seg) => s + seg.value, 0);
          return (
            <div key={i} className="flex-1 flex flex-col justify-end gap-[1px]" title={`${bar.label}: ${total}`}>
              {bar.segments.map((seg, j) => {
                const h = (seg.value / maxValue) * 100;
                return seg.value > 0 ? (
                  <div key={j} className="rounded-sm min-h-[2px]" style={{ height: `${h}%`, backgroundColor: seg.color }} />
                ) : null;
              })}
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        {legend.map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-sm" style={{ backgroundColor: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

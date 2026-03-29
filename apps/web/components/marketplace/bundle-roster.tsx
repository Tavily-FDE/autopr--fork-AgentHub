import { Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Agent {
  role: string;
  description: string;
  model: string;
}

export function BundleRoster({ agents }: { agents: Agent[] }) {
  return (
    <div className="rounded-md border border-border/50 card-gradient overflow-hidden">
      <div className="px-4 py-2.5 border-b border-border/50">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Team Roster ({agents.length} agents)</p>
      </div>
      <div>
        {agents.map((agent, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-border/30 last:border-0">
            <div className="h-7 w-7 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
              <Bot className="h-3.5 w-3.5 text-[hsl(var(--primary))]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{agent.role}</p>
              <p className="text-xs text-muted-foreground truncate">{agent.description}</p>
            </div>
            <Badge variant="secondary" className="text-[9px] font-normal shrink-0 hidden sm:inline-flex">{agent.model}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

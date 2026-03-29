import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const integrations = [
  { name: "Slack", description: "Run agents from Slack with /agent commands", icon: "#", status: "available", connected: false },
  { name: "Microsoft Teams", description: "Agent bot for Teams channels", icon: "T", status: "coming-soon", connected: false },
  { name: "Zapier", description: "Trigger agents from 5000+ apps", icon: "Z", status: "available", connected: false },
  { name: "Make (Integromat)", description: "Visual automation with agent actions", icon: "M", status: "available", connected: false },
  { name: "GitHub", description: "Auto-run code review on PRs", icon: "G", status: "available", connected: false },
  { name: "Gmail", description: "Process emails with agents automatically", icon: "@", status: "coming-soon", connected: false },
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Integrations</h1>
        <p className="text-sm text-muted-foreground">Connect your agents to the tools you already use.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {integrations.map((int) => (
          <div key={int.name} className="rounded-md border border-border/50 card-gradient p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-md bg-[hsl(var(--primary))]/10 flex items-center justify-center text-lg font-bold text-[hsl(var(--primary))]">
              {int.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{int.name}</p>
                {int.status === "coming-soon" && <Badge variant="secondary" className="text-[9px]">Coming Soon</Badge>}
              </div>
              <p className="text-xs text-muted-foreground">{int.description}</p>
            </div>
            <Button
              size="sm"
              variant={int.status === "coming-soon" ? "secondary" : "outline"}
              className="h-7 text-xs shrink-0"
              disabled={int.status === "coming-soon"}
            >
              {int.connected ? "Connected" : int.status === "coming-soon" ? "Soon" : "Connect"}
            </Button>
          </div>
        ))}
      </div>

      {/* MCP Section */}
      <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">MCP Integration</p>
        <p className="text-sm">Use your agents directly in <strong>Claude Code</strong>, <strong>Cursor</strong>, and 20+ MCP-compatible tools.</p>
        <pre className="rounded-md bg-background/50 p-3 text-xs overflow-auto">
{`{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server"],
      "env": {
        "AGENTHUB_API_KEY": "ak_your_key_here"
      }
    }
  }
}`}
        </pre>
      </div>
    </div>
  );
}

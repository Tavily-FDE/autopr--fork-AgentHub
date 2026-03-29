"use client";

import { useParams } from "next/navigation";
import { Copy, ExternalLink, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEV_AGENTS } from "@/lib/dev-data";

export default function WidgetPage() {
  const params = useParams();
  const agent = DEV_AGENTS.find((a) => a.id === params.agentId) || DEV_AGENTS[0];

  const embedCode = `<script src="https://widget.agenthub.ai/v1/chat.js"
  data-agent-id="${agent.id}"
  data-theme="dark"
  data-position="bottom-right">
</script>`;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Chat Widget</h1>
        <p className="text-sm text-muted-foreground">Embed {agent.name} on your website as a floating chat widget.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Embed Code */}
        <div className="space-y-4">
          <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Embed Code</p>
            <pre className="rounded-md bg-background/50 p-3 text-xs overflow-auto">{embedCode}</pre>
            <Button variant="outline" size="sm" className="text-xs" onClick={() => navigator.clipboard.writeText(embedCode)}>
              <Copy className="mr-1.5 h-3 w-3" /> Copy Code
            </Button>
          </div>

          <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Settings</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Theme</span><Badge variant="secondary" className="text-[9px]">Dark</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Position</span><span>Bottom Right</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Auto-open</span><span>After 5s</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Branding</span><Badge variant="secondary" className="text-[9px]">Starter</Badge></div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Preview</p>
          <div className="rounded-md border border-border/50 bg-background/30 p-4 h-96 flex flex-col">
            <div className="flex items-center gap-2 pb-3 border-b border-border/30">
              <div className="h-8 w-8 rounded-full bg-[hsl(var(--primary))]/20 flex items-center justify-center">
                <Bot className="h-4 w-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <p className="text-xs font-medium">{agent.name}</p>
                <p className="text-[10px] text-green-400">Online</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              <div className="flex justify-start">
                <div className="rounded-lg bg-card/80 border border-border/30 px-3 py-2 text-xs max-w-[80%]">
                  Hi! How can I help you today?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="rounded-lg bg-[hsl(var(--primary))] text-white px-3 py-2 text-xs max-w-[80%]">
                  I need help with my order
                </div>
              </div>
              <div className="flex justify-start">
                <div className="rounded-lg bg-card/80 border border-border/30 px-3 py-2 text-xs max-w-[80%]">
                  Of course! Could you share your order number?
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-border/30">
              <div className="rounded-md border border-border/50 bg-background/50 px-3 py-2 text-xs text-muted-foreground">
                Type a message...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgentRow } from "@/components/agents/agent-row";
import { DEV_AGENTS, DEV_TASKS } from "@/lib/dev-data";

export default async function AgentsPage() {
  const agentList = DEV_AGENTS;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">Agents</h1>
        <Link href="/agents/new">
          <Button size="sm" className="h-8 text-xs">
            <Plus className="mr-1.5 h-3.5 w-3.5" />New Agent
          </Button>
        </Link>
      </div>

      <div className="rounded-md border border-border/50 card-gradient">
        <div className="px-3 py-2 border-b flex items-center gap-4 text-xs text-muted-foreground">
          <span>{agentList.length} agents</span>
          <span>{agentList.filter(a => a.status === "deployed").length} deployed</span>
          <span>{agentList.filter(a => a.status === "paused").length} paused</span>
        </div>
        <div>
          {agentList.map((agent) => {
            const config = typeof agent.config === "string" ? JSON.parse(agent.config) : agent.config;
            const taskCount = DEV_TASKS.filter(t => t.agentId === agent.id).length;
            return (
              <AgentRow
                key={agent.id}
                id={agent.id}
                name={agent.name}
                description={agent.description}
                status={agent.status}
                model={config?.model}
                taskCount={taskCount}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

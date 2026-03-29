"use client";

import { Check, Loader2 } from "lucide-react";

interface DeployProgressProps {
  agents: { role: string }[];
  deployedCount: number;
  done: boolean;
}

export function DeployProgress({ agents, deployedCount, done }: DeployProgressProps) {
  const progress = (deployedCount / agents.length) * 100;

  return (
    <div className="space-y-4">
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-2 rounded-full bg-[hsl(var(--primary))] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="space-y-2">
        {agents.map((agent, i) => {
          const isDeployed = i < deployedCount;
          const isDeploying = i === deployedCount && !done;
          return (
            <div key={i} className="flex items-center gap-3 text-sm">
              {isDeployed ? (
                <Check className="h-4 w-4 text-green-400 shrink-0" />
              ) : isDeploying ? (
                <Loader2 className="h-4 w-4 text-[hsl(var(--primary))] animate-spin shrink-0" />
              ) : (
                <div className="h-4 w-4 rounded-full border border-border/50 shrink-0" />
              )}
              <span className={isDeployed ? "text-foreground" : "text-muted-foreground"}>
                {agent.role}
              </span>
              {isDeployed && <span className="text-xs text-green-400 ml-auto">Deployed</span>}
              {isDeploying && <span className="text-xs text-[hsl(var(--primary))] ml-auto">Deploying...</span>}
            </div>
          );
        })}
      </div>
      {done && (
        <p className="text-sm font-medium text-green-400 text-center pt-2">All agents deployed successfully!</p>
      )}
    </div>
  );
}

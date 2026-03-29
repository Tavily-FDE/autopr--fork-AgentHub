"use client";

import Link from "next/link";
import { Bot, MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StateBadge } from "./state-badge";
import type { AgentStatus } from "@agenthub/types";

interface AgentCardProps {
  id: string;
  name: string;
  description?: string | null;
  status: AgentStatus;
  taskCount?: number;
  model?: string;
}

export function AgentCard({ id, name, description, status, taskCount = 0, model }: AgentCardProps) {
  return (
    <Link href={`/agents/${id}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <div className="flex items-center gap-2">
            <div className="rounded-md bg-primary/10 p-2">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">{name}</CardTitle>
              {model && <p className="text-xs text-muted-foreground mt-0.5">{model}</p>}
            </div>
          </div>
          <StateBadge status={status} />
        </CardHeader>
        <CardContent>
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{description}</p>
          )}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{taskCount} tasks</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

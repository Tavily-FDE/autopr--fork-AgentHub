"use client";

import { Badge } from "@/components/ui/badge";
import type { AgentStatus } from "@agenthub/types";

const statusConfig: Record<AgentStatus, { label: string; variant: "default" | "success" | "warning" | "destructive" | "secondary" }> = {
  draft: { label: "Draft", variant: "secondary" },
  deployed: { label: "Deployed", variant: "success" },
  paused: { label: "Paused", variant: "warning" },
  error: { label: "Error", variant: "destructive" },
  deleted: { label: "Deleted", variant: "secondary" },
};

export function StateBadge({ status }: { status: AgentStatus }) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

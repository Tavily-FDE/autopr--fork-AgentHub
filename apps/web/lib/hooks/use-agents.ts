"use client";

import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useAgents() {
  return useSWR("/api/v1/agents", fetcher);
}

export function useAgent(agentId: string) {
  return useSWR(`/api/v1/agents/${agentId}`, fetcher);
}

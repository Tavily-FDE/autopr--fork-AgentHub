"use client";

import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useTasks(agentId?: string, status?: string) {
  const params = new URLSearchParams();
  if (agentId) params.set("agentId", agentId);
  if (status) params.set("status", status);

  return useSWR(`/api/v1/tasks?${params}`, fetcher, { refreshInterval: 5000 });
}

export function useTask(taskId: string | null) {
  return useSWR(
    taskId ? `/api/v1/tasks/${taskId}` : null,
    fetcher,
    {
      refreshInterval: (data: any) =>
        data?.status === "running" || data?.status === "queued" ? 1000 : 0,
    }
  );
}

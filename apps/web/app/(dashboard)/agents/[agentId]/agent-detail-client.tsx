"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Play, Pause, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { AgentStatus } from "@agenthub/types";

interface AgentDetailClientProps {
  agent: {
    id: string;
    name: string;
    status: string;
    config: Record<string, any>;
    currentVersion: number | null;
  };
}

export function AgentDetailClient({ agent }: AgentDetailClientProps) {
  const router = useRouter();
  const [testInput, setTestInput] = useState("");
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [testStatus, setTestStatus] = useState("");

  async function handleDeploy() {
    await fetch(`/api/v1/agents/${agent.id}/deploy`, { method: "POST" });
    router.refresh();
  }

  async function handlePause() {
    await fetch(`/api/v1/agents/${agent.id}/pause`, { method: "POST" });
    router.refresh();
  }

  async function handleTest() {
    if (!testInput) return;
    setTesting(true);
    setTestResult(null);
    setTestStatus("Submitting...");
    try {
      const res = await fetch(`/api/v1/agents/${agent.id}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: testInput }),
      });
      if (!res.ok) {
        const err = await res.json();
        setTestResult(`Error: ${err.error?.message || res.statusText}`);
        return;
      }
      const { id: taskId } = await res.json();
      setTestStatus("Queued...");

      // Poll for result
      for (let i = 0; i < 300; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        const pollRes = await fetch(`/api/v1/tasks/${taskId}`);
        const task = await pollRes.json();
        setTestStatus(task.status === "running" ? "Running..." : task.status);

        if (["completed", "failed", "timeout", "cancelled"].includes(task.status)) {
          const output = typeof task.output === "string" ? JSON.parse(task.output) : task.output;
          const error = typeof task.error === "string" ? JSON.parse(task.error) : task.error;
          setTestResult(
            task.status === "completed"
              ? JSON.stringify(output, null, 2)
              : `Error: ${error?.message || task.status}`
          );
          break;
        }
      }
    } catch (err) {
      setTestResult(`Error: ${err instanceof Error ? err.message : "Unknown"}`);
    } finally {
      setTesting(false);
      setTestStatus("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(agent.status === "draft" || agent.status === "paused" || agent.status === "error") && (
          <Button onClick={handleDeploy}><Play className="mr-2 h-4 w-4" /> Deploy</Button>
        )}
        {agent.status === "deployed" && (
          <Button variant="outline" onClick={handlePause}><Pause className="mr-2 h-4 w-4" /> Pause</Button>
        )}
        <Link href={`/agents/${agent.id}/settings`}>
          <Button variant="outline"><Settings className="mr-2 h-4 w-4" /> Settings</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Configuration</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Model</span>
              <span>{agent.config.model || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Temperature</span>
              <span>{agent.config.temperature ?? "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Tokens</span>
              <span>{agent.config.maxTokens || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Version</span>
              <span>v{agent.currentVersion || 1}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Test Agent</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              placeholder="Enter test input..."
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              rows={3}
            />
            <Button onClick={handleTest} disabled={!testInput || testing} className="w-full">
              {testing ? testStatus || "Running..." : "Submit Test Task"}
            </Button>
            {testResult && (
              <pre className="mt-2 rounded-md bg-muted p-3 text-xs overflow-auto max-h-48">
                {testResult}
              </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

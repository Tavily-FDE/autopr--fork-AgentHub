"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ToolSelector, ToolSelectorLocked } from "@/components/agents/tool-selector";
import { canUseTools, type PlanTier } from "@/lib/plans";

export default function AgentSettingsPage() {
  const params = useParams();
  const router = useRouter();
  const agentId = params.agentId as string;
  const [saving, setSaving] = useState(false);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);

  // TODO: Fetch actual tier from subscription context
  const currentTier: PlanTier = "pro";
  const toolsEnabled = canUseTools(currentTier);

  // TODO: Fetch agent data and populate form

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const form = new FormData(e.currentTarget);
    try {
      await fetch(`/api/v1/agents/${agentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          description: form.get("description"),
          systemPrompt: form.get("systemPrompt"),
          model: form.get("model"),
          temperature: parseFloat(form.get("temperature") as string),
          maxTokens: parseInt(form.get("maxTokens") as string),
          tools: selectedTools,
        }),
      });
      router.push(`/agents/${agentId}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight">Agent Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="systemPrompt">System Prompt</Label>
              <Textarea id="systemPrompt" name="systemPrompt" rows={6} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <select id="model" name="model" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="claude-sonnet-4-6">Claude Sonnet 4.6</option>
                  <option value="claude-haiku-4-5">Claude Haiku 4.5</option>
                  <option value="claude-opus-4-6">Claude Opus 4.6</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature</Label>
                <Input id="temperature" name="temperature" type="number" min="0" max="2" step="0.1" defaultValue="0.7" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxTokens">Max Tokens</Label>
                <Input id="maxTokens" name="maxTokens" type="number" min="1" max="100000" defaultValue="4096" />
              </div>
            </div>
            <div className="space-y-2 pt-2">
              <Label>Autonomous Tools</Label>
              <p className="text-sm text-muted-foreground">
                Enable tools to let your agent take actions — read files, run code, search the web.
              </p>
              {toolsEnabled ? (
                <ToolSelector
                  selectedTools={selectedTools}
                  onToolsChange={setSelectedTools}
                />
              ) : (
                <ToolSelectorLocked
                  onUpgrade={() => router.push("/settings/billing")}
                />
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={async () => {
              if (confirm("Are you sure you want to delete this agent?")) {
                await fetch(`/api/v1/agents/${agentId}`, { method: "DELETE" });
                router.push("/agents");
              }
            }}
          >
            Delete Agent
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

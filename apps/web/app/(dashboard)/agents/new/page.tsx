"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TemplatePicker } from "@/components/agents/template-picker";
import { ToolSelector, ToolSelectorLocked } from "@/components/agents/tool-selector";
import { canUseTools, type PlanTier } from "@/lib/plans";

const defaultTemplates = [
  { id: "customer-support", name: "Customer Support", description: "Handle customer inquiries with empathy and accuracy", icon: "headphones", category: "Support" },
  { id: "content-writer", name: "Content Writer", description: "Create blog posts, marketing copy, and social content", icon: "pen-line", category: "Content" },
  { id: "data-extractor", name: "Data Extractor", description: "Extract structured data from unstructured text", icon: "database", category: "Data" },
  { id: "research-assistant", name: "Research Assistant", description: "Research topics and produce comprehensive summaries", icon: "search", category: "Research" },
  { id: "email-responder", name: "Email Responder", description: "Draft professional email responses", icon: "mail", category: "Communication" },
];

export default function NewAgentPage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<string>();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [model, setModel] = useState("claude-sonnet-4-6");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // TODO: Fetch actual tier from subscription context
  const currentTier: PlanTier = "pro";
  const toolsEnabled = canUseTools(currentTier);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/v1/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          systemPrompt,
          model,
          tools: selectedTools,
          templateId: selectedTemplate,
        }),
      });
      if (res.ok) {
        const agent = await res.json();
        router.push(`/agents/${agent.id}`);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Agent</h1>
        <p className="text-muted-foreground">Start from a template or build from scratch.</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Choose a Template</h2>
        <TemplatePicker
          templates={defaultTemplates}
          selected={selectedTemplate}
          onSelect={setSelectedTemplate}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agent Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="My AI Agent"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="What does this agent do?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="systemPrompt">System Prompt</Label>
              <Textarea
                id="systemPrompt"
                placeholder="You are a helpful AI assistant that..."
                rows={6}
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <select
                id="model"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              >
                <option value="claude-sonnet-4-6">Claude Sonnet 4.6</option>
                <option value="claude-haiku-4-5">Claude Haiku 4.5</option>
                <option value="claude-opus-4-6">Claude Opus 4.6</option>
              </select>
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
              <Button type="submit" disabled={!name || loading}>
                {loading ? "Creating..." : "Create Agent"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

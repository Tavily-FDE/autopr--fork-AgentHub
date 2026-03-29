"use client";

import { useState } from "react";
import { Send, Bot, User, Settings2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { DEV_AGENTS, DEV_PLAYGROUND_MESSAGES } from "@/lib/dev-data";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function PlaygroundPage() {
  const [selectedAgent, setSelectedAgent] = useState(DEV_AGENTS[0]);
  const [messages, setMessages] = useState<Message[]>(DEV_PLAYGROUND_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const config = typeof selectedAgent.config === "string" ? JSON.parse(selectedAgent.config) : selectedAgent.config;

  function handleSend() {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    // Simulate response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `[${selectedAgent.name}]: I've processed your request. Here's my analysis based on my ${config.model} model with temperature ${config.temperature}...\n\nThis is a simulated response in the playground. In production, this would call the real LLM engine.` },
      ]);
      setLoading(false);
    }, 1500);
  }

  return (
    <div className="flex h-[calc(100vh-theme(spacing.12))] gap-4 -m-6">
      {/* Config Panel */}
      <div className="w-72 border-r border-border/50 p-4 space-y-4 overflow-y-auto shrink-0">
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Configuration</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">Agent</label>
          <select
            className="w-full rounded-md border border-border/50 bg-background px-3 py-1.5 text-xs"
            value={selectedAgent.id}
            onChange={(e) => {
              const agent = DEV_AGENTS.find((a) => a.id === e.target.value);
              if (agent) { setSelectedAgent(agent); setMessages([]); }
            }}
          >
            {DEV_AGENTS.filter((a) => a.status === "deployed").map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between"><span className="text-muted-foreground">Model</span><span>{config.model}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Temperature</span><span>{config.temperature}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Max Tokens</span><span>{config.maxTokens}</span></div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">System Prompt</label>
          <div className="rounded-md border border-border/50 bg-background/50 p-2 text-xs text-muted-foreground max-h-40 overflow-y-auto">
            {config.systemPrompt || "No system prompt configured"}
          </div>
        </div>

        <Button variant="outline" size="sm" className="w-full text-xs" onClick={() => setMessages([])}>
          <RotateCcw className="mr-1.5 h-3 w-3" /> Clear Chat
        </Button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">Playground</h1>
            <Badge variant="secondary" className="text-[9px]">{selectedAgent.name}</Badge>
          </div>
          <span className="text-[10px] text-muted-foreground">Test your agents before deploying</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <Bot className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Send a message to test <strong>{selectedAgent.name}</strong></p>
              <p className="text-xs mt-1">Responses use the agent's exact config and system prompt</p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className="flex gap-3">
              <div className={`shrink-0 h-7 w-7 rounded-full flex items-center justify-center ${
                msg.role === "user" ? "bg-primary/10" : "bg-[hsl(var(--primary))]/10"
              }`}>
                {msg.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-[hsl(var(--primary))]" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-medium text-muted-foreground mb-1">
                  {msg.role === "user" ? "You" : selectedAgent.name}
                </p>
                <div className="rounded-md border border-border/30 bg-card/50 p-3 text-sm whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="shrink-0 h-7 w-7 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                <Bot className="h-3.5 w-3.5 text-[hsl(var(--primary))] animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-medium text-muted-foreground mb-1">{selectedAgent.name}</p>
                <div className="rounded-md border border-border/30 bg-card/50 p-3 text-sm text-muted-foreground">
                  Thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border/50 p-3">
          <div className="flex gap-2">
            <Textarea
              placeholder="Type a message to test the agent..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              rows={2}
              className="text-sm resize-none"
            />
            <Button onClick={handleSend} disabled={!input.trim() || loading} className="shrink-0 glow-sm">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

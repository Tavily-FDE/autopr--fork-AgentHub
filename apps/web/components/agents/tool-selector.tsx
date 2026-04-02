"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ToolInfo {
  name: string;
  label: string;
  description: string;
  category: "file" | "code" | "web";
  risk: "low" | "medium" | "high";
}

export const AVAILABLE_TOOLS: ToolInfo[] = [
  {
    name: "file_read",
    label: "File Read",
    description: "Read files from the workspace",
    category: "file",
    risk: "low",
  },
  {
    name: "file_write",
    label: "File Write",
    description: "Create and update files",
    category: "file",
    risk: "medium",
  },
  {
    name: "file_edit",
    label: "Smart Edit",
    description: "Surgical find-and-replace with diff output",
    category: "file",
    risk: "medium",
  },
  {
    name: "glob",
    label: "File Search",
    description: "Find files by name patterns",
    category: "file",
    risk: "low",
  },
  {
    name: "grep",
    label: "Content Search",
    description: "Search file contents with regex",
    category: "code",
    risk: "low",
  },
  {
    name: "bash",
    label: "Shell Command",
    description: "Execute shell commands in sandbox",
    category: "code",
    risk: "high",
  },
  {
    name: "web_fetch",
    label: "Web Fetch",
    description: "Fetch content from URLs",
    category: "web",
    risk: "medium",
  },
  {
    name: "web_search",
    label: "Web Search",
    description: "Search the web for information",
    category: "web",
    risk: "low",
  },
];

export const TOOL_BUNDLES = [
  {
    id: "code_assistant",
    label: "Code Assistant",
    description: "Read, write, and search code",
    tools: ["file_read", "file_write", "file_edit", "bash", "grep", "glob"],
  },
  {
    id: "research_agent",
    label: "Research Agent",
    description: "Search and fetch web content",
    tools: ["web_search", "web_fetch"],
  },
  {
    id: "full_autonomy",
    label: "Full Autonomy",
    description: "All tools enabled",
    tools: [
      "file_read",
      "file_write",
      "file_edit",
      "bash",
      "grep",
      "glob",
      "web_fetch",
      "web_search",
    ],
  },
];

const riskColors: Record<string, string> = {
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
  medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
};

const categoryIcons: Record<string, string> = {
  file: "📁",
  code: "⚡",
  web: "🌐",
};

interface ToolSelectorProps {
  selectedTools: string[];
  onToolsChange: (tools: string[]) => void;
  disabled?: boolean;
}

export function ToolSelector({
  selectedTools,
  onToolsChange,
  disabled = false,
}: ToolSelectorProps) {
  const [activeBundle, setActiveBundle] = useState<string | null>(null);

  function toggleTool(toolName: string) {
    if (disabled) return;
    if (selectedTools.includes(toolName)) {
      onToolsChange(selectedTools.filter((t) => t !== toolName));
      setActiveBundle(null);
    } else {
      onToolsChange([...selectedTools, toolName]);
      setActiveBundle(null);
    }
  }

  function applyBundle(bundleId: string) {
    if (disabled) return;
    const bundle = TOOL_BUNDLES.find((b) => b.id === bundleId);
    if (!bundle) return;

    if (activeBundle === bundleId) {
      onToolsChange([]);
      setActiveBundle(null);
    } else {
      onToolsChange([...bundle.tools]);
      setActiveBundle(bundleId);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium mb-2">Quick Setup</p>
        <div className="flex gap-2 flex-wrap">
          {TOOL_BUNDLES.map((bundle) => (
            <button
              key={bundle.id}
              type="button"
              onClick={() => applyBundle(bundle.id)}
              disabled={disabled}
              className={cn(
                "px-3 py-1.5 rounded-md border text-sm transition-colors",
                activeBundle === bundle.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background hover:bg-accent border-input",
                disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              {bundle.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {AVAILABLE_TOOLS.map((tool) => {
          const isSelected = selectedTools.includes(tool.name);
          return (
            <button
              key={tool.name}
              type="button"
              onClick={() => toggleTool(tool.name)}
              disabled={disabled}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg border text-left transition-all",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-input hover:border-primary/50 hover:bg-accent",
                disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              <span className="text-lg mt-0.5">{categoryIcons[tool.category]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{tool.label}</span>
                  <Badge
                    className={cn(
                      "text-[10px] px-1.5 py-0",
                      riskColors[tool.risk]
                    )}
                  >
                    {tool.risk}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {tool.description}
                </p>
              </div>
              <div
                className={cn(
                  "w-4 h-4 mt-1 rounded border flex-shrink-0 flex items-center justify-center",
                  isSelected
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-input"
                )}
              >
                {isSelected && (
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedTools.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {selectedTools.length} tool{selectedTools.length !== 1 ? "s" : ""}{" "}
          selected. Your agent can autonomously use these during task execution.
        </p>
      )}
    </div>
  );
}

interface ToolSelectorLockedProps {
  onUpgrade: () => void;
}

export function ToolSelectorLocked({ onUpgrade }: ToolSelectorLockedProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-4xl mb-3">🔒</div>
        <h3 className="font-semibold text-lg">Autonomous Tools</h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          Upgrade to Pro to enable tools like file editing, shell commands, web
          search, and more. Make your agents truly autonomous.
        </p>
        <button
          type="button"
          onClick={onUpgrade}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Upgrade to Pro — $29/mo
        </button>
      </CardContent>
    </Card>
  );
}

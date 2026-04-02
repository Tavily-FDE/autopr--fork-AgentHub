"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const toolIcons: Record<string, string> = {
  file_read: "📄",
  file_write: "✏️",
  file_edit: "🔧",
  bash: "⚡",
  grep: "🔍",
  glob: "📁",
  web_fetch: "🌐",
  web_search: "🔎",
};

const toolLabels: Record<string, string> = {
  file_read: "File Read",
  file_write: "File Write",
  file_edit: "Smart Edit",
  bash: "Shell Command",
  grep: "Content Search",
  glob: "File Search",
  web_fetch: "Web Fetch",
  web_search: "Web Search",
};

interface ToolCallBlockProps {
  tool: string;
  params: Record<string, unknown>;
  result: string;
  durationMs: number;
  index: number;
}

export function ToolCallBlock({
  tool,
  params,
  result,
  durationMs,
  index,
}: ToolCallBlockProps) {
  const [expanded, setExpanded] = useState(false);

  const icon = toolIcons[tool] || "🔧";
  const label = toolLabels[tool] || tool;

  // Extract a summary line for collapsed view
  const summary = getToolSummary(tool, params);

  return (
    <div className="border rounded-md overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 w-full px-3 py-2 text-left bg-muted/30 hover:bg-muted/50 transition-colors"
      >
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        )}
        <span className="text-base">{icon}</span>
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground truncate flex-1">
          {summary}
        </span>
        <Badge variant="outline" className="text-[10px] shrink-0">
          {durationMs < 1000
            ? `${durationMs}ms`
            : `${(durationMs / 1000).toFixed(1)}s`}
        </Badge>
      </button>

      {expanded && (
        <div className="border-t">
          {/* Parameters */}
          <div className="px-3 py-2 border-b bg-muted/10">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium mb-1">
              Parameters
            </p>
            <pre className="text-xs font-mono overflow-x-auto whitespace-pre-wrap text-muted-foreground">
              {formatParams(tool, params)}
            </pre>
          </div>

          {/* Result */}
          <div className="px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium mb-1">
              Result
            </p>
            {tool === "file_edit" && !result.startsWith("Error") ? (
              <DiffResult result={result} />
            ) : (
            <pre
              className={cn(
                "text-xs font-mono overflow-x-auto whitespace-pre-wrap max-h-64 overflow-y-auto",
                result.startsWith("Error")
                  ? "text-destructive"
                  : "text-foreground"
              )}
            >
              {result.length > 3000 ? result.slice(0, 3000) + "\n\n... (truncated)" : result}
            </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function DiffResult({ result }: { result: string }) {
  const lines = result.split("\n");
  // First line is the summary (e.g., "Edited src/utils.ts (+2 lines)")
  const summary = lines[0];
  const diffLines = lines.slice(1);

  return (
    <div className="text-xs font-mono overflow-x-auto max-h-64 overflow-y-auto">
      <p className="text-foreground font-medium mb-1">{summary}</p>
      <div className="rounded bg-muted/30 p-2">
        {diffLines.map((line, i) => {
          let lineClass = "text-muted-foreground";
          if (line.startsWith("+") && !line.startsWith("+++")) {
            lineClass = "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30";
          } else if (line.startsWith("-") && !line.startsWith("---")) {
            lineClass = "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30";
          } else if (line.startsWith("@@")) {
            lineClass = "text-blue-600 dark:text-blue-400";
          }
          return (
            <div key={i} className={cn("whitespace-pre-wrap px-1", lineClass)}>
              {line}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getToolSummary(
  tool: string,
  params: Record<string, unknown>
): string {
  switch (tool) {
    case "file_read":
      return String(params.file_path || "");
    case "file_write":
      return String(params.file_path || "");
    case "file_edit":
      return String(params.file_path || "");
    case "bash":
      return String(params.command || "").slice(0, 60);
    case "grep":
      return `"${params.pattern || ""}" in ${params.path || "."}`;
    case "glob":
      return String(params.pattern || "");
    case "web_fetch":
      return String(params.url || "");
    case "web_search":
      return String(params.query || "");
    default:
      return "";
  }
}

function formatParams(
  tool: string,
  params: Record<string, unknown>
): string {
  // Show key params in a readable format
  switch (tool) {
    case "bash":
      return `$ ${params.command || ""}`;
    case "file_read":
    case "file_write":
      return String(params.file_path || "");
    case "file_edit":
      return `${params.file_path || ""}\n- ${String(params.old_string || "").slice(0, 50)}...\n+ ${String(params.new_string || "").slice(0, 50)}...`;
    case "grep":
      return `pattern: ${params.pattern || ""}\npath: ${params.path || "."}`;
    case "glob":
      return `pattern: ${params.pattern || ""}`;
    case "web_fetch":
      return String(params.url || "");
    case "web_search":
      return `query: ${params.query || ""}`;
    default:
      return JSON.stringify(params, null, 2);
  }
}

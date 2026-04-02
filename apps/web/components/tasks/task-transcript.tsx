import { Bot, User, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { ToolCallBlock } from "@/components/tools/tool-call-block";

interface ToolCallRecord {
  tool: string;
  params: Record<string, unknown>;
  result: string;
  durationMs: number;
}

interface TranscriptProps {
  input: any;
  output: any;
  error: any;
  status: string;
}

export function TaskTranscript({ input, output, error, status }: TranscriptProps) {
  const inputText = typeof input === "object" && input?.text ? input.text : JSON.stringify(input, null, 2);
  const outputText = output?.response
    ? (typeof output.response === "string" ? output.response : JSON.stringify(output.response, null, 2))
    : output ? JSON.stringify(output, null, 2) : null;

  // Extract tool call history from output
  const toolCallHistory: ToolCallRecord[] = output?.toolCallHistory || [];

  return (
    <div className="space-y-4">
      {/* User input */}
      <div className="flex gap-3">
        <div className="shrink-0 h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
          <User className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground mb-1">Input</p>
          <div className="rounded-md bg-muted/50 border p-3 text-sm whitespace-pre-wrap">{inputText}</div>
        </div>
      </div>

      {/* Tool call history */}
      {toolCallHistory.length > 0 && (
        <div className="flex gap-3">
          <div className="shrink-0 h-7 w-7 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
            <Wrench className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Tool Calls ({toolCallHistory.length})
            </p>
            <div className="space-y-2">
              {toolCallHistory.map((call, i) => (
                <ToolCallBlock
                  key={i}
                  tool={call.tool}
                  params={call.params}
                  result={call.result}
                  durationMs={call.durationMs}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Agent output or error */}
      {(outputText || error) && (
        <div className="flex gap-3">
          <div className="shrink-0 h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-muted-foreground mb-1">
              {error ? "Error" : "Output"}
            </p>
            <div className={cn(
              "rounded-md border p-3 text-sm whitespace-pre-wrap",
              error ? "bg-destructive/5 border-destructive/20" : "bg-card"
            )}>
              {error
                ? (error.message || JSON.stringify(error, null, 2))
                : outputText}
            </div>
            {output?.cost && (
              <p className="text-xs text-muted-foreground mt-1.5">
                Model: {output.model} &middot; Cost: ${output.cost.toFixed(4)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Loading states */}
      {!outputText && !error && (status === "running" || status === "queued") && (
        <div className="flex gap-3">
          <div className="shrink-0 h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-muted-foreground mb-1">Output</p>
            <div className="rounded-md bg-muted/50 border p-3 text-sm text-muted-foreground">
              {status === "running" ? "Processing..." : "Waiting in queue..."}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

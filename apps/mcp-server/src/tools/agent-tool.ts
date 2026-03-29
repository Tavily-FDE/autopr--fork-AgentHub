import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export function createAgentTool(
  agentId: string,
  apiKey: string,
  apiUrl: string
) {
  return async (args: { input: string; priority?: string }): Promise<CallToolResult> => {
    try {
      // Submit task
      const submitRes = await fetch(`${apiUrl}/agents/${agentId}/tasks`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: args.input,
          priority: args.priority || "normal",
        }),
      });

      if (!submitRes.ok) {
        const error = await submitRes.json();
        return {
          content: [{ type: "text", text: `Error submitting task: ${error.error?.message || submitRes.statusText}` }],
          isError: true,
        };
      }

      const { id: taskId } = await submitRes.json();

      // Poll for completion (max 5 minutes)
      const timeout = 300000;
      const start = Date.now();
      const pollInterval = 1000;

      while (Date.now() - start < timeout) {
        await new Promise((r) => setTimeout(r, pollInterval));

        const statusRes = await fetch(`${apiUrl}/tasks/${taskId}`, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });

        if (!statusRes.ok) continue;

        const task = await statusRes.json();

        if (task.status === "completed") {
          const output = task.output;
          const text = typeof output === "string"
            ? output
            : typeof output === "object" && output?.response
            ? output.response
            : JSON.stringify(output, null, 2);

          return {
            content: [{ type: "text", text }],
          };
        }

        if (task.status === "failed" || task.status === "timeout") {
          return {
            content: [{ type: "text", text: `Task ${task.status}: ${task.error?.message || "Unknown error"}` }],
            isError: true,
          };
        }

        if (task.status === "cancelled") {
          return {
            content: [{ type: "text", text: "Task was cancelled" }],
            isError: true,
          };
        }
      }

      return {
        content: [{ type: "text", text: "Task timed out waiting for completion" }],
        isError: true,
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error: ${error instanceof Error ? error.message : "Unknown error"}` }],
        isError: true,
      };
    }
  };
}

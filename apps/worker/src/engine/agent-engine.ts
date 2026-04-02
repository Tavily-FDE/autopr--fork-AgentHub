import Anthropic from "@anthropic-ai/sdk";
import { getModelConfig } from "@agenthub/config";
import { calculateCost } from "./cost.js";
import { getToolDefinitions, executeTool } from "./tool-registry.js";
import type {
  AgentEngine,
  AgentConfig,
  TaskResult,
  ToolCallRecord,
  ToolContext,
} from "./types.js";

const MODEL_MAP: Record<string, string> = {
  "claude-sonnet-4-6": "claude-sonnet-4-6-20250514",
  "claude-haiku-4-5": "claude-haiku-4-5-20251001",
  "claude-opus-4-6": "claude-opus-4-6-20250514",
};

const MAX_TOOL_LOOP_ITERATIONS = 25;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export class DefaultAgentEngine implements AgentEngine {
  async executeTask(params: {
    agentConfig: AgentConfig;
    input: string | Record<string, unknown>;
    timeout: number;
    signal?: AbortSignal;
    workspaceDir?: string;
  }): Promise<TaskResult> {
    const startTime = Date.now();
    const { agentConfig, input, timeout, signal, workspaceDir } = params;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    if (signal) {
      signal.addEventListener("abort", () => controller.abort());
    }

    try {
      const modelId = MODEL_MAP[agentConfig.model] || agentConfig.model;
      const inputText =
        typeof input === "string" ? input : JSON.stringify(input);

      // Get tool definitions for enabled tools
      const toolDefs = getToolDefinitions(agentConfig.tools);
      const hasTools = toolDefs.length > 0;

      // Set up tool context for sandboxed execution
      const resolvedDir =
        workspaceDir || process.env.WORKSPACE_BASE_DIR || "/tmp/agenthub-workspaces";
      const toolContext: ToolContext = {
        workspaceDir: resolvedDir,
        signal: controller.signal,
      };

      // Build messages array for conversation loop
      const messages: Anthropic.Messages.MessageParam[] = [
        { role: "user", content: inputText },
      ];

      // Tracking
      let totalInputTokens = 0;
      let totalOutputTokens = 0;
      let modelCalls = 0;
      let toolCallCount = 0;
      const toolCallHistory: ToolCallRecord[] = [];
      let finalOutput = "";

      // Tool-use loop: keep calling the model until it gives a final text response
      for (let iteration = 0; iteration < MAX_TOOL_LOOP_ITERATIONS; iteration++) {
        // Check abort
        if (controller.signal.aborted) {
          throw new Error("Task timed out or was cancelled");
        }

        // Call the model
        const response = await client.messages.create({
          model: modelId,
          max_tokens: agentConfig.maxTokens,
          temperature: agentConfig.temperature,
          system: agentConfig.systemPrompt,
          messages,
          ...(hasTools ? { tools: toolDefs as any } : {}),
        });

        modelCalls++;
        totalInputTokens += response.usage.input_tokens;
        totalOutputTokens += response.usage.output_tokens;

        // Check if the model wants to use tools
        const toolUseBlocks = response.content.filter(
          (block): block is Anthropic.Messages.ToolUseBlock =>
            block.type === "tool_use"
        );
        const textBlocks = response.content.filter(
          (block): block is Anthropic.Messages.TextBlock =>
            block.type === "text"
        );

        // If no tool calls, we're done — extract the final text response
        if (toolUseBlocks.length === 0 || response.stop_reason === "end_turn") {
          finalOutput = textBlocks.map((b) => b.text).join("\n");

          // If there were tool calls in THIS response along with text, still process them
          if (toolUseBlocks.length === 0) {
            break;
          }
        }

        // Process tool calls
        if (toolUseBlocks.length > 0) {
          // Add assistant's response to messages
          messages.push({ role: "assistant", content: response.content });

          // Execute each tool call and collect results
          const toolResults: Anthropic.Messages.ToolResultBlockParam[] = [];

          for (const toolUse of toolUseBlocks) {
            const toolStart = Date.now();

            const result = await executeTool(
              toolUse.name,
              (toolUse.input as Record<string, unknown>) || {},
              toolContext
            );

            const toolDuration = Date.now() - toolStart;
            toolCallCount++;

            toolCallHistory.push({
              tool: toolUse.name,
              params: (toolUse.input as Record<string, unknown>) || {},
              result,
              durationMs: toolDuration,
            });

            toolResults.push({
              type: "tool_result",
              tool_use_id: toolUse.id,
              content: result,
            });
          }

          // Add tool results to messages for next iteration
          messages.push({ role: "user", content: toolResults });

          // If stop_reason was end_turn (model sent text + tool_use but wants to stop)
          if (response.stop_reason === "end_turn" && textBlocks.length > 0) {
            finalOutput = textBlocks.map((b) => b.text).join("\n");
            // Still continue to let model process tool results
          }

          continue; // Loop back to let the model process tool results
        }

        // No tool calls and we have text — done
        break;
      }

      // If we exhausted iterations without a final answer, use last text
      if (!finalOutput) {
        finalOutput = "[Agent reached maximum reasoning steps without a final answer]";
      }

      const totalTokens = totalInputTokens + totalOutputTokens;
      const cost = calculateCost(
        agentConfig.model,
        totalInputTokens,
        totalOutputTokens
      );

      return {
        output: {
          response: finalOutput,
          model: agentConfig.model,
          cost,
          toolCallHistory:
            toolCallHistory.length > 0 ? toolCallHistory : undefined,
        },
        tokensUsed: totalTokens,
        modelCalls,
        toolCalls: toolCallCount,
        toolCallHistory,
        durationMs: Date.now() - startTime,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

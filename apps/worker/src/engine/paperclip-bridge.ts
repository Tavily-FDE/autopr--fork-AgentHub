import { getModelConfig } from "@agenthub/config";
import { callAnthropic } from "./providers/anthropic.js";
import { callOpenAI } from "./providers/openai.js";
import { calculateCost } from "./cost.js";
import type { AgentEngine, AgentConfig, TaskResult } from "./types.js";

export class PaperclipBridge implements AgentEngine {
  async executeTask(params: {
    agentConfig: AgentConfig;
    input: string | Record<string, unknown>;
    timeout: number;
    signal?: AbortSignal;
  }): Promise<TaskResult> {
    const startTime = Date.now();
    const { agentConfig, input, timeout, signal } = params;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    if (signal) {
      signal.addEventListener("abort", () => controller.abort());
    }

    try {
      const modelConfig = getModelConfig(agentConfig.model);
      if (!modelConfig) {
        throw new Error(`Unsupported model: ${agentConfig.model}`);
      }

      const inputText = typeof input === "string" ? input : JSON.stringify(input);

      const request = {
        systemPrompt: agentConfig.systemPrompt,
        model: agentConfig.model,
        temperature: agentConfig.temperature ?? 0.7,
        maxTokens: agentConfig.maxTokens ?? modelConfig.maxTokens,
        input: inputText,
        signal: controller.signal,
      };

      const response = modelConfig.provider === "anthropic"
        ? await callAnthropic(request)
        : await callOpenAI(request);

      const cost = calculateCost(agentConfig.model, response.inputTokens, response.outputTokens);

      return {
        output: { response: response.output, model: agentConfig.model, cost },
        tokensUsed: response.inputTokens + response.outputTokens,
        modelCalls: 1,
        toolCalls: 0,
        durationMs: Date.now() - startTime,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

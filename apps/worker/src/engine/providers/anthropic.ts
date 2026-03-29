import Anthropic from "@anthropic-ai/sdk";
import type { LLMRequest, LLMResponse } from "./types.js";

const MODEL_MAP: Record<string, string> = {
  "claude-sonnet-4-6": "claude-sonnet-4-6-20250514",
  "claude-haiku-4-5": "claude-haiku-4-5-20251001",
  "claude-opus-4-6": "claude-opus-4-6-20250514",
};

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function callAnthropic(req: LLMRequest): Promise<LLMResponse> {
  const modelId = MODEL_MAP[req.model] || req.model;

  const response = await client.messages.create({
    model: modelId,
    max_tokens: req.maxTokens,
    temperature: req.temperature,
    system: req.systemPrompt,
    messages: [{ role: "user", content: req.input }],
  });

  const textBlocks = response.content.filter((b) => b.type === "text");
  const output = textBlocks.map((b) => b.text).join("\n");

  return {
    output,
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  };
}

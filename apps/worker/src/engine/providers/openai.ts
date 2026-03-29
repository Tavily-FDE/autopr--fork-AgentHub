import OpenAI from "openai";
import type { LLMRequest, LLMResponse } from "./types.js";

const MODEL_MAP: Record<string, string> = {
  "gpt-4o": "gpt-4o",
  "gpt-4o-mini": "gpt-4o-mini",
  "gpt-4.1": "gpt-4.1",
};

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function callOpenAI(req: LLMRequest): Promise<LLMResponse> {
  const modelId = MODEL_MAP[req.model] || req.model;

  const response = await client.chat.completions.create({
    model: modelId,
    max_tokens: req.maxTokens,
    temperature: req.temperature,
    messages: [
      { role: "system", content: req.systemPrompt },
      { role: "user", content: req.input },
    ],
  });

  const output = response.choices[0]?.message?.content || "";

  return {
    output,
    inputTokens: response.usage?.prompt_tokens || 0,
    outputTokens: response.usage?.completion_tokens || 0,
  };
}

import { getModelConfig } from "@agenthub/config";

export function calculateCost(model: string, inputTokens: number, outputTokens: number): number {
  const config = getModelConfig(model);
  if (!config) return 0;

  const inputCost = (inputTokens / 1000) * config.costPer1kInput;
  const outputCost = (outputTokens / 1000) * config.costPer1kOutput;
  return Math.round((inputCost + outputCost) * 10000) / 10000;
}

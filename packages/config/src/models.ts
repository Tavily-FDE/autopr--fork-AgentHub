export const SUPPORTED_MODELS = {
  'claude-sonnet-4-6': {
    provider: 'anthropic',
    name: 'Claude Sonnet 4.6',
    maxTokens: 8192,
    costPer1kInput: 0.003,
    costPer1kOutput: 0.015,
  },
  'claude-haiku-4-5': {
    provider: 'anthropic',
    name: 'Claude Haiku 4.5',
    maxTokens: 8192,
    costPer1kInput: 0.001,
    costPer1kOutput: 0.005,
  },
  'claude-opus-4-6': {
    provider: 'anthropic',
    name: 'Claude Opus 4.6',
    maxTokens: 8192,
    costPer1kInput: 0.015,
    costPer1kOutput: 0.075,
  },
  'gpt-4o': {
    provider: 'openai',
    name: 'GPT-4o',
    maxTokens: 16384,
    costPer1kInput: 0.005,
    costPer1kOutput: 0.015,
  },
  'gpt-4o-mini': {
    provider: 'openai',
    name: 'GPT-4o Mini',
    maxTokens: 16384,
    costPer1kInput: 0.00015,
    costPer1kOutput: 0.0006,
  },
  'gpt-4.1': {
    provider: 'openai',
    name: 'GPT-4.1',
    maxTokens: 32768,
    costPer1kInput: 0.002,
    costPer1kOutput: 0.008,
  },
} as const;

export type ModelId = keyof typeof SUPPORTED_MODELS;
export type ModelConfig = (typeof SUPPORTED_MODELS)[ModelId];

export function getModelConfig(modelId: string): ModelConfig {
  const config = SUPPORTED_MODELS[modelId as ModelId];
  if (!config) {
    throw new Error(`Unsupported model: ${modelId}`);
  }
  return config;
}

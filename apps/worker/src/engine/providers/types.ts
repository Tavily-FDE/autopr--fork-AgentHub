export interface LLMRequest {
  systemPrompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
  input: string;
  signal?: AbortSignal;
}

export interface LLMResponse {
  output: string;
  inputTokens: number;
  outputTokens: number;
}

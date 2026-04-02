import Anthropic from "@anthropic-ai/sdk";
import type { ToolDefinition, ToolContext } from "../types.js";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export const webSearchTool: ToolDefinition = {
  name: "web_search",
  description:
    "Search the web for current information. Returns search results with titles, " +
    "URLs, and summaries. Use for finding up-to-date information, documentation, etc.",
  input_schema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "The search query (minimum 2 characters)",
      },
      allowed_domains: {
        type: "array",
        items: { type: "string" },
        description: "Only return results from these domains",
      },
      blocked_domains: {
        type: "array",
        items: { type: "string" },
        description: "Exclude results from these domains",
      },
    },
    required: ["query"],
  },
  async execute(params, context) {
    const query = params.query as string;
    const allowedDomains = params.allowed_domains as string[] | undefined;
    const blockedDomains = params.blocked_domains as string[] | undefined;

    if (!query || query.length < 2) {
      throw new Error("Search query must be at least 2 characters");
    }

    if (allowedDomains && blockedDomains) {
      throw new Error(
        "Cannot specify both allowed_domains and blocked_domains"
      );
    }

    const startTime = Date.now();

    // Use Anthropic's built-in web search via tool use
    const searchToolDef: Anthropic.Messages.Tool = {
      type: "web_search_20250305" as any,
      name: "web_search",
      ...(allowedDomains ? { allowed_domains: allowedDomains } : {}),
      ...(blockedDomains ? { blocked_domains: blockedDomains } : {}),
    } as any;

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      tools: [searchToolDef],
      messages: [
        {
          role: "user",
          content: `Search the web for: ${query}`,
        },
      ],
    });

    const durationMs = Date.now() - startTime;

    // Extract results from response
    const results: string[] = [];

    for (const block of response.content) {
      if (block.type === "text") {
        results.push(block.text);
      } else if (block.type === "web_search_tool_result" as any) {
        const searchBlock = block as any;
        if (searchBlock.content && Array.isArray(searchBlock.content)) {
          for (const result of searchBlock.content) {
            if (result.type === "web_search_result") {
              results.push(
                `[${result.title}](${result.url})\n${result.snippet || ""}`
              );
            }
          }
        }
      }
    }

    if (results.length === 0) {
      return `No results found for "${query}" (${durationMs}ms)`;
    }

    let output = `Web search results for "${query}" (${durationMs}ms):\n\n`;
    output += results.join("\n\n---\n\n");

    return output;
  },
};

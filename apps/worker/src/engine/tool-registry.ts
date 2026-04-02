import type { ToolDefinition, ToolContext } from "./types.js";
import {
  fileReadTool,
  fileWriteTool,
  fileEditTool,
  bashTool,
  grepTool,
  globTool,
  webFetchTool,
  webSearchTool,
} from "./tools/index.js";

/**
 * All available tools, keyed by name.
 */
const ALL_TOOLS: Map<string, ToolDefinition> = new Map([
  [fileReadTool.name, fileReadTool],
  [fileWriteTool.name, fileWriteTool],
  [fileEditTool.name, fileEditTool],
  [bashTool.name, bashTool],
  [grepTool.name, grepTool],
  [globTool.name, globTool],
  [webFetchTool.name, webFetchTool],
  [webSearchTool.name, webSearchTool],
]);

/**
 * Get the Anthropic API tool definitions for the specified tools.
 * If no tool names provided, returns empty array (simple LLM mode).
 */
export function getToolDefinitions(
  enabledTools?: string[]
): Array<{
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
}> {
  if (!enabledTools || enabledTools.length === 0) {
    return [];
  }

  return enabledTools
    .map((name) => {
      const tool = ALL_TOOLS.get(name);
      if (!tool) return null;
      return {
        name: tool.name,
        description: tool.description,
        input_schema: tool.input_schema,
      };
    })
    .filter(Boolean) as Array<{
    name: string;
    description: string;
    input_schema: Record<string, unknown>;
  }>;
}

/**
 * Execute a tool by name with the given parameters.
 */
export async function executeTool(
  name: string,
  params: Record<string, unknown>,
  context: ToolContext
): Promise<string> {
  const tool = ALL_TOOLS.get(name);
  if (!tool) {
    return `Error: Unknown tool "${name}". Available tools: ${Array.from(ALL_TOOLS.keys()).join(", ")}`;
  }

  try {
    return await tool.execute(params, context);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return `Error executing ${name}: ${message}`;
  }
}

/**
 * Get all available tool names.
 */
export function getAllToolNames(): string[] {
  return Array.from(ALL_TOOLS.keys());
}

/**
 * Predefined tool bundles for quick agent setup.
 */
export const TOOL_BUNDLES: Record<string, string[]> = {
  code_assistant: ["file_read", "file_write", "file_edit", "bash", "grep", "glob"],
  research_agent: ["web_search", "web_fetch"],
  full_autonomy: [
    "file_read",
    "file_write",
    "file_edit",
    "bash",
    "grep",
    "glob",
    "web_fetch",
    "web_search",
  ],
};

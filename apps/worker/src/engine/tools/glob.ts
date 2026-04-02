import { readdir, stat } from "fs/promises";
import { resolve, relative, join } from "path";
import { minimatch } from "minimatch";
import type { ToolDefinition, ToolContext } from "../types.js";

const MAX_FILES = 100;
const MAX_DEPTH = 10;

async function walkDir(
  dir: string,
  pattern: string,
  results: string[],
  rootDir: string,
  depth: number = 0
): Promise<void> {
  if (depth > MAX_DEPTH || results.length >= MAX_FILES) return;

  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (results.length >= MAX_FILES) break;

    const fullPath = join(dir, entry.name);
    const relPath = relative(rootDir, fullPath);

    // Skip noisy directories
    if (
      entry.isDirectory() &&
      [".git", "node_modules", "dist", ".next", "__pycache__", ".cache"].includes(entry.name)
    ) {
      continue;
    }

    if (entry.isFile() && minimatch(relPath, pattern, { matchBase: true })) {
      results.push(relPath);
    }

    if (entry.isDirectory()) {
      await walkDir(fullPath, pattern, results, rootDir, depth + 1);
    }
  }
}

export const globTool: ToolDefinition = {
  name: "glob",
  description:
    "Find files by glob pattern. Returns matching file paths sorted alphabetically. " +
    'Supports patterns like "**/*.ts", "src/**/*.tsx", "*.json".',
  input_schema: {
    type: "object",
    properties: {
      pattern: {
        type: "string",
        description: 'Glob pattern to match files (e.g., "**/*.ts", "src/**/*.tsx")',
      },
      path: {
        type: "string",
        description:
          "Directory to search in (relative to workspace). Defaults to workspace root.",
      },
    },
    required: ["pattern"],
  },
  async execute(params, context) {
    const pattern = params.pattern as string;
    const searchPath = (params.path as string) ?? ".";

    const absPath = resolve(context.workspaceDir, searchPath);

    // Sandbox check
    if (!absPath.startsWith(resolve(context.workspaceDir))) {
      throw new Error("Access denied: path is outside the workspace directory");
    }

    const startTime = Date.now();
    const results: string[] = [];

    await walkDir(absPath, pattern, results, absPath);

    results.sort();

    const durationMs = Date.now() - startTime;
    const truncated = results.length >= MAX_FILES;

    if (results.length === 0) {
      return `No files matching "${pattern}" found in ${searchPath}. (${durationMs}ms)`;
    }

    let output = `Found ${results.length} file(s) matching "${pattern}"`;
    if (truncated) {
      output += ` (showing first ${MAX_FILES}, more may exist)`;
    }
    output += ` (${durationMs}ms):\n\n`;
    output += results.join("\n");

    return output;
  },
};

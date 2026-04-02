import { spawn } from "child_process";
import { resolve, relative } from "path";
import type { ToolDefinition, ToolContext } from "../types.js";

const MAX_RESULTS = 250;

export const grepTool: ToolDefinition = {
  name: "grep",
  description:
    "Search file contents using regex patterns (powered by ripgrep). " +
    "Returns matching lines with file paths and line numbers.",
  input_schema: {
    type: "object",
    properties: {
      pattern: {
        type: "string",
        description: "Regex pattern to search for",
      },
      path: {
        type: "string",
        description:
          "Directory or file to search in (relative to workspace). Defaults to workspace root.",
      },
      glob: {
        type: "string",
        description:
          'Glob pattern to filter files (e.g., "*.ts", "*.{js,jsx}")',
      },
      case_insensitive: {
        type: "boolean",
        description: "Case insensitive search. Default: false",
      },
      context_lines: {
        type: "number",
        description: "Number of context lines before and after each match",
      },
    },
    required: ["pattern"],
  },
  async execute(params, context) {
    const pattern = params.pattern as string;
    const searchPath = (params.path as string) ?? ".";
    const glob = params.glob as string | undefined;
    const caseInsensitive = params.case_insensitive as boolean | undefined;
    const contextLines = params.context_lines as number | undefined;

    const absPath = resolve(context.workspaceDir, searchPath);

    // Sandbox check
    if (!absPath.startsWith(resolve(context.workspaceDir))) {
      throw new Error("Access denied: path is outside the workspace directory");
    }

    const args: string[] = [
      "--no-heading",
      "--line-number",
      "--color=never",
      "--max-columns=500",
      "--max-count=100",
    ];

    if (caseInsensitive) args.push("-i");
    if (contextLines) args.push(`-C`, String(contextLines));
    if (glob) args.push("--glob", glob);

    // Exclude common noisy directories
    args.push("--glob", "!.git");
    args.push("--glob", "!node_modules");
    args.push("--glob", "!dist");
    args.push("--glob", "!.next");

    args.push("-e", pattern, absPath);

    return new Promise<string>((resolvePromise) => {
      const proc = spawn("rg", args, {
        cwd: context.workspaceDir,
        timeout: 30_000,
        stdio: ["pipe", "pipe", "pipe"],
      });

      let output = "";
      let lineCount = 0;

      proc.stdout.on("data", (chunk: Buffer) => {
        const text = chunk.toString();
        const lines = text.split("\n");
        for (const line of lines) {
          if (lineCount >= MAX_RESULTS) break;
          output += line + "\n";
          if (line.trim()) lineCount++;
        }
      });

      let stderr = "";
      proc.stderr.on("data", (chunk: Buffer) => {
        stderr += chunk.toString();
      });

      proc.on("close", (code) => {
        if (code === 1 || !output.trim()) {
          resolvePromise("No matches found.");
          return;
        }

        if (code !== 0 && code !== 1 && stderr) {
          resolvePromise(`Search error: ${stderr.trim()}`);
          return;
        }

        // Relativize paths in output
        const workDir = resolve(context.workspaceDir);
        const relativized = output
          .split("\n")
          .map((line) => {
            if (line.startsWith(workDir)) {
              return line.slice(workDir.length + 1);
            }
            return line;
          })
          .join("\n");

        let result = `Found ${lineCount} matches`;
        if (lineCount >= MAX_RESULTS) {
          result += ` (showing first ${MAX_RESULTS}, results truncated)`;
        }
        result += `:\n\n${relativized.trim()}`;

        resolvePromise(result);
      });

      proc.on("error", () => {
        // ripgrep not installed, fallback message
        resolvePromise(
          "Error: ripgrep (rg) is not installed. Install it with: brew install ripgrep"
        );
      });
    });
  },
};

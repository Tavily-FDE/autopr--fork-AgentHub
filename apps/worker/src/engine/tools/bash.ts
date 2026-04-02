import { spawn } from "child_process";
import { resolve } from "path";
import type { ToolDefinition, ToolContext } from "../types.js";

const MAX_OUTPUT_BYTES = 256 * 1024; // 256KB max output
const DEFAULT_TIMEOUT_MS = 60_000; // 60 seconds default

export const bashTool: ToolDefinition = {
  name: "bash",
  description:
    "Execute a shell command in the workspace directory. " +
    "Commands run in a sandboxed environment scoped to the workspace. " +
    "Use for running scripts, installing packages, running tests, etc.",
  input_schema: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "The shell command to execute",
      },
      timeout: {
        type: "number",
        description:
          "Timeout in milliseconds (default: 60000, max: 300000)",
      },
    },
    required: ["command"],
  },
  async execute(params, context) {
    const command = params.command as string;
    const timeout = Math.min(
      (params.timeout as number) ?? DEFAULT_TIMEOUT_MS,
      300_000
    );

    const workDir = resolve(context.workspaceDir);

    // Block dangerous patterns
    const dangerous = [
      /rm\s+-rf\s+\/(?!\S)/,
      /mkfs\./,
      /dd\s+if=.*of=\/dev/,
      /:(){ :\|:& };:/,
    ];
    for (const pattern of dangerous) {
      if (pattern.test(command)) {
        throw new Error(`Blocked: potentially destructive command`);
      }
    }

    return new Promise<string>((resolvePromise, reject) => {
      const proc = spawn("bash", ["-c", command], {
        cwd: workDir,
        timeout,
        env: {
          ...process.env,
          HOME: workDir,
          PATH: process.env.PATH,
        },
        stdio: ["pipe", "pipe", "pipe"],
      });

      let stdout = "";
      let stderr = "";
      let truncated = false;

      proc.stdout.on("data", (chunk: Buffer) => {
        if (stdout.length < MAX_OUTPUT_BYTES) {
          stdout += chunk.toString();
        } else {
          truncated = true;
        }
      });

      proc.stderr.on("data", (chunk: Buffer) => {
        if (stderr.length < MAX_OUTPUT_BYTES) {
          stderr += chunk.toString();
        }
      });

      const timeoutId = setTimeout(() => {
        proc.kill("SIGTERM");
        reject(new Error(`Command timed out after ${timeout}ms`));
      }, timeout);

      if (context.signal) {
        context.signal.addEventListener("abort", () => {
          proc.kill("SIGTERM");
        });
      }

      proc.on("close", (code) => {
        clearTimeout(timeoutId);

        let result = "";

        if (stdout.trim()) {
          result += `STDOUT:\n${stdout.trim()}`;
        }
        if (stderr.trim()) {
          if (result) result += "\n\n";
          result += `STDERR:\n${stderr.trim()}`;
        }
        if (!result) {
          result = "(no output)";
        }
        if (truncated) {
          result += `\n\n[Output truncated at ${MAX_OUTPUT_BYTES / 1024}KB]`;
        }

        result += `\n\nExit code: ${code ?? "unknown"}`;

        resolvePromise(result);
      });

      proc.on("error", (err) => {
        clearTimeout(timeoutId);
        reject(new Error(`Command failed: ${err.message}`));
      });
    });
  },
};

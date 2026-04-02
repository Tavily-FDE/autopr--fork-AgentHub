import { writeFile, mkdir, readFile } from "fs/promises";
import { resolve, relative, dirname } from "path";
import type { ToolDefinition, ToolContext } from "../types.js";

export const fileWriteTool: ToolDefinition = {
  name: "file_write",
  description:
    "Write content to a file. Creates parent directories if they don't exist. " +
    "Overwrites existing files.",
  input_schema: {
    type: "object",
    properties: {
      file_path: {
        type: "string",
        description: "Path to the file to write (relative to workspace)",
      },
      content: {
        type: "string",
        description: "The full content to write to the file",
      },
    },
    required: ["file_path", "content"],
  },
  async execute(params, context) {
    const filePath = params.file_path as string;
    const content = params.content as string;

    const absPath = resolve(context.workspaceDir, filePath);

    // Sandbox check
    if (!absPath.startsWith(resolve(context.workspaceDir))) {
      throw new Error(
        `Access denied: ${filePath} is outside the workspace directory`
      );
    }

    // Check if file exists (create vs update)
    let isUpdate = false;
    let oldLineCount = 0;
    try {
      const existing = await readFile(absPath, "utf-8");
      isUpdate = true;
      oldLineCount = existing.split("\n").length;
    } catch {
      // File doesn't exist, this is a create
    }

    // Create parent directories
    await mkdir(dirname(absPath), { recursive: true });

    // Write with LF line endings
    const normalized = content.replace(/\r\n/g, "\n");
    await writeFile(absPath, normalized, "utf-8");

    const newLineCount = normalized.split("\n").length;
    const relPath = relative(context.workspaceDir, absPath);

    if (isUpdate) {
      return `Updated ${relPath} (${oldLineCount} → ${newLineCount} lines)`;
    }
    return `Created ${relPath} (${newLineCount} lines)`;
  },
};

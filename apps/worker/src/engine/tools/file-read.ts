import { readFile, stat } from "fs/promises";
import { resolve, relative } from "path";
import type { ToolDefinition, ToolContext } from "../types.js";

export const fileReadTool: ToolDefinition = {
  name: "file_read",
  description:
    "Read a file from the filesystem. Returns file contents with line numbers. " +
    "Use offset and limit for partial reads of large files.",
  input_schema: {
    type: "object",
    properties: {
      file_path: {
        type: "string",
        description: "Path to the file to read (relative to workspace)",
      },
      offset: {
        type: "number",
        description: "Line number to start reading from (0-based). Default: 0",
      },
      limit: {
        type: "number",
        description: "Maximum number of lines to read. Default: 2000",
      },
    },
    required: ["file_path"],
  },
  async execute(params, context) {
    const filePath = params.file_path as string;
    const offset = (params.offset as number) ?? 0;
    const limit = (params.limit as number) ?? 2000;

    const absPath = resolve(context.workspaceDir, filePath);

    // Sandbox check: must be within workspace
    if (!absPath.startsWith(resolve(context.workspaceDir))) {
      throw new Error(
        `Access denied: ${filePath} is outside the workspace directory`
      );
    }

    const fileStat = await stat(absPath);
    if (!fileStat.isFile()) {
      throw new Error(`Not a file: ${filePath}`);
    }

    const content = await readFile(absPath, "utf-8");
    const lines = content.split("\n");
    const totalLines = lines.length;

    const sliced = lines.slice(offset, offset + limit);
    const numbered = sliced
      .map((line, i) => `${offset + i + 1}\t${line}`)
      .join("\n");

    const relPath = relative(context.workspaceDir, absPath);
    const truncated = offset + limit < totalLines;

    let result = `File: ${relPath} (${totalLines} lines total)`;
    if (offset > 0 || truncated) {
      result += `\nShowing lines ${offset + 1}-${Math.min(offset + limit, totalLines)}`;
    }
    result += `\n\n${numbered}`;
    if (truncated) {
      result += `\n\n... ${totalLines - offset - limit} more lines. Use offset=${offset + limit} to continue reading.`;
    }

    return result;
  },
};

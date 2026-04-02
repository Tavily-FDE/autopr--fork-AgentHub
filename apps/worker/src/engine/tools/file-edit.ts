import { readFile, writeFile, stat } from "fs/promises";
import { resolve, relative } from "path";
import type { ToolDefinition, ToolContext } from "../types.js";
import {
  findActualString,
  countOccurrences,
  generatePatch,
  getContextSnippet,
} from "./file-edit-utils.js";

export const fileEditTool: ToolDefinition = {
  name: "file_edit",
  description:
    "Perform surgical find-and-replace edits on a file. More precise than " +
    "file_write — only changes the targeted text, leaving everything else intact. " +
    "Returns a unified diff showing exactly what changed.",
  input_schema: {
    type: "object",
    properties: {
      file_path: {
        type: "string",
        description: "Path to the file to edit (relative to workspace)",
      },
      old_string: {
        type: "string",
        description: "The exact text to find and replace",
      },
      new_string: {
        type: "string",
        description: "The replacement text",
      },
      replace_all: {
        type: "boolean",
        description:
          "Replace all occurrences (default: false, only replaces first occurrence)",
      },
    },
    required: ["file_path", "old_string", "new_string"],
  },
  async execute(params, context) {
    const filePath = params.file_path as string;
    const oldString = params.old_string as string;
    const newString = params.new_string as string;
    const replaceAll = (params.replace_all as boolean) ?? false;

    const absPath = resolve(context.workspaceDir, filePath);

    // Sandbox check
    if (!absPath.startsWith(resolve(context.workspaceDir))) {
      throw new Error(
        `Access denied: ${filePath} is outside the workspace directory`
      );
    }

    // Verify file exists
    const fileStat = await stat(absPath);
    if (!fileStat.isFile()) {
      throw new Error(`Not a file: ${filePath}`);
    }

    // Prevent editing huge files
    if (fileStat.size > 1024 * 1024 * 10) {
      throw new Error(
        `File too large for editing (${(fileStat.size / 1024 / 1024).toFixed(1)}MB). Max: 10MB.`
      );
    }

    // Read current content
    const content = await readFile(absPath, "utf-8");
    const relPath = relative(context.workspaceDir, absPath);

    // old_string and new_string must differ
    if (oldString === newString) {
      return `No changes needed: old_string and new_string are identical.`;
    }

    // Find the target string (exact or fuzzy)
    const match = findActualString(content, oldString, replaceAll);

    if (!match) {
      const snippet = getContextSnippet(content, oldString);
      return (
        `Error: Could not find the specified text in ${relPath}.\n\n` +
        `Searched for:\n${oldString.slice(0, 200)}${oldString.length > 200 ? "..." : ""}\n\n` +
        `${snippet}\n\n` +
        `Tip: Make sure old_string matches the file content exactly, including whitespace and indentation.`
      );
    }

    // Check for ambiguous matches when not using replace_all
    if (!replaceAll) {
      const occurrences = countOccurrences(content, match.matchedText);
      if (occurrences > 1) {
        return (
          `Error: Found ${occurrences} occurrences of the search text in ${relPath}. ` +
          `The edit must target a unique string. Either:\n` +
          `1. Include more surrounding context in old_string to make it unique\n` +
          `2. Set replace_all: true to replace all ${occurrences} occurrences`
        );
      }
    }

    // Perform the replacement
    let newContent: string;
    if (replaceAll) {
      newContent = content.split(match.matchedText).join(newString);
    } else {
      const idx = content.indexOf(match.matchedText);
      newContent =
        content.substring(0, idx) +
        newString +
        content.substring(idx + match.matchedText.length);
    }

    // Write updated content
    await writeFile(absPath, newContent, "utf-8");

    // Generate diff
    const diff = generatePatch(relPath, content, newContent);

    // Count changes
    const replacements = replaceAll
      ? countOccurrences(content, match.matchedText)
      : 1;
    const addedLines =
      newString.split("\n").length - oldString.split("\n").length;

    let result = `Edited ${relPath}`;
    if (replacements > 1) {
      result += ` (${replacements} replacements)`;
    }
    if (addedLines > 0) {
      result += ` (+${addedLines} lines)`;
    } else if (addedLines < 0) {
      result += ` (${addedLines} lines)`;
    }
    result += `\n\n${diff}`;

    return result;
  },
};

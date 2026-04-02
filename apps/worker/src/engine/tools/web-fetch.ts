import type { ToolDefinition, ToolContext } from "../types.js";

const MAX_CONTENT_SIZE = 100 * 1024; // 100KB max content to return

export const webFetchTool: ToolDefinition = {
  name: "web_fetch",
  description:
    "Fetch content from a URL. Returns the page text content (HTML stripped). " +
    "Useful for reading documentation, API responses, or web pages.",
  input_schema: {
    type: "object",
    properties: {
      url: {
        type: "string",
        description: "The URL to fetch",
      },
    },
    required: ["url"],
  },
  async execute(params, context) {
    const url = params.url as string;

    // Validate URL
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error(`Invalid URL: ${url}`);
    }

    // Only allow http/https
    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error(`Unsupported protocol: ${parsed.protocol}`);
    }

    const startTime = Date.now();

    const response = await fetch(url, {
      signal: context.signal,
      headers: {
        "User-Agent": "AgentHub/1.0 (AI Agent Fetch)",
        Accept: "text/html,application/json,text/plain,*/*",
      },
      redirect: "follow",
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const isText =
      contentType.includes("text/") ||
      contentType.includes("application/json") ||
      contentType.includes("application/xml");

    if (!isText) {
      return `Fetched ${url} — binary content (${contentType}), ${response.headers.get("content-length") ?? "unknown"} bytes. Cannot display binary content.`;
    }

    let text = await response.text();
    const originalSize = text.length;

    // For HTML, do a basic strip of tags to get text content
    if (contentType.includes("text/html")) {
      // Remove script and style blocks
      text = text.replace(/<script[\s\S]*?<\/script>/gi, "");
      text = text.replace(/<style[\s\S]*?<\/style>/gi, "");
      // Remove HTML tags
      text = text.replace(/<[^>]+>/g, " ");
      // Collapse whitespace
      text = text.replace(/\s+/g, " ").trim();
      // Decode common HTML entities
      text = text
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ");
    }

    // For JSON, pretty-print
    if (isJson) {
      try {
        text = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // Keep raw text if JSON parse fails
      }
    }

    // Truncate if too large
    let truncated = false;
    if (text.length > MAX_CONTENT_SIZE) {
      text = text.slice(0, MAX_CONTENT_SIZE);
      truncated = true;
    }

    const durationMs = Date.now() - startTime;

    let result = `Fetched: ${url}\n`;
    result += `Status: ${response.status} ${response.statusText}\n`;
    result += `Content-Type: ${contentType}\n`;
    result += `Size: ${originalSize} bytes (${durationMs}ms)\n`;
    if (truncated) {
      result += `[Truncated to ${MAX_CONTENT_SIZE / 1024}KB]\n`;
    }
    result += `\n${text}`;

    return result;
  },
};

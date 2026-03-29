import { createServer } from "./server.js";

async function main() {
  const apiKey = process.env.AGENTHUB_API_KEY;
  const workspace = process.env.AGENTHUB_WORKSPACE;
  const apiUrl = process.env.AGENTHUB_API_URL || "http://localhost:3000/api/v1";
  const mode = process.argv.includes("--sse") ? "sse" : "stdio";

  if (!apiKey) {
    console.error("Error: AGENTHUB_API_KEY environment variable is required");
    process.exit(1);
  }

  console.error(`AgentHub MCP Server starting (${mode} mode)...`);

  const server = await createServer({ apiKey, workspace, apiUrl });

  if (mode === "stdio") {
    const { StdioServerTransport } = await import("@modelcontextprotocol/sdk/server/stdio.js");
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("AgentHub MCP Server connected via stdio");
  } else {
    const { SSEServerTransport } = await import("@modelcontextprotocol/sdk/server/sse.js");
    const http = await import("http");
    const port = parseInt(process.env.MCP_PORT || "3001");

    const sessions = new Map<string, any>();

    const httpServer = http.createServer(async (req, res) => {
      // CORS headers
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");

      if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
      }

      if (req.url === "/sse") {
        const sessionId = crypto.randomUUID();
        const transport = new SSEServerTransport(`/messages?sessionId=${sessionId}`, res);
        sessions.set(sessionId, transport);

        // Clean up on disconnect
        res.on("close", () => sessions.delete(sessionId));

        await server.connect(transport);
      } else if (req.url?.startsWith("/messages") && req.method === "POST") {
        const url = new URL(req.url, `http://localhost:${port}`);
        const sessionId = url.searchParams.get("sessionId");
        const transport = sessionId ? sessions.get(sessionId) : null;

        if (!transport) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Invalid session" }));
          return;
        }

        let body = "";
        req.on("data", (chunk: any) => (body += chunk));
        req.on("end", () => {
          transport.handlePostMessage(req, res, body);
        });
      } else if (req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "ok", sessions: sessions.size }));
      } else {
        res.writeHead(404);
        res.end();
      }
    });

    httpServer.listen(port, () => {
      console.error(`AgentHub MCP Server listening on port ${port} (SSE)`);
    });
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});

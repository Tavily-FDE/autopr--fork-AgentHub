import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { authenticate } from "./auth.js";
import { createAgentTool } from "./tools/agent-tool.js";

interface ServerOptions {
  apiKey: string;
  workspace?: string;
  apiUrl: string;
}

interface Agent {
  id: string;
  name: string;
  description: string | null;
  status: string;
  config: Record<string, any>;
}

async function fetchAllDeployedAgents(apiKey: string, apiUrl: string): Promise<Agent[]> {
  const allAgents: Agent[] = [];
  let cursor: string | undefined;

  do {
    const url = new URL(`${apiUrl}/agents`);
    url.searchParams.set("status", "deployed");
    url.searchParams.set("limit", "100");
    if (cursor) url.searchParams.set("cursor", cursor);

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!res.ok) break;

    const { data, nextCursor } = await res.json();
    allAgents.push(...data);
    cursor = nextCursor;
  } while (cursor);

  return allAgents;
}

export async function createServer(options: ServerOptions) {
  const { apiKey, apiUrl } = options;

  const authInfo = await authenticate(apiKey, apiUrl);
  console.error(`Authenticated as workspace: ${authInfo.workspaceId}`);

  const server = new McpServer({
    name: "AgentHub",
    version: "0.1.0",
  });

  // List agents tool
  server.tool(
    "list_agents",
    "List all agents in the workspace with their status",
    {
      status: z.enum(["draft", "deployed", "paused", "all"]).optional().describe("Filter by status"),
    },
    async (args) => {
      const statusParam = args.status && args.status !== "all" ? `?status=${args.status}` : "";
      const res = await fetch(`${apiUrl}/agents${statusParam}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (!res.ok) {
        return { content: [{ type: "text" as const, text: "Failed to list agents" }], isError: true };
      }
      const { data } = await res.json();
      const text = data.map((a: Agent) => `- ${a.name} [${a.status}] (${a.id})`).join("\n");
      return { content: [{ type: "text" as const, text: text || "No agents found" }] };
    }
  );

  // Register deployed agents as tools
  const agents = await fetchAllDeployedAgents(apiKey, apiUrl);

  for (const agent of agents) {
    const toolName = agent.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
      || `agent_${agent.id.slice(0, 8)}`;

    console.error(`Registering tool: ${toolName} (${agent.id})`);

    server.tool(
      toolName,
      agent.description || `Run the ${agent.name} agent`,
      {
        input: z.string().describe("The input/prompt for the agent"),
        priority: z.enum(["low", "normal", "high"]).optional().describe("Task priority"),
      },
      createAgentTool(agent.id, apiKey, apiUrl)
    );
  }

  console.error(`Registered ${agents.length} agent tool(s) + list_agents`);
  return server;
}

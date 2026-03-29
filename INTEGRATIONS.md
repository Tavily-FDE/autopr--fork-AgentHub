# AgentHub — Integration & MCP Specifications

**Version:** 1.0
**Date:** 2026-03-27
**Status:** Draft
**Owner:** Engineering Team

---

## 1. Integration Architecture Overview

### 1.1 Integration Layer Architecture

```
┌──────────────────────────────────────────────────────────────────────────┐
│                        INBOUND INTEGRATIONS                              │
│                                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────────────┐  │
│  │ MCP        │  │ REST API   │  │ GPT        │  │ Website Widget   │  │
│  │ Clients    │  │ Consumers  │  │ Actions    │  │ (Embedded)       │  │
│  │            │  │            │  │            │  │                  │  │
│  │ • Claude   │  │ • Custom   │  │ • ChatGPT  │  │ • Script tag     │  │
│  │   Code     │  │   apps     │  │ • Custom   │  │ • React          │  │
│  │ • Cursor   │  │ • Zapier   │  │   GPTs     │  │   Component      │  │
│  │ • Windsurf │  │ • Make     │  │            │  │ • iFrame         │  │
│  │ • Custom   │  │ • n8n      │  │            │  │                  │  │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └────────┬─────────┘  │
│        │               │               │                   │            │
└────────┼───────────────┼───────────────┼───────────────────┼────────────┘
         │               │               │                   │
         ▼               ▼               ▼                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                     AGENTHUB CORE PLATFORM                               │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │                    Integration Gateway                            │   │
│  │                                                                    │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │   │
│  │  │ MCP      │  │ API Key  │  │ OAuth    │  │ Embed Token      │  │   │
│  │  │ Auth     │  │ Auth     │  │ 2.0 Auth │  │ Auth             │  │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘  │   │
│  │                                                                    │   │
│  │  ┌──────────────────────────────────────────────────────────────┐ │   │
│  │  │  Rate Limiter → Validator → Router → Agent Execution Engine │ │   │
│  │  └──────────────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
         │               │               │                   │
         ▼               ▼               ▼                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                      OUTBOUND INTEGRATIONS                               │
│                                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────────────┐  │
│  │ LLM APIs   │  │ Webhooks   │  │ Email      │  │ External Tool    │  │
│  │            │  │            │  │ (Resend)   │  │ APIs             │  │
│  │ • Anthropic│  │ • Customer │  │            │  │                  │  │
│  │ • OpenAI   │  │   endpoints│  │ • Alerts   │  │ • Shopify        │  │
│  │ • Custom   │  │ • Zapier   │  │ • Reports  │  │ • QuickBooks     │  │
│  │            │  │ • Make     │  │ • Invites  │  │ • Slack          │  │
│  └────────────┘  └────────────┘  └────────────┘  └──────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Authentication Methods by Integration Type

| Integration | Auth Method | Token Type | Scope |
|---|---|---|---|
| REST API | API Key | `ak_live_xxxx` | Per-workspace |
| MCP Server | API Key (in env config) | `ak_live_xxxx` | Per-workspace |
| GPT Actions | OAuth 2.0 | Access token + refresh | Per-workspace |
| Website Widget | Embed Token | `wt_xxxx` | Per-agent |
| Webhooks (outbound) | HMAC-SHA256 | Signing secret | Per-webhook |
| OpenClaw Import | API Key | `ak_live_xxxx` | Per-workspace |

### 1.3 Rate Limits by Integration Type

| Integration | Free | Starter | Pro | Enterprise |
|---|---|---|---|---|
| REST API | 60 req/min | 300 req/min | 1,000 req/min | Custom |
| MCP Tool Calls | 30/min | 60/min | 120/min | Custom |
| GPT Actions | 20/min | 60/min | 120/min | Custom |
| Widget Messages | 10/min/session | 30/min/session | 30/min/session | Custom |
| Webhook Deliveries | 5/sec | 10/sec | 50/sec | Custom |

---

## 2. MCP Server Architecture

### 2.1 What is MCP?

**Model Context Protocol (MCP)** is an open standard developed by Anthropic that enables AI assistants to securely connect to external tools, data sources, and services through a standardized interface. Think of it as "USB-C for AI" — a universal connector that works across any MCP-compatible client.

**Why MCP matters for AgentHub:**
- Users can invoke their deployed agents directly from Claude Code, Cursor, Windsurf, or any MCP client
- No custom integration code needed — standard protocol handles everything
- 98.7% token reduction compared to loading full API documentation into the AI's context
- AgentHub becomes usable from every developer's existing workflow

### 2.2 Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│  MCP CLIENT (Claude Code / Cursor / Windsurf / Custom)               │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  1. User: "Run my customer support agent on this email"       │  │
│  │  2. AI discovers available tools from MCP server              │  │
│  │  3. AI calls tool: agent_cs_support({ input: "..." })        │  │
│  │  4. Result displayed to user                                  │  │
│  └────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
                    MCP Protocol (stdio or SSE)
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  AGENTHUB MCP SERVER (Railway)                                       │
│                                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ Auth Layer   │  │ Tool         │  │ Task Execution           │  │
│  │              │  │ Registry     │  │                          │  │
│  │ API key      │  │              │  │ 1. Create task           │  │
│  │ validation   │  │ Dynamic list │  │ 2. Enqueue (BullMQ)     │  │
│  │              │  │ from DB:     │  │ 3. Wait for result      │  │
│  │ Workspace    │  │ deployed     │  │ 4. Return to MCP client │  │
│  │ scoping      │  │ agents →     │  │                          │  │
│  │              │  │ MCP tools    │  │                          │  │
│  └──────────────┘  └──────────────┘  └──────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  Transport Options                                           │    │
│  │                                                               │    │
│  │  stdio  → Local MCP client (npx @agenthub/mcp-server)       │    │
│  │  SSE    → Remote MCP client (https://mcp.agenthub.ai/...)   │    │
│  │  HTTP   → Streamable HTTP (serverless-compatible, future)    │    │
│  └──────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```

### 2.3 Server Implementation

#### NPM Package: `@agenthub/mcp-server`

Published as an npm package so users can run it locally via `npx`:

```typescript
#!/usr/bin/env node
// @agenthub/mcp-server/src/index.ts

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const AGENTHUB_API_URL = process.env.AGENTHUB_API_URL || 'https://api.agenthub.ai';
const API_KEY = process.env.AGENTHUB_API_KEY;
const WORKSPACE = process.env.AGENTHUB_WORKSPACE;

if (!API_KEY) {
  console.error('AGENTHUB_API_KEY environment variable is required');
  process.exit(1);
}

const server = new McpServer({
  name: 'agenthub',
  version: '1.0.0',
});

// Fetch deployed agents and register as tools
async function registerTools() {
  const response = await fetch(
    `${AGENTHUB_API_URL}/api/v1/agents?status=deployed`,
    {
      headers: { Authorization: `Bearer ${API_KEY}` },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch agents: ${response.statusText}`);
  }

  const { data: agents } = await response.json();

  for (const agent of agents) {
    server.tool(
      // Tool name: workspace/agent-name (URL-safe)
      `${agent.name.toLowerCase().replace(/\s+/g, '-')}`,
      // Tool description
      agent.description || `Run a task with the "${agent.name}" agent`,
      // Input schema
      {
        input: z.string().describe(
          'The task instruction or input for the agent. Be specific about what you want the agent to do.'
        ),
        priority: z
          .enum(['low', 'normal', 'high'])
          .optional()
          .default('normal')
          .describe('Task priority. Use "high" for time-sensitive tasks.'),
      },
      // Handler
      async ({ input, priority }) => {
        // Submit task
        const taskResponse = await fetch(
          `${AGENTHUB_API_URL}/api/v1/agents/${agent.id}/tasks`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ input, priority }),
          }
        );

        if (!taskResponse.ok) {
          const error = await taskResponse.json();
          return {
            content: [{
              type: 'text' as const,
              text: `Error: ${error.error?.message || 'Failed to submit task'}`,
            }],
            isError: true,
          };
        }

        const task = await taskResponse.json();

        // Poll for completion (with timeout)
        const timeoutMs = (agent.config?.timeout || 300) * 1000;
        const startTime = Date.now();

        while (Date.now() - startTime < timeoutMs) {
          const statusResponse = await fetch(
            `${AGENTHUB_API_URL}/api/v1/tasks/${task.id}`,
            {
              headers: { Authorization: `Bearer ${API_KEY}` },
            }
          );

          const taskStatus = await statusResponse.json();

          if (taskStatus.status === 'completed') {
            const output = typeof taskStatus.output === 'string'
              ? taskStatus.output
              : JSON.stringify(taskStatus.output, null, 2);

            return {
              content: [{
                type: 'text' as const,
                text: output,
              }],
            };
          }

          if (taskStatus.status === 'failed') {
            return {
              content: [{
                type: 'text' as const,
                text: `Agent task failed: ${taskStatus.error?.message || 'Unknown error'}`,
              }],
              isError: true,
            };
          }

          // Wait 2 seconds before polling again
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }

        return {
          content: [{
            type: 'text' as const,
            text: `Task timed out after ${timeoutMs / 1000} seconds. Task ID: ${task.id}`,
          }],
          isError: true,
        };
      }
    );
  }
}

// Also register utility tools
server.tool(
  'list-agents',
  'List all deployed agents in your AgentHub workspace',
  {},
  async () => {
    const response = await fetch(
      `${AGENTHUB_API_URL}/api/v1/agents`,
      {
        headers: { Authorization: `Bearer ${API_KEY}` },
      }
    );

    const { data: agents } = await response.json();
    const summary = agents.map((a: any) =>
      `• ${a.name} (${a.status}) — ${a.description || 'No description'}`
    ).join('\n');

    return {
      content: [{
        type: 'text' as const,
        text: `Agents in workspace:\n\n${summary}`,
      }],
    };
  }
);

server.tool(
  'task-status',
  'Check the status of a previously submitted task',
  {
    taskId: z.string().describe('The task ID to check'),
  },
  async ({ taskId }) => {
    const response = await fetch(
      `${AGENTHUB_API_URL}/api/v1/tasks/${taskId}`,
      {
        headers: { Authorization: `Bearer ${API_KEY}` },
      }
    );

    const task = await response.json();
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify(task, null, 2),
      }],
    };
  }
);

// Start
async function main() {
  await registerTools();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`AgentHub MCP server running (workspace: ${WORKSPACE})`);
}

main().catch(console.error);
```

### 2.4 MCP Configuration Examples

#### Claude Code

File: `~/.claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server@latest"],
      "env": {
        "AGENTHUB_API_KEY": "ak_live_xxxxxxxxxxxxxxxxxxxx",
        "AGENTHUB_WORKSPACE": "my-startup"
      }
    }
  }
}
```

**Usage in Claude Code:**

```
You: "Use my customer-support agent to draft a reply to this email: [paste email]"

Claude: I'll use your AgentHub customer-support agent to handle this.
[Calls tool: customer-support({ input: "Draft a reply to: ..." })]

Result: "Dear Customer, Thank you for reaching out..."
```

#### Cursor

File: `.cursor/mcp.json` (project-level) or `~/.cursor/mcp.json` (global)

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server@latest"],
      "env": {
        "AGENTHUB_API_KEY": "ak_live_xxxxxxxxxxxxxxxxxxxx",
        "AGENTHUB_WORKSPACE": "my-startup"
      }
    }
  }
}
```

#### Remote SSE (for hosted MCP)

For clients that support remote MCP servers:

```json
{
  "mcpServers": {
    "agenthub": {
      "url": "https://mcp.agenthub.ai/my-startup/sse",
      "headers": {
        "Authorization": "Bearer ak_live_xxxxxxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

### 2.5 MCP Server Deployment

| Deployment | Transport | Use Case |
|---|---|---|
| npm package (`npx`) | stdio | Local development, Claude Code, Cursor |
| Hosted endpoint | SSE | Remote clients, shared team access |
| Docker container | stdio or SSE | Self-hosted deployments |

**Hosted MCP endpoint:**
- URL format: `https://mcp.agenthub.ai/{workspace_slug}/sse`
- Runs on Railway as a persistent Node.js process
- Auto-scales based on connection count
- Health check: MCP ping/pong at `/health`

### 2.6 Tool Lifecycle

When agents are deployed, paused, or deleted, the MCP tool list must update:

```
Agent Deployed → MCP tool registered → available to all connected clients
Agent Paused   → MCP tool removed → clients get updated tool list
Agent Deleted  → MCP tool removed → clients get updated tool list
Agent Config Updated → MCP tool description/schema updated
```

For the npm package (stdio), users restart the server to pick up changes.
For the hosted endpoint (SSE), tool list updates are pushed to connected clients in real-time.

---

## 3. OpenClaw Integration

### 3.1 What is OpenClaw?

[OpenClaw](https://openclaw.ai/) is an open-source, self-hosted personal AI assistant that bridges AI models with 23+ messaging platforms (WhatsApp, Telegram, Slack, Discord, etc.) and 50+ third-party integrations. It runs locally with a WebSocket control plane and supports MCP for tool integration.

### 3.2 Why Integrate?

- OpenClaw users can leverage AgentHub agents as tools (via MCP)
- AgentHub users can import OpenClaw agent definitions to migrate
- Cross-platform agent portability increases adoption of both platforms

### 3.3 Integration via MCP (Primary)

Since OpenClaw supports MCP Registry, users simply add AgentHub's MCP server to their OpenClaw configuration:

```yaml
# OpenClaw MCP configuration
mcp:
  servers:
    agenthub:
      command: npx
      args: ["-y", "@agenthub/mcp-server@latest"]
      env:
        AGENTHUB_API_KEY: "ak_live_xxxxxxxxxxxxxxxxxxxx"
        AGENTHUB_WORKSPACE: "my-workspace"
```

Once configured, OpenClaw's AI can use AgentHub agents as tools:

```
User (via WhatsApp): "Use my research agent to find pricing data for competitors"
OpenClaw → MCP → AgentHub → research-agent executes → result back to WhatsApp
```

### 3.4 Agent Import/Export (P1)

#### Import: OpenClaw → AgentHub

**Endpoint:** `POST /api/v1/agents/import/openclaw`

```typescript
interface OpenClawImportRequest {
  definition: OpenClawAgentDefinition;  // OpenClaw JSON format
  name?: string;                         // Override name
  automap?: boolean;                     // Auto-map fields (default: true)
}
```

**Field Mapping:**

| OpenClaw Field | AgentHub Field | Notes |
|---|---|---|
| `name` | `name` | Direct mapping |
| `description` | `description` | Direct mapping |
| `system_prompt` | `config.systemPrompt` | Direct mapping |
| `model` | `config.model` | Mapped to nearest supported model |
| `temperature` | `config.temperature` | Direct mapping |
| `max_tokens` | `config.maxTokens` | Direct mapping |
| `tools[]` | `config.tools[]` | Mapped to AgentTool format |
| `channels[]` | — | Not applicable (AgentHub uses different integration model) |
| `memory.enabled` | `config.memory.enabled` | Direct mapping |
| `memory.context_window` | `config.memory.contextWindow` | Direct mapping |

**Model Mapping:**

| OpenClaw Model | AgentHub Model |
|---|---|
| `claude-3.5-sonnet` | `claude-sonnet-4-6` |
| `claude-3-haiku` | `claude-haiku-4-5-20251001` |
| `gpt-4o` | `gpt-4o` |
| `gpt-4o-mini` | `gpt-4o-mini` |
| Other | `claude-sonnet-4-6` (default) |

**Import Flow:**

```
1. User uploads OpenClaw agent JSON via dashboard or API
2. Server validates the JSON structure
3. Fields are mapped according to the mapping table
4. Unsupported fields are logged as warnings (not errors)
5. Agent is created in DRAFT status for user review
6. User reviews mapped config, makes adjustments
7. User deploys the agent
```

#### Export: AgentHub → OpenClaw

**Endpoint:** `GET /api/v1/agents/:id/export/openclaw`

Returns the agent configuration in OpenClaw-compatible JSON format.

```json
{
  "name": "Customer Support Agent",
  "description": "Handles customer inquiries",
  "system_prompt": "You are a helpful customer support agent...",
  "model": "claude-3.5-sonnet",
  "temperature": 0.7,
  "max_tokens": 4096,
  "tools": [
    {
      "name": "search_kb",
      "description": "Search the knowledge base",
      "parameters": { "type": "object", "properties": { "query": { "type": "string" } } }
    }
  ],
  "memory": {
    "enabled": true,
    "context_window": 10
  }
}
```

### 3.5 Runtime Interop (P2 — Future)

In P2, enable AgentHub agents to call OpenClaw agents and vice versa:

```
AgentHub Agent → HTTP/MCP → OpenClaw Local Gateway → OpenClaw Agent
OpenClaw Agent → MCP      → AgentHub MCP Server    → AgentHub Agent
```

This requires:
- AgentHub agents to support external tool calls via HTTP
- OpenClaw to expose agents as MCP tools (already supported)
- Bidirectional agent invocation protocol

---

## 4. Claude Code Integration

### 4.1 Integration Method

Claude Code integrates with AgentHub **exclusively via MCP** (Section 2). No custom plugin or extension is needed — standard MCP configuration is all that's required.

### 4.2 Use Cases

#### Use Case 1: Delegating Tasks to Specialized Agents

```
Developer: "Use my data-extraction agent to pull all pricing
           information from this competitor's website"

Claude Code: [Calls MCP tool: data-extraction]
             → AgentHub creates task
             → Agent scrapes and extracts pricing data
             → Result returned to Claude Code

Developer: "Now use my content-generator agent to create a
           comparison table"

Claude Code: [Calls MCP tool: content-generator with extracted data]
             → Agent generates formatted comparison table
```

#### Use Case 2: Code Review Agent

```
Developer: "Run my code-review agent on the staged changes"

Claude Code: [Runs `git diff --staged`, passes output to MCP tool]
             → AgentHub code-review agent analyzes diff
             → Returns review comments, suggestions, potential issues
```

#### Use Case 3: Multi-Agent Workflow from IDE

```
Developer: "Research the latest React Server Components patterns,
           then generate a migration plan for our app"

Claude Code: [Calls research-agent → gets research results]
             [Calls planning-agent with research + codebase context]
             → Returns structured migration plan
```

### 4.3 Setup Guide

#### Step 1: Get API Key

1. Log in to [agenthub.ai](https://agenthub.ai)
2. Navigate to **Settings → API Keys**
3. Click **"Generate New Key"**
4. Name it (e.g., "Claude Code") and copy the key

#### Step 2: Configure Claude Code

Add to `~/.claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server@latest"],
      "env": {
        "AGENTHUB_API_KEY": "your-api-key-here",
        "AGENTHUB_WORKSPACE": "your-workspace-slug"
      }
    }
  }
}
```

#### Step 3: Verify Connection

In Claude Code, type:

```
"List my AgentHub agents"
```

Claude Code will call the `list-agents` MCP tool and display your deployed agents.

#### Step 4: Use Agents

Simply reference your agents by name in natural language:

```
"Use my [agent-name] agent to [task description]"
```

---

## 5. GPT Actions / ChatGPT Integration

### 5.1 Architecture Overview

AgentHub auto-generates an **OpenAPI specification** per workspace, enabling deployed agents to work as **ChatGPT Custom Actions** in any GPT.

```
┌──────────────────────┐     ┌──────────────────────┐     ┌────────────┐
│  ChatGPT / Custom GPT│     │  AgentHub API         │     │ Agent      │
│                      │     │                      │     │ Workers    │
│  User message        │     │  OAuth validation    │     │            │
│  → GPT Action call   │────►│  → Route to agent    │────►│ Execute    │
│  ← Response shown    │◄────│  ← Return result     │◄────│ task       │
│                      │     │                      │     │            │
└──────────────────────┘     └──────────────────────┘     └────────────┘
```

### 5.2 OpenAPI Spec Auto-Generation

**Endpoint:** `GET /api/v1/openapi/{workspace_slug}`

Returns a dynamically generated OpenAPI 3.1 specification:

```yaml
openapi: "3.1.0"
info:
  title: "AgentHub - My Workspace"
  description: "AI agents deployed on AgentHub"
  version: "1.0.0"
servers:
  - url: "https://api.agenthub.ai/v1"
paths:
  /gpt-actions/{workspace_slug}/agents/{agent_id}/execute:
    post:
      operationId: "execute_customer_support"
      summary: "Customer Support Agent"
      description: "Handles customer inquiries with context-aware responses"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - input
              properties:
                input:
                  type: string
                  description: "The task or question for the agent"
                priority:
                  type: string
                  enum: ["low", "normal", "high"]
                  default: "normal"
      responses:
        "200":
          description: "Task completed successfully"
          content:
            application/json:
              schema:
                type: object
                properties:
                  result:
                    type: string
                  taskId:
                    type: string
                  tokensUsed:
                    type: integer
        "202":
          description: "Task accepted, still processing"
          content:
            application/json:
              schema:
                type: object
                properties:
                  taskId:
                    type: string
                  status:
                    type: string
                  pollUrl:
                    type: string
        "401":
          description: "Unauthorized"
        "429":
          description: "Rate limited"
```

### 5.3 OAuth 2.0 Flow

| Parameter | Value |
|---|---|
| Authorization URL | `https://agenthub.ai/api/v1/oauth/authorize` |
| Token URL | `https://agenthub.ai/api/v1/oauth/token` |
| Grant Type | Authorization Code |
| Scopes | `agents:read`, `agents:execute`, `tasks:read` |
| Redirect URI | Set by ChatGPT during GPT Action setup |

**OAuth Flow:**

```
1. User creates a Custom GPT in ChatGPT
2. User adds AgentHub as an Action
3. User pastes the OpenAPI spec URL
4. ChatGPT auto-discovers endpoints
5. User configures OAuth with AgentHub credentials
6. First invocation: user authenticates with AgentHub
7. ChatGPT stores tokens for subsequent calls
```

### 5.4 Timeout Handling

GPT Actions have a **45-second timeout**. For longer-running agents:

1. **Fast tasks (< 45s):** Return result directly with HTTP 200
2. **Slow tasks (> 45s):** Return HTTP 202 with `taskId` and `pollUrl`
3. **ChatGPT will retry** with the poll URL to get the final result

```typescript
// GPT Action handler with timeout handling
async function handleGptAction(req: NextRequest) {
  const task = await submitTask(req.body);

  // Wait up to 40 seconds (leaving 5s buffer for GPT Action timeout)
  const result = await waitForCompletion(task.id, 40000);

  if (result) {
    return Response.json({
      result: result.output,
      taskId: task.id,
      tokensUsed: result.tokensUsed,
    });
  }

  // Task still running — return 202 with poll URL
  return Response.json({
    taskId: task.id,
    status: 'processing',
    pollUrl: `/api/v1/gpt-actions/tasks/${task.id}/result`,
    message: 'Task is still processing. Please check back shortly.',
  }, { status: 202 });
}
```

### 5.5 Registration Steps

1. Go to [chat.openai.com](https://chat.openai.com) → **"Create a GPT"**
2. In the GPT Editor, click **"Create new action"**
3. Set Authentication to **"OAuth"** and enter AgentHub OAuth URLs
4. Paste `https://api.agenthub.ai/v1/openapi/{your-workspace}` as the schema URL
5. Click **"Import from URL"** — ChatGPT discovers all your deployed agents
6. Save the GPT
7. First use: authenticate with your AgentHub account
8. All deployed agents are now available as GPT Actions

---

## 6. Website Widget SDK

### 6.1 Overview

The Website Widget allows businesses to embed an AI-powered chat interface on their website, connected to a specific AgentHub agent. It provides a branded, customizable chat experience without requiring customers to leave the website.

### 6.2 Embed Methods

#### Method 1: Script Tag (Simplest)

```html
<!-- Add before </body> -->
<script
  src="https://widget.agenthub.ai/v1/widget.js"
  data-agent-id="agent_xxxxxxxxxxxx"
  data-token="wt_xxxxxxxxxxxx"
  data-theme="light"
  data-position="bottom-right"
  data-greeting="Hi! How can I help you today?"
  data-brand-color="#6366f1"
  data-brand-name="Acme Support"
  async
></script>
```

**Attributes:**

| Attribute | Required | Default | Description |
|---|---|---|---|
| `data-agent-id` | Yes | — | Agent UUID from dashboard |
| `data-token` | Yes | — | Embed token (generated in dashboard) |
| `data-theme` | No | `light` | `light`, `dark`, or `auto` |
| `data-position` | No | `bottom-right` | `bottom-right` or `bottom-left` |
| `data-greeting` | No | — | Initial greeting message |
| `data-brand-color` | No | `#6366f1` | Primary brand color (hex) |
| `data-brand-name` | No | — | Brand name shown in header |
| `data-badge` | No | `true` | Show "Powered by AgentHub" badge (`true`/`false`, Pro+ can set `false`) |
| `data-auto-open` | No | `false` | Auto-open chat on page load |

#### Method 2: React Component

```bash
npm install @agenthub/react-widget
```

```tsx
import { AgentHubWidget } from '@agenthub/react-widget';

export default function App() {
  return (
    <div>
      <h1>My Website</h1>

      <AgentHubWidget
        agentId="agent_xxxxxxxxxxxx"
        token="wt_xxxxxxxxxxxx"
        theme="dark"
        position="bottom-right"
        greeting="Welcome! Ask me anything."
        brandColor="#6366f1"
        brandName="Acme Support"
        showBadge={false}  // Pro+ only
        onMessage={(message) => {
          // Track user messages in analytics
          analytics.track('widget_message', { message });
        }}
        onResponse={(response) => {
          // Track agent responses
          analytics.track('widget_response', { response });
        }}
        onSessionStart={(sessionId) => {
          console.log('Chat started:', sessionId);
        }}
        onSessionEnd={(sessionId, summary) => {
          console.log('Chat ended:', sessionId, summary);
        }}
      />
    </div>
  );
}
```

**Props:**

| Prop | Type | Required | Description |
|---|---|---|---|
| `agentId` | `string` | Yes | Agent UUID |
| `token` | `string` | Yes | Embed token |
| `theme` | `'light' \| 'dark' \| 'auto'` | No | Color theme |
| `position` | `'bottom-right' \| 'bottom-left'` | No | Widget position |
| `greeting` | `string` | No | Initial greeting |
| `brandColor` | `string` | No | Primary color (hex) |
| `brandName` | `string` | No | Brand name in header |
| `showBadge` | `boolean` | No | Show "Powered by" badge |
| `autoOpen` | `boolean` | No | Auto-open on mount |
| `onMessage` | `(msg: string) => void` | No | User message callback |
| `onResponse` | `(res: string) => void` | No | Agent response callback |
| `onSessionStart` | `(id: string) => void` | No | Session start callback |
| `onSessionEnd` | `(id: string, summary: string) => void` | No | Session end callback |

#### Method 3: iFrame (Fallback)

For environments that restrict script injection:

```html
<iframe
  src="https://widget.agenthub.ai/embed/agent_xxxx?token=wt_xxxx&theme=light"
  width="400"
  height="600"
  style="border: none; position: fixed; bottom: 20px; right: 20px; z-index: 9999;"
  allow="clipboard-write"
></iframe>
```

### 6.3 Communication Protocol

```
Widget (Browser)                    WebSocket Server (Railway)
    │                                        │
    │  wss://ws.agenthub.ai/widget           │
    │  ?token=wt_xxxx&agent=agent_xxxx       │
    │───────────────────────────────────────►│
    │                                        │
    │                                        │  1. Validate embed token
    │                                        │  2. Check domain allowlist
    │                                        │  3. Create session
    │                                        │
    │  { type: "connected",                  │
    │    sessionId: "sess_xxxx" }            │
    │◄───────────────────────────────────────│
    │                                        │
    │  { type: "greeting",                   │
    │    text: "Hi! How can I help?" }       │
    │◄───────────────────────────────────────│
    │                                        │
    │  { type: "user_message",               │
    │    text: "I need help with billing" }  │
    │───────────────────────────────────────►│
    │                                        │  Submit task to agent
    │  { type: "agent_thinking" }            │
    │◄───────────────────────────────────────│
    │                                        │
    │  { type: "agent_response",             │  Stream response chunks
    │    text: "I'd be happy to...",         │
    │    streaming: true }                   │
    │◄───────────────────────────────────────│
    │                                        │
    │  { type: "agent_response",             │  Final chunk
    │    text: "...help with billing.",      │
    │    streaming: false }                  │
    │◄───────────────────────────────────────│
    │                                        │
    │  ... (conversation continues) ...      │
    │                                        │
    │  { type: "session_end",                │  30 min idle timeout
    │    summary: "Discussed billing..." }   │
    │◄───────────────────────────────────────│
```

#### Message Types

| Type | Direction | Description |
|---|---|---|
| `connected` | Server → Client | Connection established, session ID assigned |
| `greeting` | Server → Client | Initial greeting message |
| `user_message` | Client → Server | User sends a message |
| `agent_thinking` | Server → Client | Agent is processing (show typing indicator) |
| `agent_response` | Server → Client | Agent response (may be streamed) |
| `error` | Server → Client | Error occurred |
| `session_end` | Server → Client | Session timed out or ended |
| `ping` / `pong` | Bidirectional | Connection keepalive (every 30s) |

### 6.4 Security

| Concern | Implementation |
|---|---|
| **Domain Allowlisting** | Embed tokens are scoped to specific domains. Configured in dashboard: `*.example.com` |
| **Token Scoping** | Embed tokens (`wt_xxxx`) can only access the specific agent they're issued for — no workspace-wide access |
| **XSS Prevention** | All agent responses are sanitized before rendering. CSP headers prevent script injection |
| **Rate Limiting** | Per-session rate limiting (10-30 messages/min based on plan) |
| **Data Privacy** | Widget sessions are not stored permanently by default. Configurable retention (7/30/90 days) |
| **Content Security** | Agents cannot return executable JavaScript or HTML that could attack the host page |

### 6.5 Analytics

Widget analytics are available in the AgentHub dashboard:

| Metric | Description |
|---|---|
| **Sessions** | Total chat sessions initiated |
| **Messages** | Total user messages and agent responses |
| **Resolution Rate** | % of sessions where user's issue was resolved (based on sentiment/explicit feedback) |
| **Avg. Session Duration** | Average time from first message to session end |
| **Response Latency** | Time between user message and first agent response chunk |
| **Drop-off Rate** | % of sessions where user left without agent response |
| **Popular Topics** | Auto-categorized topics from user messages |

---

## 7. Zapier/Make Webhook Specifications

### 7.1 Webhook Event Catalog

AgentHub fires webhooks for the following events:

| Event | Fires When | Payload Includes |
|---|---|---|
| `task.completed` | Agent task finishes successfully | Task ID, agent ID, input, output, duration, tokens |
| `task.failed` | Agent task fails after all retries | Task ID, agent ID, input, error code, error message |
| `agent.deployed` | Agent transitions to deployed status | Agent ID, name, deploy timestamp |
| `agent.paused` | Agent is paused | Agent ID, name, pause timestamp |
| `agent.error` | Agent enters error state | Agent ID, name, error message |
| `usage.threshold.80` | Workspace hits 80% of plan limit | Workspace ID, current usage, limit |
| `usage.threshold.90` | Workspace hits 90% of plan limit | Workspace ID, current usage, limit |
| `usage.threshold.100` | Workspace hits 100% of plan limit | Workspace ID, current usage, limit |

### 7.2 Webhook Payload Schema

#### Common Envelope

All webhook payloads follow this envelope format:

```json
{
  "id": "evt_01HZ3X4Y5Z6A7B8C9D0E",
  "type": "task.completed",
  "timestamp": "2026-03-27T10:30:00.000Z",
  "workspace_id": "ws_xxxxxxxxxxxx",
  "api_version": "2026-03-01",
  "data": {
    // Event-specific payload
  }
}
```

#### `task.completed` Payload

```json
{
  "id": "evt_01HZ3X4Y5Z6A7B8C9D0E",
  "type": "task.completed",
  "timestamp": "2026-03-27T10:30:00.000Z",
  "workspace_id": "ws_xxxxxxxxxxxx",
  "api_version": "2026-03-01",
  "data": {
    "task_id": "task_xxxxxxxxxxxx",
    "agent_id": "agent_xxxxxxxxxxxx",
    "agent_name": "Customer Support",
    "status": "completed",
    "input": "Help me reset my password",
    "output": "I've sent a password reset link to your email...",
    "metrics": {
      "duration_ms": 3456,
      "tokens_used": 1250,
      "model_calls": 2,
      "tool_calls": 1
    }
  }
}
```

#### `task.failed` Payload

```json
{
  "id": "evt_01HZ3X4Y5Z6A7B8C9D0F",
  "type": "task.failed",
  "timestamp": "2026-03-27T10:31:00.000Z",
  "workspace_id": "ws_xxxxxxxxxxxx",
  "api_version": "2026-03-01",
  "data": {
    "task_id": "task_xxxxxxxxxxxx",
    "agent_id": "agent_xxxxxxxxxxxx",
    "agent_name": "Data Extraction",
    "status": "failed",
    "input": "Extract pricing from example.com",
    "error": {
      "code": "AGENT_TIMEOUT",
      "message": "Task exceeded maximum timeout of 300 seconds"
    },
    "attempts": 3
  }
}
```

#### `usage.threshold` Payload

```json
{
  "id": "evt_01HZ3X4Y5Z6A7B8C9D0G",
  "type": "usage.threshold.80",
  "timestamp": "2026-03-27T10:32:00.000Z",
  "workspace_id": "ws_xxxxxxxxxxxx",
  "api_version": "2026-03-01",
  "data": {
    "threshold": 80,
    "resource": "tasks",
    "current_usage": 800,
    "limit": 1000,
    "period": "2026-03-01/2026-04-01",
    "plan": "starter"
  }
}
```

### 7.3 Webhook Verification

#### Signing

Every webhook delivery includes two headers:

| Header | Description |
|---|---|
| `X-AgentHub-Signature` | HMAC-SHA256 hex digest of the raw payload body |
| `X-AgentHub-Timestamp` | Unix timestamp of when the webhook was sent |

#### Verification (Customer-Side)

```typescript
// Node.js verification example
import crypto from 'crypto';

function verifyAgentHubWebhook(
  payload: string,      // Raw request body (string)
  signature: string,    // X-AgentHub-Signature header
  timestamp: string,    // X-AgentHub-Timestamp header
  secret: string        // Your webhook signing secret
): boolean {
  // 1. Check timestamp freshness (prevent replay attacks)
  const now = Math.floor(Date.now() / 1000);
  const webhookTime = parseInt(timestamp, 10);
  if (Math.abs(now - webhookTime) > 300) {  // 5 minute window
    return false;
  }

  // 2. Compute expected signature
  const signedPayload = `${timestamp}.${payload}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');

  // 3. Constant-time comparison
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  );
}

// Express middleware example
app.post('/webhooks/agenthub', (req, res) => {
  const isValid = verifyAgentHubWebhook(
    JSON.stringify(req.body),
    req.headers['x-agenthub-signature'] as string,
    req.headers['x-agenthub-timestamp'] as string,
    process.env.AGENTHUB_WEBHOOK_SECRET!
  );

  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Process the webhook
  const event = req.body;
  switch (event.type) {
    case 'task.completed':
      handleTaskCompleted(event.data);
      break;
    case 'task.failed':
      handleTaskFailed(event.data);
      break;
    // ...
  }

  res.status(200).json({ received: true });
});
```

```python
# Python verification example
import hmac
import hashlib
import time

def verify_agenthub_webhook(
    payload: str,
    signature: str,
    timestamp: str,
    secret: str
) -> bool:
    # Check timestamp freshness
    now = int(time.time())
    webhook_time = int(timestamp)
    if abs(now - webhook_time) > 300:
        return False

    # Compute expected signature
    signed_payload = f"{timestamp}.{payload}"
    expected = hmac.new(
        secret.encode(),
        signed_payload.encode(),
        hashlib.sha256
    ).hexdigest()

    return hmac.compare_digest(signature, expected)
```

### 7.4 Retry Policy

| Attempt | Delay After Failure | Timeout Per Request |
|---|---|---|
| 1st | Immediate | 10 seconds |
| 2nd | 1 minute | 10 seconds |
| 3rd | 5 minutes | 10 seconds |
| 4th | 30 minutes | 10 seconds |

**Failure Handling:**
- 2xx response = success, no retry
- 4xx response (except 429) = permanent failure, no retry
- 429 response = retry with backoff
- 5xx response = retry according to schedule
- Timeout = retry according to schedule
- 7 consecutive failures across different events = webhook auto-disabled + email notification

**Dashboard Features:**
- View delivery history per webhook (last 100 deliveries)
- See request payload, response status, response body
- Manual retry button for failed deliveries
- Re-enable disabled webhooks from dashboard

### 7.5 Zapier App (P1 — Future)

When building the Zapier integration:

**Triggers (Events that start Zaps):**
- New Completed Task
- New Failed Task
- Agent Status Changed
- Usage Threshold Reached

**Actions (Things Zaps can do):**
- Submit Task to Agent
- Get Task Result
- List Agents
- Deploy/Pause Agent

**Authentication:** API Key (entered once during Zap setup)

### 7.6 Make (Integromat) App (P1 — Future)

**Triggers:**
- Watch Tasks (polling or webhook)
- Watch Agent Status Changes

**Actions:**
- Create and Submit Task
- Get Task Details
- List Agents

**Searches:**
- Find Agent by Name
- Find Task by ID

---

## 8. REST API Overview

### 8.1 Base Configuration

| Property | Value |
|---|---|
| Base URL | `https://api.agenthub.ai/v1` |
| Content Type | `application/json` |
| Auth | `Authorization: Bearer {api_key}` or Clerk session cookie |
| API Version | Included in response headers: `X-AgentHub-Version: 2026-03-01` |

### 8.2 Pagination

All list endpoints use **cursor-based pagination**:

```
GET /api/v1/agents?cursor=eyJpZCI6Imxhc3RfaWQifQ&limit=25
```

**Response includes pagination metadata:**

```json
{
  "data": [...],
  "pagination": {
    "hasMore": true,
    "nextCursor": "eyJpZCI6Im5leHRfaWQifQ",
    "total": 47
  }
}
```

### 8.3 Filtering & Sorting

```
GET /api/v1/tasks?agent_id=agent_xxxx&status=completed&sort=created_at&order=desc
```

| Parameter | Description | Example |
|---|---|---|
| `sort` | Field to sort by | `created_at`, `name`, `status` |
| `order` | Sort direction | `asc`, `desc` |
| `status` | Filter by status | `deployed`, `paused`, `completed` |
| `agent_id` | Filter tasks by agent | `agent_xxxx` |
| `from` | Start date (ISO 8601) | `2026-03-01T00:00:00Z` |
| `to` | End date (ISO 8601) | `2026-03-31T23:59:59Z` |

### 8.4 SDK Plans

| Language | Package Name | Priority | Timeline |
|---|---|---|---|
| TypeScript/JS | `@agenthub/sdk` | P0 (launch) | Day 1 |
| Python | `agenthub` | P1 | Month 2 |
| Go | `go-agenthub` | P2 | Community |
| Ruby | `agenthub-ruby` | P2 | Community |

**TypeScript SDK Example:**

```typescript
import { AgentHub } from '@agenthub/sdk';

const hub = new AgentHub({
  apiKey: 'ak_live_xxxxxxxxxxxxxxxxxxxx',
});

// List agents
const agents = await hub.agents.list();

// Submit a task
const task = await hub.tasks.create('agent_xxxx', {
  input: 'Summarize the Q1 sales report',
  priority: 'high',
});

// Wait for result
const result = await hub.tasks.waitForCompletion(task.id, {
  timeoutMs: 60000,
  pollIntervalMs: 2000,
});

console.log(result.output);
```

### 8.5 Rate Limiting Headers

Every API response includes rate limit information:

| Header | Description | Example |
|---|---|---|
| `X-RateLimit-Limit` | Max requests per window | `300` |
| `X-RateLimit-Remaining` | Requests remaining | `287` |
| `X-RateLimit-Reset` | Window reset time (Unix) | `1711530000` |

**429 Response:**

```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "Rate limit exceeded. Please retry after 23 seconds.",
    "details": {
      "limit": 300,
      "remaining": 0,
      "resetAt": "2026-03-27T10:35:00Z",
      "retryAfter": 23
    },
    "requestId": "req_xxxxxxxxxxxx"
  }
}
```

### 8.6 API Versioning

- Current version: `2026-03-01`
- Version is set via URL prefix: `/api/v1/`
- Breaking changes increment the version
- **Deprecation policy:** 6-month notice before removing old versions
- Non-breaking additions (new fields, new endpoints) do not require version bump

---

## Appendix A: Integration Comparison Matrix

| Feature | MCP | REST API | GPT Actions | Widget | Webhooks |
|---|---|---|---|---|---|
| **Use Case** | IDE integration | Custom apps | ChatGPT | Website chat | Event notifications |
| **Direction** | Inbound | Inbound | Inbound | Inbound | Outbound |
| **Protocol** | MCP (JSON-RPC) | HTTPS | HTTPS | WebSocket | HTTPS |
| **Auth** | API Key | API Key | OAuth 2.0 | Embed Token | HMAC Signature |
| **Real-time** | Yes (SSE) | Polling | No | Yes (WS) | Push |
| **Free Tier** | Yes | Yes | Yes | Yes | Yes |
| **Setup Time** | ~2 min | ~5 min | ~10 min | ~2 min | ~5 min |
| **Code Required** | Config only | Yes | Config only | HTML snippet | Yes (handler) |

---

## Appendix B: Document History

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-03-27 | Engineering Team | Initial integration specifications |

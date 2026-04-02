<p align="center">
  <h1 align="center">AgentHub</h1>
  <p align="center">
    The open-source platform for deploying autonomous AI agents that take real actions.
  </p>
</p>

<p align="center">
  <a href="docs/PRODUCT_GUIDE.md"><strong>Product Guide</strong></a> ·
  <a href="#getting-started"><strong>Getting Started</strong></a> ·
  <a href="#features"><strong>Features</strong></a> ·
  <a href="#architecture"><strong>Architecture</strong></a> ·
  <a href="#api-overview"><strong>API</strong></a> ·
  <a href="#mcp-integration"><strong>MCP</strong></a> ·
  <a href="#support"><strong>Support</strong></a> ·
  <a href="#contributing"><strong>Contributing</strong></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D20-green.svg" alt="Node.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-blue.svg" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Next.js-15-black.svg" alt="Next.js" />
</p>

---

AgentHub is a managed platform for deploying autonomous AI agents that go beyond simple chat — they read files, execute code, search the web, and write outputs. Think of it as **the Vercel for AI agents**: deploy in under 5 minutes with no infrastructure to manage.

![Marketplace Bundle Detail](docs/screenshots/05-marketplace-bundle.png)

*Bundle detail page with agent roster, reviews, and cost comparison vs. manual hiring.*

## Features

- **Autonomous Execution** — Agents use up to 7 tools (file read/write, shell commands, content search, web fetch/search) with up to 25 reasoning steps per task
- **Instant Deployment** — Go from idea to deployed agent in under 5 minutes. No DevOps required
- **REST API** — Full CRUD API for agents, tasks, webhooks, and API key management
- **MCP Integration** — Expose agents as MCP tools for Cursor, Windsurf, and 20+ compatible clients
- **Website Widget** — Embed agents on any website with a single script tag
- **Multi-Model Support** — Use Anthropic Claude (Sonnet, Haiku, Opus) or OpenAI GPT (4o, 4o-mini, 4.1) models
- **Built-in Controls** — Per-agent budgets, usage dashboards, sandboxed execution, and rate limiting
- **Real-time Monitoring** — Track every task with detailed metrics, tool call history, cost breakdown, and performance data
- **Team Workspaces** — Multi-tenant workspaces with role-based access and usage tracking
- **Scheduling** — Cron-based scheduled agent execution with run history

## Product Guide

For a comprehensive visual tour of every feature with screenshots, detailed API reference, and technical deep-dive, see the **[AgentHub Product Guide](docs/PRODUCT_GUIDE.md)**. It includes:

- Visual walkthrough of all 14 platform screens with screenshots
- The 8 autonomous agent tools and 25-step reasoning engine
- Complete REST API reference (26+ endpoints)
- MCP integration setup for Claude Code and Cursor
- Agent marketplace, creator economy, A/B testing, knowledge base, and more
- Pricing plans, supported models, and security details

## Architecture

AgentHub is a **TypeScript monorepo** powered by Turborepo:

```
apps/
  web/           → Next.js 15 dashboard & REST API
  worker/        → BullMQ worker for agent task execution
  mcp-server/    → MCP protocol server (CLI tool)

packages/
  db/            → Drizzle ORM schema & migrations (MSSQL)
  config/        → Plans, model configs, pricing
  validators/    → Zod validation schemas
  types/         → Shared TypeScript type definitions
```

### How Agent Execution Works

```
Task submitted (API / Dashboard / MCP)
  → Queued in BullMQ (Redis)
  → Worker picks up job
  → Engine calls LLM with enabled tools
  → Tool-use loop (up to 25 iterations):
      LLM decides → executes tool → processes result → repeats
  → Final output stored in DB
  → Webhooks fired, usage tracked
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, Tailwind CSS, Radix UI |
| API | Next.js API Routes |
| Database | Microsoft Fabric SQL / MSSQL |
| ORM | Drizzle ORM |
| Task Queue | BullMQ + Redis |
| Auth | Clerk |
| Billing | Stripe |
| LLM | Anthropic SDK, OpenAI SDK |
| MCP | @modelcontextprotocol/sdk |
| Monorepo | Turborepo + pnpm |

## Getting Started

### Prerequisites

- **Node.js** >= 20.0.0
- **pnpm** >= 9.15
- **Docker** (for local MSSQL database)
- API keys for **Anthropic** and/or **OpenAI**

### 1. Clone and Install

```bash
git clone https://github.com/your-org/agenthub.git
cd agenthub
pnpm install
```

### 2. Set Up Environment

```bash
cp .env.example .env
```

Edit `.env` with your credentials. At minimum you need:

| Variable | Description |
|----------|-------------|
| `FABRIC_SQL_SERVER` | Database host (`localhost` for Docker) |
| `FABRIC_SQL_PASSWORD` | Database password |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude models |
| `CLERK_SECRET_KEY` | Clerk authentication secret |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `REDIS_URL` | Redis connection URL |

See [.env.example](.env.example) for the full list of environment variables.

### 3. Start the Database

```bash
docker compose up -d
```

This starts MSSQL Server and Redis locally.

### 4. Run Migrations and Seed

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

### 5. Start Development

```bash
pnpm dev
```

This starts all services concurrently:
- **Web**: http://localhost:3000
- **Worker**: http://localhost:8080

## Project Structure

```
agenthub/
├── apps/
│   ├── web/                          # Next.js dashboard & API
│   │   ├── app/
│   │   │   ├── (dashboard)/          # Protected dashboard pages
│   │   │   │   ├── agents/           # Agent management
│   │   │   │   ├── tasks/            # Task history & details
│   │   │   │   ├── settings/         # Workspace settings
│   │   │   │   └── playground/       # Agent testing
│   │   │   ├── (marketing)/          # Public pages
│   │   │   └── api/v1/              # REST API endpoints
│   │   ├── components/               # React components
│   │   └── lib/                      # Utilities & helpers
│   ├── worker/                       # Task execution worker
│   │   └── src/
│   │       ├── engine/               # Agent execution engine
│   │       │   ├── agent-engine.ts   # Core LLM tool-use loop
│   │       │   ├── tool-registry.ts  # Tool definitions
│   │       │   ├── tools/            # Tool implementations
│   │       │   ├── cost.ts           # Token cost calculator
│   │       │   └── budget.ts         # Budget enforcement
│   │       └── handlers/             # BullMQ job handlers
│   └── mcp-server/                   # MCP protocol server
│       └── src/                      # Exposes agents as MCP tools
├── packages/
│   ├── db/                           # Database schema & migrations
│   │   └── src/schema/               # Drizzle table definitions
│   ├── config/                       # App configuration
│   ├── validators/                   # Zod schemas
│   └── types/                        # Shared TypeScript types
├── docker-compose.yml
├── turbo.json
└── .env.example
```

## API Overview

AgentHub exposes a full REST API at `/api/v1/`:

| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/agents` | GET, POST | List and create agents |
| `/agents/:id` | GET, PATCH, DELETE | Manage individual agents |
| `/agents/:id/deploy` | POST | Deploy an agent |
| `/agents/:id/pause` | POST | Pause a deployed agent |
| `/agents/:id/resume` | POST | Resume a paused agent |
| `/agents/:id/tasks` | GET, POST | List tasks / submit new task |
| `/agents/:id/metrics` | GET | Get agent performance metrics |
| `/tasks` | GET | List all tasks |
| `/tasks/:id` | GET | Get task details & output |
| `/tasks/:id/cancel` | POST | Cancel a running task |
| `/webhooks` | GET, POST | Manage webhook endpoints |
| `/api-keys` | GET, POST | Manage API keys |
| `/billing/checkout` | POST | Create Stripe checkout session |
| `/billing/portal` | GET | Access billing portal |
| `/health` | GET | Health check |

All API endpoints require authentication via API key (`Authorization: Bearer ak_...`) or Clerk session.

## MCP Integration

AgentHub includes an MCP server that exposes your deployed agents as tools in any MCP-compatible client.

### Setup

Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server"],
      "env": {
        "AGENTHUB_API_KEY": "ak_your_key_here"
      }
    }
  }
}
```

Your deployed agents will automatically appear as available tools. The MCP server supports both **stdio** (local) and **SSE** (HTTP) transports.

## Support

If you find AgentHub useful, please consider giving this repo a star — it helps others discover the project and motivates continued development.

Have questions, ideas, or want to collaborate? Feel free to reach out:

- **LinkedIn**: [Yetesfa Alemayehu](https://www.linkedin.com/in/yetesfa-alemayehu)
- **Issues**: [Open an issue](../../issues) for bugs or feature requests
- **Discussions**: [Start a discussion](../../discussions) for questions or ideas

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:

- Setting up your development environment
- Code style and linting
- Submitting pull requests

## License

AgentHub is open-source software licensed under the [MIT License](LICENSE).

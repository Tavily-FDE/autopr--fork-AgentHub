<p align="center">
  <h1 align="center">AgentHub Product Guide</h1>
  <p align="center">
    The complete guide to deploying autonomous AI agent teams in minutes, not months.
  </p>
</p>

<p align="center">
  <a href="#what-is-agenthub"><strong>Overview</strong></a> ·
  <a href="#getting-started"><strong>Getting Started</strong></a> ·
  <a href="#platform-tour"><strong>Platform Tour</strong></a> ·
  <a href="#autonomous-agent-tools"><strong>Tools</strong></a> ·
  <a href="#technical-architecture"><strong>Architecture</strong></a> ·
  <a href="#rest-api-reference"><strong>API</strong></a> ·
  <a href="#mcp-integration"><strong>MCP</strong></a> ·
  <a href="#pricing-plans"><strong>Pricing</strong></a>
</p>

---

## Table of Contents

1. [What is AgentHub?](#what-is-agenthub)
2. [Getting Started](#getting-started)
3. [Platform Tour](#platform-tour)
   - [3.1 Dashboard & Monitoring](#31-dashboard--real-time-monitoring)
   - [3.2 Agent Management](#32-agent-management)
   - [3.3 Agent Marketplace](#33-agent-marketplace)
   - [3.4 Creator Economy](#34-creator-economy)
   - [3.5 Company Deployments](#35-company-deployments)
   - [3.6 Agent Leaderboard](#36-agent-leaderboard)
   - [3.7 Analytics & ROI](#37-analytics--roi)
   - [3.8 Interactive Playground](#38-interactive-playground)
   - [3.9 A/B Testing](#39-ab-testing)
   - [3.10 Knowledge Base](#310-knowledge-base)
   - [3.11 Activity & Audit Trail](#311-activity--audit-trail)
   - [3.12 Integrations Hub](#312-integrations-hub)
   - [3.13 Team Management](#313-team-management)
   - [3.14 Onboarding](#314-onboarding-experience)
4. [Autonomous Agent Tools](#autonomous-agent-tools)
5. [Technical Architecture](#technical-architecture)
6. [REST API Reference](#rest-api-reference)
7. [MCP Integration](#mcp-integration)
8. [Scheduling & Webhooks](#scheduling--webhooks)
9. [Budget & Cost Controls](#budget--cost-controls)
10. [Supported Models](#supported-models)
11. [Pricing Plans](#pricing-plans)
12. [Security & Compliance](#security--compliance)
13. [FAQ](#faq)

---

## What is AgentHub?

AgentHub is a managed platform for deploying autonomous AI agents that go beyond simple chat — they read files, execute code, search the web, and write outputs. Think of it as **the Vercel for AI agents**: deploy in under 5 minutes with no infrastructure to manage.

**What makes AgentHub different from every other AI agent platform:**

- **Other platforms**: Agents receive a question → generate a text response → done (glorified chatbots)
- **AgentHub**: Agents receive a task → read files → run code → search the web → write outputs → deliver real results (autonomous workers)

Think of it this way:
- **Wix/Squarespace** made it easy to build websites without being a developer
- **Shopify** made it easy to open an online store without building e-commerce infrastructure
- **AgentHub** makes it easy to deploy autonomous AI agent teams without building AI infrastructure

### How It Works

When you send a task to an agent, the **Claude Code Engine** powers a multi-step autonomous loop:

```
Task submitted (Dashboard / API / MCP / Widget)
  → Queued in BullMQ (Redis)
  → Worker picks up the job
  → Engine calls LLM with system prompt + enabled tools
  → Tool-use loop (up to 25 iterations):
      1. LLM reasons about the task and picks a tool
      2. Engine executes the tool in a sandbox
      3. Tool result is sent back to the LLM
      4. LLM reasons again — picks another tool or gives final answer
      (Steps 1-4 repeat until the task is complete)
  → Final output + full tool call history stored in database
  → Webhooks fired, usage tracked
  → Result returned to you
```

The key difference: **steps 1-4 are the autonomous loop**. Your agent doesn't just think once — it reasons, acts, observes, and repeats until the job is done.

---

## Getting Started

Deploy your first AI agent in under 5 minutes:

![Onboarding](screenshots/16-onboarding.png)

*The onboarding experience — from sign-up to your first deployed agent in under 5 minutes.*

**Step 1: Sign Up (30 seconds)**
Create a free account using your Google or GitHub login. No credit card needed.

**Step 2: Choose a Template (30 seconds)**
Pick from ready-made agent templates:
- Customer Support Agent
- Content Writer Agent
- Data Extractor Agent
- Research Assistant Agent
- Email Responder Agent

**Step 3: Customize (2 minutes)**
Give your agent a name, tweak its instructions (system prompt), and choose which AI model to use (Claude by Anthropic, GPT-4 by OpenAI, etc.).

**Step 4: Deploy (1 click)**
Press the "Deploy" button. Your agent is now live and ready to work.

**Step 5: Use It Anywhere**
Your agent is instantly available through:
- **Dashboard** — send tasks and see results visually
- **REST API** — connect it to any software programmatically
- **MCP** — use it directly inside Claude Code, Cursor, and Windsurf
- **Website Widget** — embed a chat bubble on your website with one line of code
- **Zapier/Make** — connect it to 5,000+ other apps

---

## Platform Tour

AgentHub is a complete platform with a professional dashboard. Here's a walkthrough of every major feature.

### 3.1 Dashboard & Real-Time Monitoring

The main dashboard gives you a real-time overview of your entire agent operation at a glance. Four metric cards show agents enabled, tasks in progress, monthly spend, and success rate. Below that, a 14-day activity chart breaks down completed, failed, and timed-out tasks. A live activity feed and recent tasks list keep you informed of everything happening in real time.

![AgentHub Dashboard](screenshots/01-dashboard.png)

*The AgentHub dashboard showing real-time metrics, 14-day run activity charts, live activity feed, and recent task history.*

---

### 3.2 Agent Management

All your agents are listed in a clean, scannable view with status indicators (deployed, paused, draft, error), model info, and task counts. Create new agents from templates or from scratch with one click.

![Agent List](screenshots/02-agents-list.png)

*The agents list view — quickly see which agents are deployed, paused, or in draft.*

Each agent has a detailed view showing its configuration, system prompt, recent tasks, and performance metrics. The detail page includes a configuration panel (model, temperature, max tokens, version), an inline "Test Agent" interface, the Properties sidebar (status, model, deployed date, system prompt), 30-day metrics, and recent task history.

![Agent Detail](screenshots/03-agent-detail.png)

*Agent detail page with configuration, test interface, 30-day performance metrics, and recent tasks.*

**Agent Lifecycle:**
- **Draft** → Build and configure your agent
- **Deployed** → Agent is live and accepting tasks
- **Paused** → Temporarily stopped (resume anytime)
- **Error** → Something went wrong (check logs)

Every configuration change is tracked with automatic **version history**, allowing you to roll back to previous configurations if needed.

---

### 3.3 Agent Marketplace

Browse and deploy pre-built agent bundles organized by industry — SaaS, Marketing, Development, E-commerce, Content, and Sales. Each bundle comes with multiple pre-configured agents, ratings from real users, and a 7-day free trial. With 3,847 companies already deployed and $1.2M saved by users, the marketplace provides instant value.

![Agent Marketplace](screenshots/04-marketplace.png)

*The marketplace showing 6 industry-specific agent bundles with ratings, pricing, and free trial options.*

Each bundle has a detailed page showing the included agents, customer reviews, and a pricing comparison against hiring humans for the same work. For example, the SaaS Startup bundle includes 5 agents (CEO Strategist, Support Bot, Content Writer, Code Reviewer, Data Analyst) for $49/month — compared to $25,000/month for 5 human employees.

![Marketplace Bundle Detail](screenshots/05-marketplace-bundle.png)

*Bundle detail page with agent roster, reviews, and cost comparison vs. manual hiring.*

---

### 3.4 Creator Economy

AgentHub isn't just for consumers — it's a platform for creators too. Anyone can publish agents to the marketplace and earn **70% of every execution**. The Creator Dashboard tracks total earnings, execution counts, pending payouts, and per-listing performance with ratings.

![Creator Dashboard](screenshots/06-creator.png)

*Creator Dashboard showing earnings, executions, pending payouts, and a 70% revenue share.*

The three-step process is simple:
1. **Build & Test** your agent in the playground
2. **Publish** it to the marketplace with your price
3. **Earn** 70% of every execution

This creates a flywheel — more creators means more agents, which attracts more users, which drives more revenue for creators.

---

### 3.5 Company Deployments

The "My Companies" page shows all your active bundle deployments. Each deployment tracks the number of agents, rental type (monthly or goal-based), monthly spend, and tasks completed. Goal-based rentals show a progress bar toward completion, making it easy to see ROI at a glance.

![My Companies](screenshots/07-companies.png)

*Deployed bundle management with spend tracking, task counts, and goal-based progress bars.*

---

### 3.6 Agent Leaderboard

The Agent Leaderboard ranks the top 10 agents across the platform by success rate. A podium display highlights the top 3, and a detailed table shows each agent's creator, category, success rate, average duration, tasks completed, and star rating. Updated hourly, it drives healthy competition and helps users discover the best-performing agents.

![Agent Leaderboard](screenshots/08-leaderboard.png)

*Top 10 agents ranked by success rate — driving discovery and healthy competition across the platform.*

---

### 3.7 Analytics & ROI

The Analytics page answers the most important question: **"Is AgentHub saving me money?"** A large ROI banner shows the percentage return, with detailed breakdowns of tasks automated, hours saved, money saved, and cost per task. Monthly trend charts show growth over time, and the top performing agent is highlighted.

![Analytics & ROI](screenshots/09-analytics.png)

*Analytics dashboard showing ROI — hours saved, money saved, cost per task, and monthly trends.*

This data is powered by Microsoft Fabric's built-in analytics engine, giving users enterprise-grade insights without any additional setup.

---

### 3.8 Interactive Playground

Before deploying an agent to production, test it in the Playground. This interactive chat interface lets you select any agent, see its configuration (model, temperature, max tokens), and send test messages in real time. Iterate on your system prompt until the agent behaves exactly the way you want.

![Playground](screenshots/10-playground.png)

*The Playground — test any agent with live chat, view configuration, and iterate on prompts before deploying.*

---

### 3.9 A/B Testing

Optimize your agents with built-in A/B testing. Compare two prompt variants head-to-head with metrics including success rate, average satisfaction score, task count, and statistical confidence level. The system automatically determines a winner when confidence is high enough, taking the guesswork out of prompt engineering.

![A/B Testing](screenshots/11-ab-test.png)

*A/B test comparing prompt variants — data-driven prompt optimization with statistical confidence.*

---

### 3.10 Knowledge Base

Give your agents domain-specific knowledge by uploading documents (PDF, TXT, MD, CSV, JSON) or crawling URLs. Documents are automatically chunked and indexed for retrieval-augmented generation (RAG). The knowledge base shows each document's size, chunk count, and upload date, making it easy to manage your agent's context.

![Knowledge Base](screenshots/12-knowledge-base.png)

*Knowledge Base with uploaded documents and crawled URLs — automatic chunking for RAG.*

**How It Works:**
1. **Upload** documents or enter URLs to crawl
2. **Auto-chunked & embedded** — documents are split and vectorized automatically
3. **Agent searches before answering** — relevant chunks are retrieved at runtime

---

### 3.11 Activity & Audit Trail

Every action in your workspace is logged in the Activity page — agent deployments, task completions and failures, configuration changes, API key creation, billing events, and team member invitations. Each entry shows the action type, actor, target resource, and timestamp. Logs are retained for up to 90 days (plan-dependent), providing a complete audit trail for compliance and debugging.

![Activity & Audit Trail](screenshots/13-activity.png)

*Complete audit trail with color-coded action types and retention for compliance and debugging.*

---

### 3.12 Integrations Hub

Connect AgentHub to your existing tools from a single page. Active integrations include **Slack** (run agents from Slack commands), **GitHub** (auto code review on PRs), **Zapier** (connect to 5,000+ apps), and **Make/Integromat**. Coming soon: Microsoft Teams and Gmail. The page also shows the MCP server configuration for Claude Code and Cursor — just copy the JSON snippet and paste it into your config.

![Integrations Hub](screenshots/14-integrations.png)

*Integrations page with Slack, GitHub, Zapier, Make, and MCP server configuration.*

---

### 3.13 Team Management

Invite team members by email and assign roles (Owner, Admin, Member, Viewer). The team page shows each member's name, role, and join date. Workspace isolation ensures each team operates independently with its own agents, tasks, and billing.

![Team Management](screenshots/15-team.png)

*Team management with role-based access control — invite members by email and assign roles.*

**Roles:**
| Role | Permissions |
|------|------------|
| **Owner** | Full control, billing, delete workspace |
| **Admin** | Manage agents, tasks, team members, settings |
| **Member** | Create and run agents, view tasks |
| **Viewer** | Read-only access to dashboard and results |

---

### 3.14 Onboarding Experience

New users are greeted with a guided onboarding flow. The welcome screen introduces the platform, and the template picker lets users choose from 5 pre-built agent templates or start from scratch. The goal: **deploy your first agent in under 5 minutes**.

![Onboarding](screenshots/16-onboarding.png)

*The onboarding experience — from sign-up to first agent in under 5 minutes.*

---

## Autonomous Agent Tools

This is what sets AgentHub apart. Pro agents have access to **8 autonomous tools** that let them interact with the real world:

| Tool | What It Does | Example |
|------|-------------|---------|
| **File Read** | Read any file in the workspace with line numbers, offset, and limit | Read source code, config files, data files |
| **File Write** | Create or overwrite files in the workspace | Write reports, generate code, save outputs |
| **File Edit** | Make surgical edits to specific lines in existing files | Fix bugs, update configs, refactor code |
| **Shell Command** | Execute shell commands in a sandboxed environment | Run tests, install packages, process data |
| **Content Search (Grep)** | Search file contents with full regex support | Find patterns, TODOs, error messages |
| **File Search (Glob)** | Find files by glob pattern | Locate TypeScript files, find configs |
| **Web Fetch** | Fetch and extract content from URLs (HTML → Markdown) | Read documentation, fetch API responses |
| **Web Search** | Search the web for current information | Research topics, find latest docs |

### The 25-Step Reasoning Loop

Agents combine these tools autonomously — up to **25 steps per task**. The agent decides which tool to use, executes it, reads the result, and decides what to do next. This is the core competitive advantage — agents don't just think once, they reason iteratively until the job is done.

### Tool Bundles

For quick configuration, agents can be set up with pre-defined tool bundles:

| Bundle | Included Tools | Best For |
|--------|---------------|----------|
| **Code Assistant** | File Read, File Write, File Edit, Shell, Grep, Glob | Software development tasks |
| **Research Agent** | Web Fetch, Web Search | Information gathering and analysis |
| **Full Autonomy** | All 8 tools | Complex tasks requiring full capabilities |

> **Note:** Autonomous tools are available on the Pro plan and above. Free plan agents use the LLM's built-in capabilities only.

---

## Technical Architecture

AgentHub is a **TypeScript monorepo** powered by Turborepo, organized into 3 production apps and 4 shared packages:

```
apps/
  web/           → Next.js 15 dashboard & REST API (port 3000)
  worker/        → BullMQ worker for agent task execution (port 8080)
  mcp-server/    → MCP protocol server (CLI tool for IDE integration)

packages/
  db/            → Drizzle ORM schema & migrations (MSSQL)
  config/        → Plans, model configs, pricing
  validators/    → Zod validation schemas
  types/         → Shared TypeScript type definitions
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, Tailwind CSS, Radix UI |
| API | Next.js API Routes (TypeScript) |
| Database | Microsoft Fabric SQL / MSSQL |
| ORM | Drizzle ORM |
| Task Queue | BullMQ + Redis |
| Auth | Clerk (social + email) |
| Billing | Stripe (checkout + portal + subscriptions) |
| LLM | Anthropic SDK, OpenAI SDK |
| MCP | @modelcontextprotocol/sdk |
| Monorepo | Turborepo + pnpm |
| Testing | Playwright |

### Task Execution Flow

```
Task submitted (API / Dashboard / MCP)
  → Validated with Zod schemas
  → Queued in BullMQ (Redis) with priority
  → Worker picks up the job
  → Budget check (daily/monthly token limits, per-task cost cap)
  → Engine calls LLM with system prompt + enabled tools
  → Tool-use loop (up to 25 iterations):
      LLM decides → executes tool in sandbox → processes result → repeats
  → Final output stored in database
  → Metrics recorded (tokens, duration, cost, tool calls)
  → Webhooks fired to subscribed endpoints
  → Usage record updated for billing
```

### Database Schema (19 Tables)

| Table | Purpose |
|-------|---------|
| `users` | User accounts (synced from Clerk auth) |
| `workspaces` | Multi-tenant workspace isolation |
| `workspace_members` | Team memberships and roles (Owner, Admin, Member, Viewer) |
| `agents` | Agent configurations, status, and current version |
| `agent_versions` | Version history for rollback capability |
| `agent_templates` | Pre-built agent configurations for marketplace |
| `tasks` | Every task execution with full audit trail |
| `task_children` | Parent-child task relationships for multi-agent coordination |
| `api_keys` | Hashed API keys with prefix visibility |
| `webhooks` | Event subscription configurations |
| `webhook_deliveries` | Delivery history with retry tracking |
| `subscriptions` | Stripe billing subscription data |
| `usage_records` | Monthly token and task usage for metered billing |
| `agent_schedules` | Cron-based scheduled executions |
| `schedule_runs` | Execution history per schedule |
| `agent_memories` | Persistent agent knowledge with relevance indexing |
| `agent_swarms` | Multi-agent coordination (coordinator + workers) |
| `mcp_sessions` | MCP protocol session tracking |

---

## REST API Reference

AgentHub exposes a full REST API at `/api/v1/`. All endpoints require authentication via API key (`Authorization: Bearer ak_...`) or Clerk session.

### Agent Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/agents` | GET | List all agents in workspace |
| `/agents` | POST | Create a new agent |
| `/agents/:id` | GET | Get agent details |
| `/agents/:id` | PATCH | Update agent configuration |
| `/agents/:id` | DELETE | Delete an agent |
| `/agents/:id/deploy` | POST | Deploy an agent (draft → deployed) |
| `/agents/:id/pause` | POST | Pause a deployed agent |
| `/agents/:id/resume` | POST | Resume a paused agent |
| `/agents/:id/tasks` | GET | List tasks for an agent |
| `/agents/:id/tasks` | POST | Submit a new task to an agent |
| `/agents/:id/metrics` | GET | Get agent performance metrics |

### Task Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/tasks` | GET | List all tasks in workspace |
| `/tasks/:id` | GET | Get task details, output, and tool call history |
| `/tasks/:id/cancel` | POST | Cancel a running task |

### Webhook Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/webhooks` | GET | List all webhooks |
| `/webhooks` | POST | Create a webhook subscription |
| `/webhooks/:id` | GET | Get webhook details |
| `/webhooks/:id` | PATCH | Update webhook configuration |
| `/webhooks/:id` | DELETE | Delete a webhook |
| `/webhooks/:id/deliveries` | GET | Get delivery history for a webhook |

### API Key Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api-keys` | GET | List all API keys |
| `/api-keys` | POST | Create a new API key |
| `/api-keys/:id` | DELETE | Revoke an API key |

### Marketplace Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/templates` | GET | Browse agent templates |
| `/bundles/:id/deploy` | POST | Deploy a marketplace bundle |
| `/bundles/:id/reviews` | GET, POST | Get or submit bundle reviews |
| `/deployments/:id` | GET, PATCH, DELETE | Manage bundle deployments |

### Workspace & Billing Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/me` | GET | Get current user info |
| `/workspaces/:id/members` | GET, POST | Manage workspace members |
| `/billing/checkout` | POST | Create Stripe checkout session |
| `/billing/portal` | GET | Access Stripe billing portal |
| `/billing/usage` | GET | Get current usage metrics |
| `/health` | GET | Health check |
| `/health/deep` | GET | Deep health check (DB, Redis, queue) |

### Example: Submit a Task

```bash
curl -X POST https://your-instance.com/api/v1/agents/agent_123/tasks \
  -H "Authorization: Bearer ak_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{
    "input": "Analyze the error logs from today and summarize the top 3 issues",
    "priority": "high",
    "metadata": { "source": "monitoring-script" }
  }'
```

---

## MCP Integration

AgentHub includes an MCP (Model Context Protocol) server that exposes your deployed agents as tools in any MCP-compatible client. MCP is an open standard by Anthropic — think of it as **"USB-C for AI"** — a universal connector that lets AI tools communicate with external services.

### What This Means in Practice

A developer using Claude Code can simply say:
> "Use my customer-support agent to draft a reply to this email"

And Claude Code will automatically call your AgentHub agent, run the task, and return the result — all without leaving the coding environment.

### Setup (30 Seconds)

Add to your Claude Code or Cursor MCP configuration:

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server@latest"],
      "env": {
        "AGENTHUB_API_KEY": "ak_your_key_here",
        "AGENTHUB_WORKSPACE": "your-workspace-id"
      }
    }
  }
}
```

Done. All your deployed agents now appear as available tools. The MCP server supports both **stdio** (local) and **SSE** (HTTP) transports.

### Available MCP Tools

| Tool | Description |
|------|------------|
| `list_agents` | List all deployed agents in your workspace |
| `invoke_agent` | Send a task to a specific agent and get the result |

---

## Scheduling & Webhooks

### Cron Scheduling

Schedule agents to run automatically on a recurring basis using standard 5-field cron expressions:

- **Cron syntax**: `minute hour day-of-month month day-of-week`
- **Timezone support**: Schedules execute in your configured timezone
- **Max runs**: Optionally limit the total number of executions
- **Expiration**: Set an end date for the schedule
- **Run history**: Full execution history per schedule with status tracking

**Example**: Run a data extraction agent every weekday at 9 AM:
```
0 9 * * 1-5
```

### Webhooks

Subscribe to events and get HTTP notifications when things happen:

| Event | When It Fires |
|-------|--------------|
| `task.completed` | A task finishes successfully |
| `task.failed` | A task fails |
| `agent.deployed` | An agent is deployed |
| `agent.paused` | An agent is paused |
| `agent.error` | An agent encounters an error |
| `usage.threshold.80` | 80% of monthly usage consumed |
| `usage.threshold.90` | 90% of monthly usage consumed |
| `usage.threshold.100` | Monthly usage limit reached |

All webhook payloads are signed with **HMAC-SHA256** using your webhook secret for security. Delivery history with retry tracking is available in the dashboard and via API.

---

## Budget & Cost Controls

AgentHub provides granular cost controls to prevent unexpected spending:

### Per-Agent Budget Limits

| Control | Description |
|---------|------------|
| Max tokens per day | Cap daily token consumption per agent |
| Max tokens per month | Cap monthly token consumption per agent |
| Max cost per task | Set a maximum dollar amount per individual task |

### How Cost Is Calculated

Each task's cost is calculated based on actual token usage:
```
Task Cost = (Input Tokens × Model Input Rate) + (Output Tokens × Model Output Rate)
```

Costs are tracked per task, per agent, and per workspace, with real-time visibility in the Analytics dashboard.

### Plan-Level Limits

| Limit | Free | Pro | Team | Enterprise |
|-------|------|-----|------|-----------|
| Max agents | 3 | Unlimited | Unlimited | Unlimited |
| Tasks/month | 100 | 1,000 | 5,000 | Unlimited |
| Team members | 1 | 3 | Unlimited | Unlimited |
| Workspaces | 1 | 5 | Unlimited | Unlimited |
| Rate limit (req/min) | 60 | 1,000 | 3,000 | 5,000 |
| MCP rate limit (req/min) | 30 | 120 | 300 | 500 |
| Task log retention | 7 days | 90 days | 90 days | 365 days |

---

## Supported Models

AgentHub supports models from both Anthropic and OpenAI, with transparent per-token pricing:

### Anthropic Models

| Model | Max Tokens | Input (per 1K tokens) | Output (per 1K tokens) |
|-------|-----------|----------------------|----------------------|
| **Claude Sonnet 4.6** | 8,192 | $0.003 | $0.015 |
| **Claude Haiku 4.5** | 8,192 | $0.001 | $0.005 |
| **Claude Opus 4.6** | 8,192 | $0.015 | $0.075 |

### OpenAI Models

| Model | Max Tokens | Input (per 1K tokens) | Output (per 1K tokens) |
|-------|-----------|----------------------|----------------------|
| **GPT-4o** | 16,384 | $0.005 | $0.015 |
| **GPT-4o Mini** | 16,384 | $0.00015 | $0.0006 |
| **GPT-4.1** | 32,768 | $0.002 | $0.008 |

**Choosing a model:**
- **Claude Haiku 4.5 / GPT-4o Mini** — Fast and cheap, great for simple tasks
- **Claude Sonnet 4.6 / GPT-4o** — Balanced performance and cost, ideal for most use cases
- **Claude Opus 4.6 / GPT-4.1** — Maximum capability for complex reasoning tasks

---

## Pricing Plans

| Feature | Free | Pro | Team | Enterprise |
|---------|------|-----|------|-----------|
| **Monthly Price** | $0 | $29/mo | $79/seat/mo | Custom |
| **Agents** | 3 | Unlimited | Unlimited | Unlimited |
| **Tasks/Month** | 100 | 1,000 | 5,000 | Unlimited |
| **Autonomous Tools** | No | All 8 tools | All 8 tools | All 8 tools |
| **Tool Call Viewer** | No | Yes | Yes | Yes |
| **Priority Queue** | No | No | Yes | Yes |
| **MCP Server** | Yes | Yes | Yes | Yes |
| **REST API** | Yes | Yes | Yes | Yes |
| **Team Members** | 1 | 3 | Unlimited | Unlimited |
| **Task Log Retention** | 7 days | 90 days | 90 days | 365 days |
| **Self-Hosted** | No | No | No | Yes |
| **SSO / SAML** | No | No | No | Yes |
| **Support** | Community | Email (24h) | Priority (4h) | Dedicated + SLA |

### Integration Options

| Method | Best For | How It Works |
|--------|---------|-------------|
| **Dashboard** | Non-technical users | Point-and-click — no code needed |
| **REST API** | Developers building custom apps | Standard HTTP API with full CRUD |
| **MCP Server** | Developers using AI coding tools | Agents appear as tools in Claude Code, Cursor, Windsurf |
| **Website Widget** | Any website owner | Add one line of code to embed a chat agent |
| **Zapier/Make** | Automation enthusiasts | Connect agents to 5,000+ apps without code |
| **Webhooks** | Event-driven systems | HTTP notifications when tasks complete or fail |

---

## Security & Compliance

AgentHub is built with security at every layer:

### Data Security
- **Microsoft Fabric SQL Database** — enterprise-grade infrastructure with encryption at rest and in transit
- **Row-level security** — multi-tenant data isolation enforced at the database level; one customer can never access another's data
- **API key hashing** — keys stored as hashes with only the prefix visible; full key shown only at creation time

### Execution Security
- **Sandboxed tool execution** — all agent tools run in workspace-scoped directories with path validation
- **Command blocking** — dangerous bash patterns are automatically blocked (rm -rf /, mkfs, dd, fork bombs)
- **Output limits** — maximum 256KB per command output to prevent resource exhaustion
- **Timeout enforcement** — configurable per-task timeout (1 second to 10 minutes)

### Authentication & Access Control
- **Clerk authentication** — social login (Google, GitHub) and email with built-in session management
- **API key authentication** — workspace-scoped keys with expiration and last-used tracking
- **Role-based access control** — Owner, Admin, Member, and Viewer roles per workspace
- **Rate limiting** — plan-based rate limits to prevent abuse (60 to 5,000 requests/minute)

### Compliance
- **SOC 2, HIPAA, GDPR** capabilities inherited from Microsoft Fabric infrastructure
- **Audit logging** — every action logged with actor, target, and timestamp (up to 365-day retention)
- **Webhook signing** — HMAC-SHA256 signatures on all webhook payloads

---

## FAQ

**Q: What is an AI agent?**
An AI agent is a software program powered by large language models (like Claude or GPT-4) that can understand instructions, reason about tasks, and take actions autonomously. Unlike a simple chatbot, an agent can perform real work — writing files, executing code, doing research, and more.

**Q: How is AgentHub different from just using ChatGPT?**
ChatGPT is a single conversation interface. AgentHub lets you deploy specialized agents that run tasks automatically, in the background, at scale. You can have 10 different agents handling 10 different workflows simultaneously, with monitoring, cost controls, and integrations.

**Q: Do I need to know how to code?**
No. The dashboard is designed for non-technical users — deploy from templates, submit tasks, and monitor performance without writing code. Developers get extra power through the REST API, MCP server, and webhooks.

**Q: Is my data safe?**
Yes. Your data is stored in Microsoft Fabric's enterprise-grade infrastructure with encryption at rest and in transit. Each workspace is isolated using row-level security.

**Q: What AI models can my agents use?**
AgentHub supports Claude Sonnet 4.6, Claude Haiku 4.5, Claude Opus 4.6 (by Anthropic), GPT-4o, GPT-4o Mini, and GPT-4.1 (by OpenAI).

**Q: What is MCP and why does it matter?**
MCP (Model Context Protocol) is an open standard by Anthropic — think of it as "USB-C for AI." It lets any MCP-compatible tool (Claude Code, Cursor, Windsurf, etc.) connect to your agents with a standardized protocol. Your agents become instantly usable from any developer's existing workflow.

**Q: Why Microsoft Fabric instead of PostgreSQL?**
Fabric gives us enterprise analytics, AI/ML capabilities, compliance certifications, and auto-scaling — built in, not bolted on. With PostgreSQL, we'd need to build and maintain all of these separately. Fabric lets us focus on features and gives users richer analytics out of the box.

**Q: Can I self-host AgentHub?**
Self-hosting is available on the Enterprise plan. The platform is containerized and can be deployed with Docker. Contact us for details.

**Q: How much does it cost to run an agent?**
Costs depend on the model used and tokens consumed. With Claude Haiku 4.5, a typical task costs fractions of a cent. The Analytics dashboard shows your exact cost per task, and budget controls prevent surprises.

**Q: Can I create agents and sell them?**
Yes! The Creator program lets you publish agents to the marketplace and earn 70% of every execution. Build, publish, and earn.

---

<p align="center">
  <strong>Ready to deploy your first agent?</strong><br>
  <a href="../README.md#getting-started">Get Started</a> ·
  <a href="https://www.linkedin.com/in/yetesfa-alemayehu">Contact</a>
</p>

# AgentHub: The Complete Guide

### AI Agent Teams, Deployed in Minutes — Powered by Microsoft Fabric

---

**Prepared by:** Yetesfa Alemayehu, CEO & Co-Founder
**Date:** March 29, 2026
**Confidential — For Co-founders, Friends & Family**

---

## Table of Contents

1. What is AgentHub?
2. The Problem We're Solving
3. How AgentHub Works (Simple Explanation)
4. The Technical Architecture (For the Tech-Savvy)
5. Microsoft Fabric — Our Secret Weapon
6. How Data Inside Fabric Makes Us Different
7. What Can Our Agents Do?
8. Platform Features — A Visual Tour
9. How Others Can Buy or Rent Agents From Us
10. Pricing & Business Model
11. How We Compare to Competitors
12. The Market Opportunity
13. Our Growth Strategy
14. Roadmap — What's Coming Next
15. Frequently Asked Questions

---

## 1. What is AgentHub?

### The Simple Version

Imagine you could hire a team of tireless, AI-powered workers that handle repetitive tasks for your business — answering customer emails, writing content, extracting data from documents, doing research — and they work 24/7, never take breaks, and cost a fraction of a human employee.

**AgentHub is the platform that lets you deploy these AI workers (we call them "agents") in minutes, not months.**

Think of it this way:

- **Wix/Squarespace** made it easy to build websites without being a developer
- **Shopify** made it easy to open an online store without building e-commerce infrastructure
- **AgentHub** makes it easy to deploy AI agent teams without building AI infrastructure

### The One-Liner

> "Deploy AI agent teams in minutes, not months."

### Our Positioning

> "The Vercel for AI Agents" — We do for AI agent deployment what Vercel did for web deployment: take the complex infrastructure problem and make it disappear behind a beautiful, simple experience.

---

## 2. The Problem We're Solving

### For Non-Technical Readers

AI agents are software programs that can think, reason, and take actions on their own. They're like smart assistants that can handle real work — not just chat. Companies everywhere want to use them, but there's a big problem:

**Setting up AI agents is incredibly hard and expensive.**

Here's what businesses face today:

| Challenge | What This Means |
|---|---|
| Enterprise solutions cost a fortune | Salesforce charges $2 per conversation. ServiceNow costs $100,000+/year. Only huge companies can afford this. |
| Building your own requires heavy engineering | Open-source tools like CrewAI, AutoGen, and LangGraph require 3-6 months of engineering work before you can even deploy one agent. |
| No single control center | If you use agents from different providers, there's no one place to manage, monitor, and budget all of them. |
| Integration is a nightmare | Connecting agents to your website, chat tools, and existing systems requires custom development for each one. |

### For Technical Readers

The current AI agent landscape suffers from:

1. **Infrastructure complexity**: Task queues, state management, retry policies, concurrency controls, cost tracking — building this from scratch is 3-6 months of DevOps work.
2. **No unified orchestration layer**: Multi-agent workflows require custom glue code between LangChain/CrewAI/AutoGen components.
3. **MCP gap**: No existing platform natively exposes agents as MCP (Model Context Protocol) tools for Claude Code, Cursor, or other AI development environments.
4. **Vendor lock-in**: Enterprise solutions tie you to their ecosystem with no escape route.

### The Bottom Line

Every week a business spends building agent infrastructure is a week they're NOT building their actual product. AgentHub eliminates that problem entirely.

---

## 3. How AgentHub Works (Simple Explanation)

### Step-by-Step: Deploying Your First Agent

Here's how easy it is — from zero to a working AI agent in under 5 minutes:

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
Give your agent a name, tweak its instructions (what we call a "system prompt"), and choose which AI brain to use (Claude by Anthropic, GPT-4 by OpenAI, etc.).

**Step 4: Deploy (1 click)**
Press the "Deploy" button. Your agent is now live and ready to work.

**Step 5: Use It Anywhere**
Your agent is instantly available through:
- **Our dashboard** — send tasks and see results visually
- **REST API** — connect it to any software programmatically
- **MCP** — use it directly inside developer tools like Claude Code and Cursor
- **Website widget** — embed a chat bubble on your website with one line of code
- **ChatGPT** — use it as a custom GPT Action
- **Zapier/Make** — connect it to 5,000+ other apps

### What Happens Behind the Scenes?

When you send a task to an agent, here's what happens (simplified):

```
You send a task
    |
    v
AgentHub receives it and puts it in a queue
    |
    v
A worker picks up the task
    |
    v
The worker runs your agent (using the AI model you chose)
    |
    v
The agent thinks, reasons, and produces a result
    |
    v
The result is stored in our Microsoft Fabric database
    |
    v
You get the result back (via dashboard, API, widget, etc.)
```

All of this happens in seconds to minutes, depending on the complexity of the task.

---

## 4. The Technical Architecture (For the Tech-Savvy)

### System Overview

AgentHub is built as a modern, cloud-native platform with clear separation of concerns:

```
+------------------------------------------------------------------+
|                      CLIENT LAYER                                 |
|                                                                    |
|  Dashboard      Website Widget    MCP Clients     REST API        |
|  (Next.js)      (Embeddable)      (Claude Code,   (Any app)      |
|                                    Cursor)                        |
+------------------------------------------------------------------+
            |               |              |              |
            v               v              v              v
+------------------------------------------------------------------+
|                      API LAYER (Vercel)                            |
|                                                                    |
|  Next.js API Routes (TypeScript)                                  |
|  - Auth middleware (Clerk + API Keys)                             |
|  - Zod request validation                                        |
|  - Rate limiting (Upstash Redis)                                 |
|  - Consistent error handling                                     |
+------------------------------------------------------------------+
            |                                       |
            v                                       v
+------------------------------+    +---------------------------------+
|    WORKER LAYER              |    |    DATA LAYER                    |
|    (Railway / Fly.io)        |    |                                  |
|                              |    |  Microsoft Fabric SQL Database   |
|  - BullMQ task processing    |    |  (MSSQL-compatible)             |
|  - Paperclip agent engine    |    |  - Users, Workspaces            |
|  - MCP server (standalone)   |    |  - Agents, Tasks                |
|  - WebSocket server          |    |  - Analytics, Billing           |
|                              |    |                                  |
|                              |    |  Upstash Redis                   |
|                              |    |  - Task queues (BullMQ)         |
|                              |    |  - Cache & rate limits          |
|                              |    |  - Session state                |
+------------------------------+    +---------------------------------+
            |
            v
+------------------------------------------------------------------+
|                   EXTERNAL SERVICES                                |
|                                                                    |
|  Clerk        Stripe       Sentry      Resend      LLM APIs     |
|  (Auth)       (Billing)    (Errors)    (Email)     (Anthropic,   |
|                                                     OpenAI)      |
+------------------------------------------------------------------+
```

### Technology Stack

| Layer | Technology | Why We Chose It |
|---|---|---|
| Frontend | Next.js 14+ (App Router), React 18+, TypeScript | Modern, fast, great developer experience |
| API | Next.js API Routes | Single codebase, serverless deployment on Vercel |
| Database | **Microsoft Fabric SQL Database** | Enterprise-grade analytics, unified data platform, AI-ready |
| Cache/Queue | Upstash Redis + BullMQ | Serverless-compatible, reliable task queuing |
| Auth | Clerk | Fast implementation, built-in OAuth and team management |
| Payments | Stripe | Industry standard for subscriptions and metered billing |
| Agent Engine | Paperclip (open-source, 35K+ GitHub stars) | Proven orchestration, MIT license, no vendor lock-in |
| MCP Server | @modelcontextprotocol/sdk (TypeScript) | Official Anthropic SDK for the MCP standard |
| Workers | Railway or Fly.io | Long-running agent tasks (bypasses Vercel's 60s limit) |
| Hosting | Vercel (frontend + API) | Edge network, zero-config deployments |
| Monitoring | Sentry + Vercel Analytics | Error tracking and performance monitoring |

### Key Architectural Decisions

1. **Microsoft Fabric SQL Database**: Instead of traditional PostgreSQL, we use Microsoft Fabric's SQL Database — giving us enterprise analytics, AI integration, and unified data management out of the box.

2. **Worker Separation**: Agent tasks can run for minutes. Vercel serverless functions have a 60-second limit. So we run agent execution on dedicated workers (Railway/Fly.io) that can handle long-running tasks.

3. **MCP as First-Class Citizen**: Every deployed agent is automatically available as an MCP tool — no extra configuration needed.

4. **Open-Core Model**: Built on Paperclip (MIT license). Customers can self-host if they ever want to leave. This builds trust.

5. **Row-Level Security**: Multi-tenant data isolation enforced at the database level — one customer can never see another's data.

---

## 5. Microsoft Fabric — Our Secret Weapon

### What is Microsoft Fabric? (Simple Explanation)

Microsoft Fabric is Microsoft's all-in-one data platform. Think of it as a "super-powered database" that doesn't just store data — it understands data, analyzes it, and makes it useful.

Traditional databases are like a filing cabinet: they store files, and you can look things up. Microsoft Fabric is like having a filing cabinet combined with a data analyst, a report generator, and an AI assistant — all built in.

### Why We Chose Fabric Over Traditional Databases

Most AI agent platforms use simple databases like PostgreSQL or MongoDB. Here's why we went with Microsoft Fabric instead:

| Feature | Traditional Database (PostgreSQL) | Microsoft Fabric SQL Database |
|---|---|---|
| Data storage | Stores data | Stores data |
| Analytics | Need separate tools (Metabase, Tableau) | Built-in analytics engine |
| AI/ML integration | Manual setup required | Native AI capabilities |
| Real-time insights | Need to build custom pipelines | Built-in real-time analytics |
| Data warehousing | Separate system needed | Unified with your operational data |
| Reporting | Third-party tools | Power BI integration built-in |
| Scalability | Manual scaling and tuning | Auto-scales with demand |
| Security | You manage encryption, access | Enterprise-grade security by default |
| Compliance | You build it | SOC 2, HIPAA, GDPR capabilities built-in |

### How Fabric Fits Into AgentHub

Here's the flow of data through our system using Fabric:

```
Agent receives a task
        |
        v
Task data stored in Fabric SQL Database
(input, config, priority, metadata)
        |
        v
Agent executes the task
(calls AI models, uses tools, processes data)
        |
        v
Results stored back in Fabric
(output, tokens used, duration, cost, success/failure)
        |
        v
Fabric's analytics engine processes the data
(patterns, trends, anomalies, cost analysis)
        |
        v
Insights available in real-time
(dashboard metrics, cost reports, performance trends)
```

### Our Fabric Database Schema

Here's what we store in Microsoft Fabric (the tables that power everything):

| Table | What It Stores | Why It Matters |
|---|---|---|
| **users** | User accounts (synced from Clerk auth) | Know who's using the platform |
| **workspaces** | Isolated team environments | Multi-tenant data separation |
| **workspace_members** | Team memberships and roles | Access control (Owner, Admin, Member, Viewer) |
| **agents** | Agent configurations and status | The core product — every AI agent's definition |
| **agent_versions** | Version history of agent configs | Rollback to previous configs if something breaks |
| **tasks** | Every task ever executed | Complete audit trail + analytics goldmine |
| **api_keys** | Programmatic access credentials | Secure API access per workspace |
| **webhooks** | Event notification configs | Outbound integrations |
| **webhook_deliveries** | Delivery history and status | Debugging and reliability tracking |
| **subscriptions** | Stripe billing data | Revenue tracking |
| **usage_records** | Granular usage metrics | Metered billing and cost control |
| **agent_templates** | Pre-built agent configurations | Quick-start templates |
| **mcp_sessions** | MCP connection tracking | Monitor developer tool integrations |

### Technical Detail: How We Connect to Fabric

Our application connects to Microsoft Fabric SQL Database using the Drizzle ORM with MSSQL driver:

```typescript
// Connection to Microsoft Fabric SQL Database
const db = drizzle({
  connection: {
    server: "your-server.database.fabric.microsoft.com",
    port: 1433,
    database: "agenthub",
    user: "your-username",
    password: "your-password",
    options: {
      encrypt: true,  // Always encrypted in production
      trustServerCertificate: false,
    },
  },
});
```

For local development, we use a Docker container running MSSQL Server 2022 (the same engine Fabric uses), ensuring consistency between development and production:

```yaml
# docker-compose.yml — Local development
services:
  mssql:
    image: mcr.microsoft.com/mssql/server:2022-latest
    ports:
      - "1433:1433"
```

---

## 6. How Data Inside Fabric Makes Us Different

This is where AgentHub truly stands apart from every competitor. Our Microsoft Fabric integration isn't just a database choice — it's a **strategic advantage** that compounds over time.

### 6.1 Unified Analytics Without Extra Tools

**The Problem Others Have:**
Most platforms store task data in a basic database. To get analytics, they need to set up separate tools: export data to a warehouse, connect a BI tool, write custom queries, build dashboards. This adds cost, complexity, and delays.

**What Fabric Gives Us:**
Every piece of data — agent configs, task inputs/outputs, performance metrics, cost data, user behavior — lives in one unified platform. Fabric's built-in analytics engine processes it all in real-time.

**What This Means for Users:**
- See which agents are performing well and which need tuning
- Track costs per agent, per workspace, per team
- Identify patterns: "Your support agent handles billing questions 3x slower than product questions"
- Get predictions: "At current growth, you'll need to upgrade your plan by next month"

### 6.2 AI-Ready Data Infrastructure

**The Problem Others Have:**
When competitors want to add AI-powered features (like smart agent recommendations or anomaly detection), they need to build data pipelines, set up ML infrastructure, and train models separately.

**What Fabric Gives Us:**
Fabric has native AI and machine learning capabilities. Our data is already structured and ready for AI analysis without additional infrastructure.

**What This Means for Users:**
- **Smart Agent Recommendations**: "Based on your task patterns, a Data Extractor agent would save you 12 hours/week"
- **Anomaly Detection**: "Your support agent's response time increased 400% in the last hour — possible issue detected"
- **Cost Optimization**: "Switching Agent X from GPT-4 to Claude Haiku for simple tasks would save you 60% with no quality loss"
- **Performance Benchmarking**: "Your agents perform in the top 20% compared to similar workspaces"

### 6.3 Real-Time Operational Intelligence

**The Problem Others Have:**
Traditional setups have a lag between data generation and data analysis. You might run a batch job nightly to compute metrics, meaning your dashboard shows yesterday's data.

**What Fabric Gives Us:**
Real-time data processing built into the platform. When a task completes, its metrics are immediately available for analysis.

**What This Means for Users:**
- Live dashboard that updates in seconds, not hours
- Instant alerts when something goes wrong (task failure spikes, cost overruns)
- Real-time budget tracking: "You've used 82% of your monthly budget — 18 days remaining"

### 6.4 Enterprise-Grade Security & Compliance

**The Problem Others Have:**
Startups building on PostgreSQL or MongoDB must implement encryption, access controls, audit logging, and compliance certifications themselves. This takes months and significant investment.

**What Fabric Gives Us:**
Microsoft's enterprise security infrastructure from day one:
- Data encrypted at rest and in transit
- Azure Active Directory integration
- Row-level security for multi-tenant isolation
- Compliance certifications (SOC 2, HIPAA, GDPR) inherited from Microsoft
- Automatic threat detection
- Comprehensive audit logging

**What This Means for Users:**
- Enterprise customers can trust us with sensitive data
- Compliance-heavy industries (healthcare, finance) can use AgentHub
- We can say "your data is protected by the same infrastructure that secures Microsoft 365" — and it's true

### 6.5 Scalability That Grows With Us

**The Problem Others Have:**
As platforms grow from 100 to 10,000 to 1,000,000 tasks per day, traditional databases need manual optimization: sharding, read replicas, connection pooling, query optimization. Each scaling milestone requires engineering work.

**What Fabric Gives Us:**
Auto-scaling compute and storage that adjusts to demand without manual intervention.

**What This Means for Users:**
- No downtime during growth spikes
- Consistent performance whether you run 10 tasks/day or 10,000
- We can focus engineering effort on features, not database operations

### 6.6 The Data Flywheel Effect

Here's the most powerful part: **every task that runs on AgentHub makes the platform smarter.**

```
More users deploy agents
        |
        v
More tasks generate data in Fabric
        |
        v
Fabric analyzes patterns across all data
        |
        v
We build better templates, smarter recommendations,
and more accurate cost predictions
        |
        v
The platform becomes more valuable
        |
        v
More users choose AgentHub over competitors
        |
        v
(Cycle repeats — this is the data flywheel)
```

This is a **compounding competitive advantage**. Competitors using basic databases can't replicate this without rebuilding their entire data infrastructure.

### 6.7 Power BI Integration — Beautiful Reporting

For enterprise customers and agencies who need to present results to stakeholders, Fabric's native Power BI integration means:

- Professional reports generated automatically from agent performance data
- Embeddable dashboards that agencies can share with their clients
- Custom metrics and KPIs without hiring a data analyst
- Export-ready presentations showing ROI of AI agent deployment

---

## 7. What Can Our Agents Do?

### Pre-Built Agent Templates (Available on Day 1)

| Agent Template | What It Does | Example Use Case |
|---|---|---|
| **Customer Support** | Reads customer messages, understands the issue, drafts helpful responses | An e-commerce store handling 500 support emails/day — the agent handles 80% automatically |
| **Content Writer** | Creates blog posts, social media content, product descriptions, email copy | A marketing team that needs 20 social media posts per week |
| **Data Extractor** | Pulls structured data from unstructured text (invoices, contracts, forms) | A law firm extracting key terms from 100 contracts |
| **Research Assistant** | Gathers information, summarizes findings, compiles reports | A VC firm researching 50 startups for due diligence |
| **Email Responder** | Reads incoming emails and drafts contextual replies | A busy founder who receives 200 emails/day |

### Custom Agents (Build Your Own)

Beyond templates, users can create fully custom agents with:

- **Custom system prompts**: Tell the agent exactly how to behave and what to do
- **Model selection**: Choose between Claude (Anthropic), GPT-4 (OpenAI), or other models
- **Tool integration**: Give agents access to external APIs, databases, and services
- **Retry policies**: Configure how agents handle failures (auto-retry with backoff)
- **Timeout controls**: Set maximum execution time per task
- **Budget limits**: Cap spending per agent to prevent cost surprises

### Multi-Agent Workflows (Coming Soon)

Chain multiple agents together for complex workflows:

```
Customer email arrives
        |
        v
[Email Classifier Agent]
  "This is a billing question"
        |
        v
[Billing Support Agent]
  Looks up customer's account,
  drafts a personalized response
        |
        v
[Quality Check Agent]
  Reviews the draft for tone,
  accuracy, and completeness
        |
        v
Final response sent to customer
```

---

## 8. Platform Features — A Visual Tour

AgentHub isn't just an API — it's a complete platform with a beautiful, professional dashboard. Here's a walkthrough of every major feature, with screenshots from the live application.

### 8.1 Dashboard & Monitoring

The main dashboard gives you a real-time overview of your entire agent operation at a glance. Four metric cards show agents enabled, tasks in progress, monthly spend, and success rate. Below that, a 14-day activity chart breaks down completed, failed, and timed-out tasks. A live activity feed and recent tasks list keep you informed of everything happening in real time.

![AgentHub Dashboard](screenshots/01-dashboard.png)

*The AgentHub dashboard showing real-time metrics, run activity charts, and recent task history.*

### 8.2 Agent Management

All your agents are listed in a clean, scannable view with status indicators (deployed, paused, draft, error), model info, and task counts. Create new agents from templates or from scratch with one click.

![Agent List](screenshots/02-agents-list.png)

*The agents list view — quickly see which agents are deployed, paused, or in draft.*

Each agent has a detailed view showing its configuration, system prompt, recent tasks, and performance metrics.

![Agent Detail](screenshots/03-agent-detail.png)

*Agent detail page with configuration, status, and performance data.*

### 8.3 Agent Marketplace

Browse and deploy pre-built agent bundles organized by industry — SaaS, Marketing, Development, E-commerce, Content, and Sales. Each bundle comes with multiple pre-configured agents, ratings from real users, and a 7-day free trial. With 3,847 companies already deployed and $1.2M saved by users, the marketplace provides instant value.

![Agent Marketplace](screenshots/04-marketplace.png)

*The marketplace showing 6 industry-specific agent bundles with ratings, pricing, and free trial options.*

Each bundle has a detailed page showing the included agents, customer reviews, and a pricing comparison against hiring humans for the same work.

![Marketplace Bundle Detail](screenshots/05-marketplace-bundle.png)

*Bundle detail page with agent roster, reviews, and cost comparison vs. manual hiring.*

### 8.4 Creator Dashboard

AgentHub isn't just for consumers — it's a platform for creators too. Anyone can publish agents to the marketplace and earn **70% of every execution**. The Creator Dashboard tracks total earnings, execution counts, pending payouts, and per-listing performance with ratings.

![Creator Dashboard](screenshots/06-creator.png)

*Creator Dashboard showing $234.50 in earnings, 1,847 executions, and a 70% revenue share.*

The three-step process is simple: **Build & Test** your agent, **Publish** it with your price, and **Earn** 70% of every execution. This creates a flywheel — more creators means more agents, which attracts more users, which drives more revenue for creators.

### 8.5 My Companies (Deployed Bundles)

The "My Companies" page shows all your active bundle deployments. Each deployment tracks the number of agents, rental type (monthly or goal-based), monthly spend, and tasks completed. Goal-based rentals show a progress bar toward completion, making it easy to see ROI at a glance.

![My Companies](screenshots/07-companies.png)

*Deployed bundle management with spend tracking, task counts, and goal progress.*

### 8.6 Agent Leaderboard

The Agent Leaderboard ranks the top 10 agents across the platform by success rate. A podium display highlights the top 3, and a detailed table shows each agent's creator, category, success rate, average duration, tasks completed, and star rating. Updated hourly, it drives healthy competition and helps users discover the best-performing agents.

![Agent Leaderboard](screenshots/08-leaderboard.png)

*Top 10 agents ranked by success rate — the #1 Sales Team SDR achieves 97.2% across 14,820 tasks.*

### 8.7 Analytics & ROI Dashboard

The Analytics page answers the most important question: **"Is AgentHub saving me money?"** A large ROI banner shows the percentage return (14,389% in this example), with detailed breakdowns of tasks automated, hours saved, money saved, and cost per task. Monthly trend charts show growth over time, and the top performing agent is highlighted.

![Analytics & ROI](screenshots/09-analytics.png)

*Analytics dashboard showing 14,389% ROI — 142 hours saved, $7,100 in savings, at just $0.058/task.*

This data is powered by Microsoft Fabric's built-in analytics engine, giving users enterprise-grade insights without any additional setup.

### 8.8 Playground

Before deploying an agent to production, test it in the Playground. This interactive chat interface lets you select any agent, see its configuration (model, temperature, max tokens), and send test messages in real time. Iterate on your system prompt until the agent behaves exactly the way you want.

![Playground](screenshots/10-playground.png)

*The Playground — test any agent with live chat before deploying it to production.*

### 8.9 A/B Testing

Optimize your agents with built-in A/B testing. Compare two prompt variants head-to-head with metrics including success rate, average satisfaction score, task count, and statistical confidence level. The system automatically determines a winner when confidence is high enough, taking the guesswork out of prompt engineering.

![A/B Testing](screenshots/11-ab-test.png)

*A/B test comparing "Friendly Tone" vs "Formal Tone" — data-driven prompt optimization.*

### 8.10 Knowledge Base

Give your agents domain-specific knowledge by uploading documents (PDF, TXT, MD, CSV, JSON) or crawling URLs. Documents are automatically chunked and indexed for retrieval-augmented generation (RAG). The knowledge base shows each document's size, chunk count, and upload date, making it easy to manage your agent's context.

![Knowledge Base](screenshots/12-knowledge-base.png)

*Knowledge Base with uploaded documents and crawled URLs — automatic chunking for RAG.*

### 8.11 Activity & Audit Trail

Every action in your workspace is logged in the Activity page — agent deployments, task completions and failures, configuration changes, API key creation, billing events, and team member invitations. Each entry shows the action type, actor, target resource, and timestamp. Logs are retained for 90 days, providing a complete audit trail for compliance and debugging.

![Activity & Audit Trail](screenshots/13-activity.png)

*Complete audit trail with color-coded action types and 90-day retention.*

### 8.12 Integrations Hub

Connect AgentHub to your existing tools from a single page. Active integrations include **Slack** (run agents from Slack), **GitHub** (auto code review on PRs), **Zapier** (connect to 5,000+ apps), and **Make/Integromat**. Coming soon: Microsoft Teams and Gmail. The page also shows the MCP server configuration for Claude Code and Cursor — just copy the JSON snippet and paste it into your config.

![Integrations Hub](screenshots/14-integrations.png)

*Integrations page with Slack, GitHub, Zapier, Make, and MCP server configuration.*

### 8.13 Team Management

Invite team members by email and assign roles (Owner, Member). The team page shows each member's name, role, and join date. Workspace isolation ensures each team operates independently with its own agents, tasks, and billing.

![Team Management](screenshots/15-team.png)

*Team management with role-based access control.*

### 8.14 Onboarding Experience

New users are greeted with a guided onboarding flow. The welcome screen introduces the platform, and the template picker lets users choose from 5 pre-built agent templates or start from scratch. The goal: **deploy your first agent in under 5 minutes**.

![Onboarding](screenshots/16-onboarding.png)

*The onboarding experience — from sign-up to first agent in under 5 minutes.*

---

## 9. How Others Can Buy or Rent Agents From Us

### Understanding the Business Model

AgentHub operates on an **"Agents-as-a-Service"** model. Think of it like renting tools instead of buying them:

- **You don't buy the agent** — you subscribe to the platform and deploy agents as needed
- **You pay for usage** — based on how many agents you have and how many tasks they execute
- **You can scale up or down** — add agents when busy, pause them when quiet
- **No long-term commitment** — cancel anytime (monthly billing)

### How to Get Started

#### For Individuals / Small Teams

1. **Visit agenthub.ai** and create a free account
2. **Start with the Free Tier**: 1 agent, 100 tasks/month, $0
3. **Upgrade when ready**: Starter ($49/mo) or Pro ($149/mo) as you grow

#### For Agencies (Reselling to Clients)

Agencies can use AgentHub to build and manage AI agents for their clients:

1. **Sign up for Pro or Enterprise** plan
2. **Create separate workspaces** for each client (data stays isolated)
3. **Deploy custom agents** tailored to each client's needs
4. **Use the website widget** with custom branding on client sites
5. **Charge your clients** whatever markup you choose — we don't restrict reselling

#### For Developers (API Access)

Developers can integrate AgentHub into their own applications:

1. **Generate an API key** from the dashboard
2. **Use the REST API** to create agents, submit tasks, and get results programmatically
3. **Use the MCP server** to access agents from Claude Code or Cursor
4. **Use webhooks** to get notified when tasks complete

### Integration Options — How Agents Connect to Your World

| Integration Method | Best For | How It Works |
|---|---|---|
| **Dashboard** | Non-technical users | Point-and-click interface — no code needed |
| **REST API** | Developers building custom apps | Standard HTTP API with TypeScript SDK |
| **MCP Server** | Developers using AI coding tools | Agents appear as tools in Claude Code, Cursor, Windsurf |
| **Website Widget** | Any website owner | Add one line of code to embed a chat agent |
| **GPT Actions** | ChatGPT users | Agents work as custom actions inside ChatGPT |
| **Zapier/Make** | Automation enthusiasts | Connect agents to 5,000+ apps without code |
| **Webhooks** | Event-driven systems | Get HTTP notifications when tasks complete or fail |

### MCP Integration — The Developer Superpower

MCP (Model Context Protocol) is an open standard by Anthropic that lets AI tools connect to external services. It's like "USB-C for AI" — a universal connector.

**What this means in practice:**

A developer using Claude Code can simply say:
> "Use my customer-support agent to draft a reply to this email"

And Claude Code will automatically call your AgentHub agent, run the task, and return the result — all without leaving their coding environment.

**Setup takes 30 seconds:**

Add this to your Claude Code config file:
```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server@latest"],
      "env": {
        "AGENTHUB_API_KEY": "your-api-key",
        "AGENTHUB_WORKSPACE": "your-workspace"
      }
    }
  }
}
```

Done. All your deployed agents now appear as tools in Claude Code.

---

## 10. Pricing & Business Model

### Pricing Tiers

| | Free | Starter | Pro | Enterprise |
|---|---|---|---|---|
| **Monthly Price** | $0 | $49 | $149 | Custom |
| **Annual Price** | $0 | $39/mo (save 20%) | $119/mo (save 20%) | Custom |
| **Agents** | 1 | 3 | 10 | Unlimited |
| **Tasks/Month** | 100 | 1,000 | 10,000 | Unlimited |
| **Team Members** | 1 | 3 | 10 | Unlimited |
| **Workspaces** | 1 | 3 | 10 | Unlimited |
| **MCP Server** | Yes | Yes | Yes | Yes |
| **REST API** | Yes | Yes | Yes | Yes |
| **Website Widget** | With badge | With badge | No badge | White-label |
| **Multi-Agent Workflows** | No | Sequential | All types | All types |
| **Support** | Community | Email (48h) | Priority (4h) | Dedicated + SLA |
| **SSO / Audit Logs** | No | No | No | Yes |

### Usage-Based Add-Ons

| Need More? | Price |
|---|---|
| Extra 1,000 tasks | $5 |
| Extra agent | $15/month |
| Extra team seat | $10/month |
| Extra workspace | $20/month |

### How We Make Money

```
Revenue = Subscriptions + Usage Overage + Enterprise Contracts

Key financial metrics:
- Average Revenue Per User (ARPU): ~$85/month
- Target: $500K Annual Recurring Revenue by Month 12
- Free-to-paid conversion target: 5%
- Monthly churn target: < 5%
```

### Revenue Projections (Conservative)

| Month | Free Users | Paid Users | Monthly Revenue |
|---|---|---|---|
| 1 | 200 | 10 | $890 |
| 3 | 800 | 50 | $5,500 |
| 6 | 2,000 | 150 | $16,000 |
| 9 | 4,000 | 350 | $35,000 |
| 12 | 7,000 | 600 | $55,000 |

---

## 11. How We Compare to Competitors

### The Competitive Landscape

| Feature | AgentHub | Salesforce Agentforce | ServiceNow | CrewAI | LangGraph Cloud |
|---|---|---|---|---|---|
| **Who it's for** | SMBs, Startups, Agencies | Fortune 500 | Fortune 500 | Developers | Developers |
| **Starting price** | FREE | $2/conversation | $100K+/year | Free (DIY) | Usage-based |
| **Managed hosting** | Yes | Yes | Yes | No | Yes |
| **MCP native** | Yes | No | No | No | No |
| **Pre-built templates** | Yes | Yes | No | Community | No |
| **Website widget** | Yes | Yes | Yes | No | No |
| **GPT Actions support** | Yes | No | No | No | No |
| **Open-source core** | Yes (Paperclip) | No | No | Yes | No |
| **Self-hosted option** | Coming soon | No | Available | Yes | No |

### Our Five Key Advantages

1. **MCP-native**: The ONLY platform where agents automatically work as tools in Claude Code, Cursor, and 20+ AI development tools.

2. **Accessible pricing**: $0 to start. Competitors charge $2/conversation (Salesforce) or $100K+/year (ServiceNow).

3. **Open-core trust**: Built on Paperclip (MIT license, 35K+ GitHub stars). No vendor lock-in. Self-host anytime.

4. **Microsoft Fabric data layer**: Enterprise-grade analytics, AI-ready data, and compliance built in — not bolted on.

5. **Universal integrations**: One platform connecting to MCP, REST API, ChatGPT, website widgets, Zapier, Make, and more.

### Where We Sit in the Market

```
                    Enterprise ----------------------- SMB
                         |                            |
        Salesforce       |                            |
        Agentforce       |                            |
                         |                            |
        ServiceNow       |                            |
        (Moveworks)      |                            |
                         |        LangGraph           |
    Managed  ------------+--------  Cloud  -----------+
                         |                            |
                         |              * AgentHub    |
                         |              (sweet spot)  |
                         |                            |
                         |    CrewAI      AutoGen     |
    Self-hosted ---------+----------------------------+
                         |                            |
```

**Our sweet spot: Managed + SMB** — the quadrant where no established player exists.

---

## 12. The Market Opportunity

### The AI Agent Market

- **Current market size**: AI agents are a rapidly growing segment within the $52 billion AI market (projected by 2030)
- **Growth driver**: Every business wants AI automation, but most can't build it themselves
- **Timing**: We're at the "Shopify moment" for AI agents — the technology works, but deployment is still too hard for most businesses

### Our Target Customers

**Primary: Technical Founders & Developers at Startups (1-50 employees)**
- Building AI-powered products
- Can't spend 3-6 months on agent infrastructure
- Budget: $49-149/month
- Where we find them: GitHub, Hacker News, Twitter/X, Discord

**Secondary: Digital Agencies**
- Building AI solutions for multiple clients
- Need multi-tenant, white-label capabilities
- Budget: $500+/month

**Also: SMB Product Teams & Indie Hackers**
- Non-technical users wanting AI capabilities
- Experimenters exploring what's possible
- Start free, grow into paid plans

### Total Addressable Market (TAM)

With ~30 million small businesses in the US alone, and AI adoption accelerating across all industries:

- If just 0.1% of US SMBs adopt agent platforms at $100/month average = **$360M/year**
- Global opportunity is 3-5x larger
- Enterprise expansion adds another 10-20x multiplier

---

## 13. Our Growth Strategy

### Product-Led Growth — The Platform Sells Itself

**Growth Loop 1: Widget Impressions**
Every customer who embeds our chat widget on their website shows "Powered by AgentHub" — free advertising that grows with our customer base.

**Growth Loop 2: MCP Community Discovery**
As the MCP ecosystem grows, developers discover AgentHub naturally. We're one of the first MCP-native platforms.

**Growth Loop 3: Template Marketplace**
Users create and share agent templates. More templates = more useful platform = more users.

**Growth Loop 4: Integration Ecosystem**
Listed in Zapier/Make directories, driving discovery from automation users.

### Go-to-Market Strategy

| Phase | Timeline | Goals |
|---|---|---|
| Pre-launch | Weeks 1-8 | Build waitlist (500+), private beta (50 users), build in public |
| Launch | Week 8 | Product Hunt, Hacker News, Twitter/X launch campaign |
| Post-launch | Weeks 9-20 | Content flywheel, partnerships, community to 1,000+ members |
| Scale | Month 4-12 | Paid acquisition, enterprise customers, integration marketplace |

### Community Building

- **Discord community** for real-time support and showcase
- **GitHub repos** (open-source MCP server, widget, examples)
- **Weekly events**: Agent Showcase, Office Hours, Monthly AMAs
- **Referral program**: Invite friends, earn bonus tasks and free months

---

## 14. Roadmap — What's Coming Next

### Phase 1: MVP (Now — Public Beta)
- Agent creation, deployment, and management
- Task execution with queue and retry
- Dashboard with monitoring
- REST API and MCP server
- Stripe billing (Free/Starter/Pro tiers)
- Microsoft Fabric SQL Database for all data

### Phase 2: Growth (Months 1-3 Post-Launch)
- Multi-agent workflows (sequential, parallel, conditional)
- Website widget SDK
- GPT Actions support
- Zapier/Make webhook integration
- Slack integration
- Team management with roles
- Advanced analytics powered by Fabric

### Phase 3: Scale (Months 4-12 Post-Launch)
- Visual drag-and-drop workflow builder
- White-label option for agencies
- BYOK (Bring Your Own Key) — use your own AI API keys
- Agent versioning and one-click rollback
- Template marketplace with revenue sharing
- Self-hosted Docker deployment option
- SOC 2 certification
- SSO/SAML for enterprise

---

## 15. Frequently Asked Questions

### General Questions

**Q: What is an AI agent?**
A: An AI agent is a software program powered by large language models (like Claude or GPT-4) that can understand instructions, reason about tasks, and take actions autonomously. Unlike a simple chatbot that only answers questions, an agent can perform real work — writing emails, extracting data, doing research, and more.

**Q: How is AgentHub different from just using ChatGPT?**
A: ChatGPT is a single conversation interface. AgentHub lets you deploy specialized agents that run tasks automatically, in the background, at scale. You can have 10 different agents handling 10 different workflows simultaneously, with monitoring, cost controls, and integrations — things ChatGPT doesn't offer.

**Q: Do I need to know how to code to use AgentHub?**
A: No! The dashboard is designed for non-technical users. You can deploy agents from templates, submit tasks, and monitor performance without writing a single line of code. However, developers get extra power through the REST API, MCP server, and SDK.

**Q: Is my data safe?**
A: Yes. Your data is stored in Microsoft Fabric's enterprise-grade infrastructure with encryption at rest and in transit. Each workspace is isolated using row-level security — no other customer can ever access your data. We inherit Microsoft's compliance certifications.

### Technical Questions

**Q: What AI models can my agents use?**
A: At launch, we support Claude Sonnet 4.6, Claude Haiku 4.5 (by Anthropic), GPT-4o, and GPT-4o-mini (by OpenAI). More models coming soon.

**Q: What is MCP and why does it matter?**
A: MCP (Model Context Protocol) is an open standard by Anthropic — think of it as "USB-C for AI." It lets any MCP-compatible tool (Claude Code, Cursor, Windsurf, etc.) connect to your agents with a standardized protocol. This means your agents are instantly usable from any developer's existing workflow.

**Q: Why Microsoft Fabric instead of PostgreSQL?**
A: Fabric gives us enterprise analytics, AI/ML capabilities, compliance certifications, and auto-scaling — built in, not bolted on. With PostgreSQL, we'd need to build and maintain all of these separately. Fabric lets us focus on building features instead of database infrastructure, and it gives our users richer analytics and insights out of the box.

**Q: Can I self-host AgentHub?**
A: A self-hosted Docker deployment option is on our roadmap (Phase 3). For now, the managed platform is the recommended approach.

**Q: What happens if an agent task fails?**
A: Tasks automatically retry up to 3 times (configurable) with exponential backoff. If all retries fail, the task goes to a dead letter queue and you get notified via webhook or email. All failure details are logged for debugging.

### Business Questions

**Q: Can I try AgentHub for free?**
A: Yes! The Free tier includes 1 agent and 100 tasks/month with no credit card required. It includes full MCP and API access — enough to build something real.

**Q: Can I cancel anytime?**
A: Yes. No long-term contracts. Cancel anytime from the dashboard, and you'll retain access until the end of your billing period.

**Q: Can I resell agents to my clients?**
A: Absolutely. Agencies can create separate workspaces for each client, deploy custom agents, and charge whatever they choose. The Enterprise plan includes white-label options to remove AgentHub branding entirely.

**Q: How much does it actually cost to run an agent?**
A: On the Starter plan ($49/month), you get 1,000 tasks — that's roughly $0.049 per task. Compare that to Salesforce's $2.00 per conversation. Additional tasks are $5 per 1,000 ($0.005/task).

---

## Summary

**AgentHub** is the platform that makes AI agent deployment accessible to everyone — not just Fortune 500 companies with six-figure budgets.

**What makes us unique:**
1. Deploy agents in 5 minutes, not months
2. Microsoft Fabric's enterprise data platform powers everything behind the scenes
3. MCP-native — works directly in developer tools
4. Open-core foundation — no vendor lock-in
5. Pricing that starts at $0 and scales with you
6. Full-featured platform — marketplace, creator economy, A/B testing, knowledge base, ROI analytics, and more

**The Fabric advantage:**
Microsoft Fabric isn't just our database — it's our data brain. It gives us real-time analytics, AI-ready infrastructure, enterprise security, auto-scaling, and a data flywheel that gets smarter with every task. Competitors using basic databases can't match this without rebuilding from scratch.

**The opportunity:**
We're positioned in the "Managed + SMB" sweet spot — a market gap where no major player exists. With the AI agent market projected to reach billions, AgentHub is built to capture the long tail of businesses that want AI agents but can't afford or build enterprise solutions.

---

*For questions, demos, or investment inquiries, reach out to:*

**Yetesfa Alemayehu** — CEO & Co-Founder, AgentHub

*Built with purpose in 2026.*

# AgentHub — Product Requirements Document (PRD)

**Version:** 1.0
**Date:** March 27, 2026
**Status:** Draft
**Owner:** Founding Team

---

## 1. Executive Summary

### Problem Statement

AI agents are transforming how businesses operate — automating customer support, content generation, data analysis, and back-office tasks. However, deploying and managing teams of AI agents remains painful:

- **Enterprise solutions are inaccessible**: Salesforce Agentforce ($2/conversation), ServiceNow (acquired Moveworks for $2.85B) — these target Fortune 500 companies
- **Open-source tools require heavy engineering**: Paperclip, CrewAI, AutoGen, LangGraph all require significant infrastructure setup, DevOps expertise, and ongoing maintenance
- **No unified control layer**: Businesses using agents from multiple providers (Claude, GPT, custom) have no single pane of glass to manage, monitor, and budget across them
- **Integration is fragmented**: Connecting agents to websites, chatbots, and existing tools requires custom development for each platform

### Solution

**AgentHub** is a managed Agents-as-a-Service platform that makes deploying AI agent teams as easy as deploying a website. Built on top of Paperclip (open-source agent orchestration, 35K+ GitHub stars), AgentHub provides:

- **One-click agent deployment** with pre-built templates for common use cases
- **Unified dashboard** to manage, monitor, and budget across all agents
- **MCP-native connectivity** — agents work with Claude Code, Cursor, and any MCP-compatible client out of the box
- **Universal integrations** — OpenClaw, GPT Actions, embeddable website widgets, Zapier/Make webhooks
- **Accessible pricing** starting at $0/month with a generous free tier

### One-Liner

> "Deploy AI agent teams in minutes, not months."

### Positioning

> "The Vercel for AI Agents" — AgentHub is to AI agent orchestration what Vercel is to web deployment: take the complex infrastructure problem and make it disappear behind a beautiful developer experience.

---

## 2. Vision & Strategic Goals

### Vision Statement

Make AI agent orchestration as easy as deploying a website. Every business — from solo founders to growing teams — should be able to deploy, manage, and scale AI agent teams without infrastructure expertise.

### Strategic Goals

| Timeframe | Goal | Key Result |
|-----------|------|------------|
| **Month 1-3** | Launch public beta | 500 active teams on the platform |
| **Month 4-6** | Achieve product-market fit | 200 paying customers, $15K MRR |
| **Month 7-12** | Scale growth | 5,000 paying customers, $500K ARR |
| **Month 13-18** | Build ecosystem | Integration marketplace with 50+ connectors, 1,000+ community agent templates |

### North Star Metric

**Monthly Active Agent Tasks (MAAT)** — The total number of tasks successfully executed by agents across the platform per month. This metric captures both user engagement (active usage) and platform value (agents delivering results).

### Secondary Metrics

- **Time to First Agent (TTFA)**: Minutes from signup to first deployed agent (target: < 5 minutes)
- **Agent Success Rate**: % of tasks completed successfully (target: > 95%)
- **Net Revenue Retention (NRR)**: Monthly expansion revenue (target: > 120%)

---

## 3. Target Users & Personas

### Persona 1: "DevOps Dana" — Technical Founder / Solo Developer

| Attribute | Detail |
|-----------|--------|
| **Role** | Technical founder or senior developer at an early-stage startup (1-10 people) |
| **Technical Level** | High — comfortable with APIs, CLI tools, infrastructure |
| **Current Approach** | Building custom agent pipelines with LangChain/CrewAI, managing their own infra |
| **Pain Points** | Spending 3-6 months building agent infrastructure instead of building their product; maintaining agent reliability; managing costs across multiple LLM providers |
| **Needs** | API-first platform, CLI tools, full control over agent configuration, transparent pricing |
| **Willingness to Pay** | $49-149/mo |
| **How AgentHub Helps** | Eliminates infrastructure work — Dana deploys agents via API and focuses on their core product |

### Persona 2: "Product Manager Pete" — Non-Technical PM at SMB

| Attribute | Detail |
|-----------|--------|
| **Role** | Product manager or operations lead at SMB (10-100 employees) |
| **Technical Level** | Low-to-medium — can use dashboards and no-code tools, not comfortable with code |
| **Current Approach** | Requesting engineering bandwidth for AI projects, using point solutions (Zendesk AI, Intercom) |
| **Pain Points** | Can't get engineering time for AI agent projects; point solutions don't cover all use cases; no visibility into agent performance or costs |
| **Needs** | Visual dashboard, pre-built templates, no-code agent configuration, clear ROI metrics |
| **Willingness to Pay** | $149-299/mo |
| **How AgentHub Helps** | Pete deploys agents from templates without engineering help, monitors performance in dashboard |

### Persona 3: "Agency Alex" — Digital Agency Owner

| Attribute | Detail |
|-----------|--------|
| **Role** | Owner or technical lead at a digital agency deploying AI solutions for clients |
| **Technical Level** | Medium-to-high |
| **Current Approach** | Building custom agent solutions for each client, managing separate infrastructure per client |
| **Pain Points** | Rebuilding agent infrastructure for every client; no multi-tenant management; can't white-label existing solutions |
| **Needs** | Multi-tenant workspace management, white-label options, client-facing dashboards, bulk pricing |
| **Willingness to Pay** | Enterprise pricing ($500+/mo) |
| **How AgentHub Helps** | Alex manages all client agent deployments from one platform, white-labels the dashboard per client |

### Persona 4: "Startup Sam" — Early-Stage Experimenter

| Attribute | Detail |
|-----------|--------|
| **Role** | Early-stage founder, indie hacker, or student exploring AI agents |
| **Technical Level** | Varies |
| **Current Approach** | Reading tutorials, experimenting with ChatGPT, considering whether agents can solve their problem |
| **Pain Points** | Doesn't know where to start; overwhelmed by options (CrewAI vs LangGraph vs AutoGen); worried about costs |
| **Needs** | Free tier, fast iteration, tutorials, community support, simple getting-started experience |
| **Willingness to Pay** | $0 initially, $49/mo if validated |
| **How AgentHub Helps** | Sam deploys their first agent for free in under 5 minutes, learns from community templates |

---

## 4. Feature Requirements

### P0 — MVP (Must Ship for Public Beta)

These features are required for the first public release.

#### 4.1 Agent Management (CRUD)

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-1 | Create Agent | Create a new agent from scratch or from a template | User can name agent, select model (Claude/GPT/custom), define system prompt, configure tools, set retry policy |
| P0-2 | Configure Agent | Edit agent settings after creation | All config fields editable in dashboard and via API; changes saved with version history |
| P0-3 | Deploy Agent | Move agent from draft to deployed state | One-click deploy button; agent becomes available via API and MCP; health check confirms agent is responsive |
| P0-4 | Pause/Resume Agent | Temporarily stop agent execution | Paused agents reject new tasks with clear error; resume restores normal operation; in-flight tasks complete before pause |
| P0-5 | Delete Agent | Remove agent and its data | Soft delete with 30-day recovery window; hard delete after 30 days; confirmation dialog in UI |
| P0-6 | Agent Templates | Pre-built agent configurations | Ship with 5 templates: Customer Support, Content Writer, Data Extractor, Research Assistant, Email Responder |

#### 4.2 Task Execution Engine

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-7 | Submit Task | Send a task to an agent via API | POST /api/v1/agents/:id/tasks with input payload; returns task ID immediately |
| P0-8 | Task Queue | Queue and process tasks reliably | Tasks queued in Redis (BullMQ); FIFO processing; no task loss on worker restart |
| P0-9 | Task Status | Track task progress | GET /api/v1/tasks/:id returns status (queued/running/completed/failed/cancelled), duration, result |
| P0-10 | Task Retry | Automatic retry on failure | Configurable retry count (default: 3) with exponential backoff; dead letter queue after max retries |
| P0-11 | Task Timeout | Prevent runaway tasks | Configurable timeout per agent (default: 5 minutes, max: 30 minutes); automatic cancellation on timeout |
| P0-12 | Task History | View past task executions | Paginated task list with filters (status, date range, agent); task detail view with input/output/logs |

#### 4.3 Dashboard

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-13 | Overview Dashboard | High-level platform metrics | Shows: total agents, active agents, tasks today, success rate, estimated cost |
| P0-14 | Agent Detail View | Per-agent monitoring | Shows: agent status, config, recent tasks, success rate, avg duration, cost |
| P0-15 | Task Log Viewer | Detailed task execution logs | Searchable, filterable log viewer; shows agent reasoning steps, tool calls, errors |
| P0-16 | Settings Page | Workspace and account settings | API key management, billing, team settings, notification preferences |

#### 4.4 Authentication & Billing

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-17 | User Auth | Sign up and sign in | Email/password + Google + GitHub OAuth via Clerk; email verification required |
| P0-18 | Workspace Creation | Isolated workspace per team/project | Auto-create default workspace on signup; users can create additional workspaces |
| P0-19 | Stripe Billing | Subscription management | Free/Starter/Pro tiers; upgrade/downgrade in-app; usage tracking; overage handling |
| P0-20 | Usage Metering | Track agent and task usage | Real-time usage counters per workspace; usage alerts at 80%/90%/100% of plan limits |

#### 4.5 REST API

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-21 | API Key Auth | Programmatic authentication | Generate/revoke API keys in dashboard; bearer token auth on all API endpoints |
| P0-22 | Agent API | Full CRUD via REST | All agent operations available via API; consistent with dashboard functionality |
| P0-23 | Task API | Submit and query tasks via REST | Submit tasks, check status, list history; webhook notification on completion |
| P0-24 | API Documentation | Interactive API docs | Auto-generated OpenAPI spec; hosted Swagger UI at /api/docs |

#### 4.6 MCP Server (Basic)

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| P0-25 | MCP Server | Expose agents as MCP tools | Each deployed agent available as an MCP tool; authenticates via API key |
| P0-26 | Claude Code Config | Easy Claude Code setup | One-click config copy from dashboard; paste into claude_desktop_config.json; agents appear as tools |
| P0-27 | Cursor Config | Easy Cursor setup | Same as Claude Code but for .cursor/mcp.json |

---

### P1 — Growth (Within 3 Months Post-Launch)

#### Multi-Agent Orchestration

| ID | Feature | Description |
|----|---------|-------------|
| P1-1 | Sequential Workflows | Chain agents: output of Agent A feeds into Agent B |
| P1-2 | Parallel Execution | Run multiple agents simultaneously on the same task |
| P1-3 | Conditional Routing | Route tasks to different agents based on input criteria |
| P1-4 | Agent-to-Agent Communication | Agents can invoke other agents as tools |

#### Integrations

| ID | Feature | Description |
|----|---------|-------------|
| P1-5 | OpenClaw Import/Export | Import OpenClaw agent definitions; export AgentHub agents as OpenClaw format |
| P1-6 | GPT Actions | Auto-generate OpenAPI spec; expose agents as GPT Actions with OAuth |
| P1-7 | Website Widget SDK | Embeddable chat widget (script tag + React component) |
| P1-8 | Zapier/Make Webhooks | Webhook events for task completion, agent status changes |
| P1-9 | Slack Integration | Deploy agents in Slack channels; receive notifications |

#### Platform

| ID | Feature | Description |
|----|---------|-------------|
| P1-10 | Team Management | Invite members, assign roles (Owner/Admin/Member/Viewer) |
| P1-11 | Usage Analytics | Detailed analytics: cost per agent, task volume trends, performance benchmarks |
| P1-12 | Webhook System | Register webhooks for platform events; HMAC-signed payloads |
| P1-13 | Notification System | Email + in-app notifications for task failures, usage alerts, team invites |

---

### P2 — Scale (6-12 Months Post-Launch)

| ID | Feature | Description |
|----|---------|-------------|
| P2-1 | Visual Workflow Builder | Drag-and-drop multi-agent workflow editor |
| P2-2 | White-Label | Custom branding, custom domain, remove AgentHub branding |
| P2-3 | BYOK (Bring Your Own Key) | Users provide their own LLM API keys for lower costs |
| P2-4 | Agent Versioning & Rollback | Version control for agent configs; one-click rollback |
| P2-5 | Template Marketplace | Community-contributed agent templates; revenue sharing |
| P2-6 | Advanced Monitoring | Cost forecasting, anomaly detection, SLA tracking |
| P2-7 | Self-Hosted Option | Docker-based deployment for enterprises wanting on-prem |
| P2-8 | SOC 2 Compliance | SOC 2 Type II certification |
| P2-9 | SSO/SAML | Enterprise single sign-on |
| P2-10 | Audit Logs | Immutable log of all platform actions for compliance |

---

## 5. User Stories & Acceptance Criteria

### P0 User Stories

**US-1: First Agent Deployment (Startup Sam)**
> As a new user, I want to deploy my first AI agent within 5 minutes of signing up so that I can immediately see the value of the platform.

Acceptance Criteria:
- [ ] Signup completes in under 60 seconds (Clerk OAuth)
- [ ] Onboarding wizard offers template selection on first login
- [ ] Selected template pre-fills all agent configuration
- [ ] One-click "Deploy" button creates and starts the agent
- [ ] Test task can be submitted from the dashboard immediately
- [ ] Total time from signup to first task result: < 5 minutes

**US-2: API-First Agent Management (DevOps Dana)**
> As a developer, I want to manage agents entirely via REST API so that I can integrate AgentHub into my CI/CD pipeline and automation scripts.

Acceptance Criteria:
- [ ] All dashboard operations have corresponding API endpoints
- [ ] API key generated from dashboard with workspace scope
- [ ] OpenAPI spec available at /api/docs
- [ ] Rate limits clearly documented (100 req/min Free, 1000 req/min Pro)
- [ ] SDK packages published (npm: @agenthub/sdk)

**US-3: Monitor Agent Performance (Product Manager Pete)**
> As a non-technical PM, I want a visual dashboard showing agent performance so that I can report ROI to my team without asking engineering.

Acceptance Criteria:
- [ ] Dashboard shows: tasks completed, success rate, avg response time, estimated cost
- [ ] Date range selector (today, 7d, 30d, custom)
- [ ] Export metrics as CSV
- [ ] No technical jargon in UI labels

**US-4: MCP Integration (DevOps Dana)**
> As a developer using Claude Code, I want to access my AgentHub agents as MCP tools so that I can use them directly in my development workflow.

Acceptance Criteria:
- [ ] Dashboard shows MCP config snippet (copy-to-clipboard)
- [ ] Config works with Claude Code and Cursor
- [ ] Deployed agents appear as tools in MCP client
- [ ] Tool execution submits task and returns result
- [ ] API key authentication works through MCP

**US-5: Cost Control (Agency Alex)**
> As an agency managing multiple client workspaces, I want per-workspace budget limits so that no single client's agents can run up unexpected costs.

Acceptance Criteria:
- [ ] Set monthly budget per workspace
- [ ] Alerts at 80%, 90%, 100% of budget
- [ ] Auto-pause agents when budget exceeded (configurable)
- [ ] Budget dashboard with cost breakdown by agent

---

## 6. Success Metrics / KPIs

### Activation Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| Signup → Agent Deployed | % of signups who deploy at least 1 agent | 40% within 24 hours |
| Time to First Agent (TTFA) | Median time from signup to first deployed agent | < 5 minutes |
| Time to First Task (TTFT) | Median time from signup to first completed task | < 10 minutes |

### Engagement Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| Week-1 Retention | % of users active 7 days after signup | 50% |
| Week-4 Retention | % of users active 28 days after signup | 30% |
| Daily Active Tasks | Average tasks per active workspace per day | 50+ |
| Agent Utilization | % of deployed agents that execute tasks daily | > 60% |

### Revenue Metrics

| Metric | Definition | Target (Month 6) |
|--------|-----------|------------------|
| MRR | Monthly Recurring Revenue | $15,000 |
| ARPU | Average Revenue Per User (paying) | $85 |
| NRR | Net Revenue Retention (monthly) | 120% |
| Free → Paid Conversion | % of free users upgrading to paid | 5% |
| Churn Rate | Monthly churn of paying customers | < 5% |

### Platform Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| API Uptime | % uptime for API endpoints | 99.9% |
| Task Success Rate | % of tasks completing successfully | > 95% |
| p95 API Latency | 95th percentile API response time (excl. task execution) | < 200ms |
| p95 Task Latency | 95th percentile task completion time | < 60 seconds |

---

## 7. Technical Constraints

### Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend** | Next.js 14+ (App Router), React 18+, TypeScript | Modern, performant, great DX |
| **API** | Next.js API Routes (App Router) | Unified codebase, serverless deployment |
| **Database** | Neon PostgreSQL | Serverless Postgres, excellent Vercel integration |
| **Cache/Queue** | Upstash Redis + BullMQ | Serverless-compatible task queue |
| **Auth** | Clerk | Fast implementation, OAuth, team management built-in |
| **Payments** | Stripe | Industry standard, subscription + metered billing |
| **Agent Engine** | Paperclip (self-hosted) | Open-source, MIT license, proven orchestration |
| **MCP Server** | @modelcontextprotocol/sdk (TypeScript) | Official Anthropic SDK |
| **Workers** | Railway or Fly.io | Long-running agent tasks (Vercel 60s limit) |
| **Hosting** | Vercel (frontend + API) | Edge network, zero-config deployments |
| **Monitoring** | Sentry + Vercel Analytics + BetterStack | Error tracking, performance, uptime |

### Architecture Constraints

1. **Vercel Serverless Timeout**: API routes on Vercel have a 60-second execution limit. Agent tasks that run longer must be offloaded to dedicated worker processes on Railway/Fly.io
2. **Multi-Tenancy**: Row-level security (RLS) in PostgreSQL for workspace isolation. Every query must be scoped to the authenticated workspace
3. **Stateless API**: API routes must be stateless. All state persisted in PostgreSQL or Redis
4. **MCP Protocol**: Must conform to the MCP specification — JSON-RPC 2.0 over stdio or SSE transport
5. **No Vendor Lock-in**: Agent engine abstracted behind an interface so Paperclip can be swapped if needed

---

## 8. Competitive Analysis

| Feature | AgentHub | Salesforce Agentforce | ServiceNow | CrewAI | AutoGen | LangGraph Cloud |
|---------|----------|----------------------|------------|--------|---------|-----------------|
| **Target Market** | SMBs, Startups, Agencies | Enterprise | Enterprise | Developers | Researchers | Developers |
| **Pricing** | Free tier + $49-149/mo | $2/conversation | Custom ($$$$) | Open source | Open source | Usage-based |
| **Managed Hosting** | Yes | Yes | Yes | No (DIY) | No (DIY) | Yes |
| **MCP Native** | Yes | No | No | No | No | No |
| **Multi-Agent** | Yes (via Paperclip) | Yes | Yes | Yes | Yes | Yes |
| **Pre-built Templates** | Yes | Yes (industry-specific) | Yes | Community | Community | No |
| **Website Widget** | Yes | Yes | Yes | No | No | No |
| **GPT Actions** | Yes | No | No | No | No | No |
| **OpenClaw Support** | Yes | No | No | No | No | No |
| **White-Label** | P2 roadmap | Yes | Yes | No | No | No |
| **Self-Hosted Option** | P2 roadmap | No | On-prem available | Yes | Yes | No |
| **Open-Core** | Yes (Paperclip) | No | No | Yes | Yes | No |

### AgentHub's Competitive Advantages

1. **MCP-native**: Only platform where agents are automatically available as MCP tools in Claude Code, Cursor, and other MCP clients
2. **Accessible pricing**: $0 to start vs $2/conversation (Salesforce) or enterprise-only pricing (ServiceNow)
3. **Open-core trust**: Built on Paperclip (MIT, 35K+ stars) — no vendor lock-in anxiety
4. **Universal integrations**: Single platform connecting to OpenClaw, GPT, Claude, website widgets, and webhooks
5. **Developer-first + PM-friendly**: API-first for developers, visual dashboard for non-technical users

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| **Paperclip project abandoned or diverges** | Medium | High | Fork and maintain; abstraction layer in architecture allows engine swap |
| **Vercel serverless limits for agent tasks** | High | Medium | Dedicated worker tier on Railway/Fly.io; clear architecture separation from day 1 |
| **Enterprise competitors drop pricing** | Medium | Medium | Community moat (templates, integrations); open-core positioning; focus on developer experience over feature parity |
| **MCP standard changes significantly** | Low | Medium | Abstraction layer over MCP SDK; stay close to Anthropic's roadmap; contribute to spec |
| **LLM API costs make margins thin** | High | High | BYOK option (P2); usage-based pricing passes costs through; negotiate volume discounts with providers |
| **Security breach / data leak** | Low | Critical | SOC 2 roadmap; encryption at rest/transit; RLS for multi-tenancy; regular penetration testing; bug bounty program |
| **Slow adoption / no PMF** | Medium | Critical | Build in public for early feedback; generous free tier; rapid iteration based on user feedback; weekly user interviews during beta |
| **Team scaling challenges** | Medium | Medium | Keep initial scope tight (P0 only for launch); automate testing and deployment; hire for full-stack versatility |

---

## 10. Open Questions

| # | Question | Impact | Decision Deadline |
|---|----------|--------|-------------------|
| 1 | Should the free tier include MCP server access? | High — key differentiator vs competitors | **Resolved: Yes** (included in free tier) |
| 2 | Clerk vs NextAuth.js for auth? | Medium — affects implementation speed and cost | **Resolved: Clerk** (faster, built-in team management) |
| 3 | Neon vs Supabase for PostgreSQL? | Medium — affects DX and feature set | **Resolved: Neon** (better Vercel integration, simpler) |
| 4 | What LLM providers to support at launch? | High — affects agent capabilities | Pending — recommend: Claude (Anthropic) + GPT-4 (OpenAI) at minimum |
| 5 | White-label: build from day 1 or retrofit? | Medium — affects architecture decisions | Pending — recommend: design for it (multi-tenant DB), build UI in P2 |
| 6 | Worker infrastructure: Railway vs Fly.io? | Low — both viable | Pending — evaluate during development |
| 7 | Agent state persistence across sessions? | Medium — affects agent capabilities | Pending — recommend: PostgreSQL for long-term, Redis for session state |

---

## Appendix A: Glossary

| Term | Definition |
|------|-----------|
| **Agent** | An AI-powered autonomous worker configured with a system prompt, model, tools, and policies |
| **Task** | A unit of work submitted to an agent for execution |
| **Workspace** | An isolated environment containing agents, tasks, team members, and billing |
| **MCP** | Model Context Protocol — an open standard by Anthropic for connecting AI to external tools |
| **MAAT** | Monthly Active Agent Tasks — the platform's north star metric |
| **TTFA** | Time to First Agent — key activation metric |
| **Paperclip** | Open-source agent orchestration engine (MIT license, 35K+ GitHub stars) |
| **OpenClaw** | Open-source personal AI assistant supporting 23+ messaging platforms |
| **BullMQ** | Redis-based task queue for Node.js |
| **RLS** | Row-Level Security — PostgreSQL feature for multi-tenant data isolation |

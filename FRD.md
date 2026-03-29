# AgentHub — Functional Requirements Document (FRD)

**Version:** 1.0
**Date:** 2026-03-27
**Status:** Draft
**Owner:** Engineering Team

---

## 1. System Architecture Overview

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT LAYER                                   │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │  Next.js App  │  │ Website      │  │ MCP Clients  │  │ REST API   │  │
│  │  (Dashboard)  │  │ Widget SDK   │  │ (Claude Code,│  │ Consumers  │  │
│  │              │  │              │  │  Cursor)     │  │            │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └─────┬──────┘  │
│         │                  │                  │                │         │
└─────────┼──────────────────┼──────────────────┼────────────────┼─────────┘
          │                  │                  │                │
          ▼                  ▼                  ▼                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          API LAYER (Vercel)                              │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │                    Next.js API Routes                            │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │   │
│  │  │ Auth     │  │ Agents   │  │ Tasks    │  │ Billing        │  │   │
│  │  │ Middleware│  │ Routes   │  │ Routes   │  │ Routes         │  │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └────────────────┘  │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │   │
│  │  │ Workspace│  │ Webhook  │  │ API Key  │  │ Integration    │  │   │
│  │  │ Routes   │  │ Routes   │  │ Routes   │  │ Routes         │  │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │ Rate Limiter │  │ Zod          │  │ Error        │                  │
│  │ (Upstash)    │  │ Validation   │  │ Handler      │                  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
          │                                              │
          ▼                                              ▼
┌─────────────────────────────┐  ┌────────────────────────────────────────┐
│    WORKER LAYER              │  │    DATA LAYER                          │
│    (Railway / Fly.io)        │  │                                        │
│                              │  │  ┌──────────────┐  ┌──────────────┐  │
│  ┌────────────────────────┐  │  │  │ Neon         │  │ Upstash      │  │
│  │  Agent Execution       │  │  │  │ PostgreSQL   │  │ Redis        │  │
│  │  Workers               │  │  │  │              │  │              │  │
│  │  ┌──────────────────┐  │  │  │  │ • Users      │  │ • Task Queue │  │
│  │  │ BullMQ Worker    │  │  │  │  │ • Workspaces │  │ • Cache      │  │
│  │  │ Process          │  │  │  │  │ • Agents     │  │ • Rate Limits│  │
│  │  └──────────────────┘  │  │  │  │ • Tasks      │  │ • Sessions   │  │
│  │  ┌──────────────────┐  │  │  │  │ • Webhooks   │  │              │  │
│  │  │ Paperclip        │  │  │  │  │ • Billing    │  │              │  │
│  │  │ Engine Bridge    │  │  │  │  └──────────────┘  └──────────────┘  │
│  │  └──────────────────┘  │  │  │                                      │
│  └────────────────────────┘  │  └────────────────────────────────────────┘
│                              │
│  ┌────────────────────────┐  │
│  │  MCP Server Process    │  │
│  │  (Standalone)          │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │  WebSocket Server      │  │
│  │  (Widget connections)  │  │
│  └────────────────────────┘  │
└──────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       EXTERNAL SERVICES                                 │
│                                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │ Clerk    │  │ Stripe   │  │ Sentry   │  │ Resend   │  │ LLM     │ │
│  │ (Auth)   │  │ (Billing)│  │ (Errors) │  │ (Email)  │  │ APIs    │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **API Routes vs. Separate Backend** | Next.js API Routes | Single codebase, simplified deployment, user preference |
| **Worker Separation** | Railway/Fly.io | Vercel's 60s serverless timeout is insufficient for agent execution |
| **Task Queue** | BullMQ on Upstash Redis | Battle-tested, supports delayed jobs, retries, concurrency limits |
| **MCP as Standalone Process** | Separate Node.js process on Railway | MCP requires persistent connections (SSE); can't run on Vercel serverless |
| **Database** | Neon PostgreSQL | Serverless auto-scaling, branching for dev/staging, native Vercel integration |
| **Multi-tenancy** | Row-Level Security (RLS) | Database-enforced isolation; can't be bypassed by application bugs |

### 1.3 Data Flow: Task Execution

```
User/MCP Client                 API (Vercel)              Worker (Railway)           Database
      │                              │                          │                       │
      │  POST /api/v1/tasks          │                          │                       │
      │─────────────────────────────►│                          │                       │
      │                              │  Validate + Auth         │                       │
      │                              │  Check plan limits       │                       │
      │                              │─────────────────────────────────────────────────►│
      │                              │  INSERT task (queued)    │                       │
      │                              │◄─────────────────────────────────────────────────│
      │                              │                          │                       │
      │                              │  Enqueue to BullMQ      │                       │
      │                              │─────────────────────────►│                       │
      │  { taskId, status: queued }  │                          │                       │
      │◄─────────────────────────────│                          │                       │
      │                              │                          │                       │
      │                              │                          │  Dequeue task         │
      │                              │                          │──────────────────────►│
      │                              │                          │  UPDATE status=running│
      │                              │                          │◄─────────────────────│
      │                              │                          │                       │
      │                              │                          │  Execute via Paperclip│
      │                              │                          │  (LLM calls, tools)   │
      │                              │                          │                       │
      │                              │                          │  UPDATE status=done   │
      │                              │                          │──────────────────────►│
      │                              │                          │                       │
      │                              │                          │  Fire webhooks        │
      │                              │                          │  Publish Redis event  │
      │                              │                          │                       │
      │  GET /api/v1/tasks/:id       │                          │                       │
      │─────────────────────────────►│                          │                       │
      │                              │──────────────────────────────────────────────────►│
      │  { status: completed, ... }  │                          │                       │
      │◄─────────────────────────────│                          │                       │
```

---

## 2. API Specifications

### 2.1 API Design Principles

- **RESTful** with consistent resource naming (`/api/v1/{resource}`)
- **JSON** request/response bodies with `Content-Type: application/json`
- **Zod validation** on all inputs — request DTOs validated before handler logic
- **Consistent error format** across all endpoints (see Section 8)
- **Cursor-based pagination** for list endpoints (`?cursor=xxx&limit=50`)
- **Versioned** via URL prefix: `/api/v1/`

### 2.2 Authentication Endpoints

All auth is handled by Clerk. These are Clerk-managed routes:

| Method | Path | Description |
|---|---|---|
| — | `/sign-in` | Clerk-hosted sign-in (Google, GitHub OAuth) |
| — | `/sign-up` | Clerk-hosted sign-up |
| GET | `/api/v1/auth/me` | Get current user profile (from Clerk session) |

**API Key Authentication (for programmatic access):**

```
Authorization: Bearer ak_live_xxxxxxxxxxxxxxxxxxxx
```

API keys are validated via middleware. Each key is scoped to a workspace.

### 2.3 Agent Management Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/agents` | Create a new agent | Session / API Key |
| GET | `/api/v1/agents` | List agents in workspace | Session / API Key |
| GET | `/api/v1/agents/:id` | Get agent details | Session / API Key |
| PATCH | `/api/v1/agents/:id` | Update agent configuration | Session / API Key |
| DELETE | `/api/v1/agents/:id` | Soft-delete agent | Session / API Key |
| POST | `/api/v1/agents/:id/deploy` | Deploy agent (draft → deployed) | Session / API Key |
| POST | `/api/v1/agents/:id/pause` | Pause agent | Session / API Key |
| POST | `/api/v1/agents/:id/resume` | Resume paused agent | Session / API Key |
| GET | `/api/v1/agents/:id/logs` | Get execution logs | Session / API Key |
| GET | `/api/v1/agents/:id/metrics` | Get performance metrics | Session / API Key |

#### Create Agent Request DTO

```typescript
// POST /api/v1/agents
interface CreateAgentRequest {
  name: string;                    // 1-100 chars
  description?: string;            // max 500 chars
  templateId?: string;             // UUID of template to clone from
  config: {
    systemPrompt: string;          // max 10,000 chars
    model: 'claude-sonnet-4-6' | 'claude-haiku-4-5-20251001' | 'gpt-4o' | 'gpt-4o-mini';
    temperature?: number;          // 0-2, default 0.7
    maxTokens?: number;            // default 4096
    tools?: AgentTool[];           // external tools the agent can use
    retryPolicy?: {
      maxRetries: number;          // default 3
      backoffMultiplier: number;   // default 2
    };
    timeout?: number;              // seconds, default 300 (5 min)
    concurrency?: number;          // max parallel tasks, default 1
  };
}

interface AgentTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;  // JSON Schema
  endpoint?: string;                      // HTTP endpoint for tool execution
}
```

#### Agent Response DTO

```typescript
interface AgentResponse {
  id: string;                      // UUID
  workspaceId: string;
  name: string;
  description: string | null;
  status: 'draft' | 'deployed' | 'paused' | 'error';
  config: AgentConfig;
  templateId: string | null;
  version: number;
  stats: {
    totalTasks: number;
    successRate: number;
    avgDurationMs: number;
    tokensUsedToday: number;
  };
  createdAt: string;               // ISO 8601
  updatedAt: string;
  deployedAt: string | null;
}
```

### 2.4 Task Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/agents/:agentId/tasks` | Submit task to agent | Session / API Key |
| GET | `/api/v1/tasks` | List tasks (filtered) | Session / API Key |
| GET | `/api/v1/tasks/:taskId` | Get task status/result | Session / API Key |
| POST | `/api/v1/tasks/:taskId/cancel` | Cancel a running task | Session / API Key |

#### Submit Task Request DTO

```typescript
// POST /api/v1/agents/:agentId/tasks
interface SubmitTaskRequest {
  input: string | Record<string, unknown>;  // Task input (text or structured)
  priority?: 'low' | 'normal' | 'high';    // default: normal
  callbackUrl?: string;                      // Webhook URL for completion notification
  metadata?: Record<string, string>;         // Custom key-value pairs (max 10 keys)
}
```

#### Task Response DTO

```typescript
interface TaskResponse {
  id: string;                      // UUID
  agentId: string;
  workspaceId: string;
  status: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';
  input: string | Record<string, unknown>;
  output: string | Record<string, unknown> | null;
  error: {
    code: string;
    message: string;
  } | null;
  priority: 'low' | 'normal' | 'high';
  metadata: Record<string, string>;
  metrics: {
    queuedAt: string;
    startedAt: string | null;
    completedAt: string | null;
    durationMs: number | null;
    tokensUsed: number | null;
    modelCalls: number | null;
    toolCalls: number | null;
  };
  createdAt: string;
}
```

### 2.5 Workspace Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/workspaces` | Create workspace | Session |
| GET | `/api/v1/workspaces` | List user's workspaces | Session |
| GET | `/api/v1/workspaces/:id` | Get workspace details | Session / API Key |
| PATCH | `/api/v1/workspaces/:id` | Update workspace | Session (Owner/Admin) |
| POST | `/api/v1/workspaces/:id/members` | Invite member | Session (Owner/Admin) |
| GET | `/api/v1/workspaces/:id/members` | List members | Session / API Key |
| PATCH | `/api/v1/workspaces/:id/members/:userId` | Update member role | Session (Owner/Admin) |
| DELETE | `/api/v1/workspaces/:id/members/:userId` | Remove member | Session (Owner/Admin) |

### 2.6 API Key Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/api-keys` | Generate API key | Session |
| GET | `/api/v1/api-keys` | List API keys (masked) | Session |
| DELETE | `/api/v1/api-keys/:id` | Revoke API key | Session |

#### API Key Response DTO

```typescript
// Only returned on creation — key is never shown again
interface CreateApiKeyResponse {
  id: string;
  key: string;              // ak_live_xxxx — shown ONCE
  name: string;
  workspaceId: string;
  createdAt: string;
  expiresAt: string | null;
}

// Returned on list — key is masked
interface ApiKeyListItem {
  id: string;
  name: string;
  keyPrefix: string;        // ak_live_xxxx...
  workspaceId: string;
  lastUsedAt: string | null;
  createdAt: string;
  expiresAt: string | null;
}
```

### 2.7 Webhook Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/webhooks` | Register webhook | Session / API Key |
| GET | `/api/v1/webhooks` | List webhooks | Session / API Key |
| PATCH | `/api/v1/webhooks/:id` | Update webhook | Session / API Key |
| DELETE | `/api/v1/webhooks/:id` | Delete webhook | Session / API Key |
| GET | `/api/v1/webhooks/:id/deliveries` | View delivery history | Session / API Key |

#### Webhook Registration DTO

```typescript
interface CreateWebhookRequest {
  url: string;                        // HTTPS URL
  events: WebhookEvent[];             // Events to subscribe to
  description?: string;
}

type WebhookEvent =
  | 'task.completed'
  | 'task.failed'
  | 'agent.deployed'
  | 'agent.paused'
  | 'agent.error'
  | 'usage.threshold.80'
  | 'usage.threshold.90'
  | 'usage.threshold.100';
```

### 2.8 Billing Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| POST | `/api/v1/billing/checkout` | Create Stripe checkout session | Session |
| POST | `/api/v1/billing/portal` | Create Stripe customer portal URL | Session |
| GET | `/api/v1/billing/usage` | Get current billing period usage | Session / API Key |
| POST | `/api/v1/billing/webhooks` | Stripe webhook handler | Stripe Signature |

### 2.9 Template Endpoints

| Method | Path | Description | Auth |
|---|---|---|---|
| GET | `/api/v1/templates` | List available templates | Session / API Key |
| GET | `/api/v1/templates/:id` | Get template details | Session / API Key |

---

## 3. Database Schema Design

### 3.1 Core Tables

```sql
-- Users (synced from Clerk via webhook)
CREATE TABLE users (
  id            TEXT PRIMARY KEY,           -- Clerk user ID
  email         TEXT NOT NULL UNIQUE,
  name          TEXT,
  avatar_url    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Workspaces
CREATE TABLE workspaces (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,       -- URL-safe identifier
  owner_id      TEXT NOT NULL REFERENCES users(id),
  plan          TEXT NOT NULL DEFAULT 'free'
                CHECK (plan IN ('free', 'starter', 'pro', 'enterprise')),
  settings      JSONB NOT NULL DEFAULT '{}',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_workspaces_owner ON workspaces(owner_id);
CREATE UNIQUE INDEX idx_workspaces_slug ON workspaces(slug);

-- Workspace Members
CREATE TABLE workspace_members (
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role          TEXT NOT NULL DEFAULT 'member'
                CHECK (role IN ('owner', 'admin', 'member', 'viewer')),
  invited_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  accepted_at   TIMESTAMPTZ,
  PRIMARY KEY (workspace_id, user_id)
);

CREATE INDEX idx_wm_user ON workspace_members(user_id);

-- Agents
CREATE TABLE agents (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  description   TEXT,
  status        TEXT NOT NULL DEFAULT 'draft'
                CHECK (status IN ('draft', 'deployed', 'paused', 'error', 'deleted')),
  config        JSONB NOT NULL,             -- AgentConfig JSON
  template_id   UUID REFERENCES agent_templates(id),
  version       INTEGER NOT NULL DEFAULT 1,
  error_message TEXT,
  deployed_at   TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_agents_workspace ON agents(workspace_id);
CREATE INDEX idx_agents_status ON agents(workspace_id, status);

-- Agent Versions (history)
CREATE TABLE agent_versions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id      UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  version       INTEGER NOT NULL,
  config        JSONB NOT NULL,             -- Snapshot of config at this version
  created_by    TEXT NOT NULL REFERENCES users(id),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (agent_id, version)
);

-- Tasks
CREATE TABLE tasks (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id      UUID NOT NULL REFERENCES agents(id),
  workspace_id  UUID NOT NULL REFERENCES workspaces(id),
  status        TEXT NOT NULL DEFAULT 'queued'
                CHECK (status IN ('queued', 'running', 'completed', 'failed', 'cancelled')),
  priority      TEXT NOT NULL DEFAULT 'normal'
                CHECK (priority IN ('low', 'normal', 'high')),
  input         JSONB NOT NULL,
  output        JSONB,
  error_code    TEXT,
  error_message TEXT,
  metadata      JSONB NOT NULL DEFAULT '{}',
  callback_url  TEXT,
  tokens_used   INTEGER,
  model_calls   INTEGER,
  tool_calls    INTEGER,
  duration_ms   INTEGER,
  queued_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  started_at    TIMESTAMPTZ,
  completed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tasks_agent ON tasks(agent_id);
CREATE INDEX idx_tasks_workspace ON tasks(workspace_id);
CREATE INDEX idx_tasks_status ON tasks(workspace_id, status);
CREATE INDEX idx_tasks_created ON tasks(workspace_id, created_at DESC);

-- API Keys
CREATE TABLE api_keys (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  key_hash      TEXT NOT NULL,              -- bcrypt hash
  key_prefix    TEXT NOT NULL,              -- ak_live_xxxx (first 12 chars)
  created_by    TEXT NOT NULL REFERENCES users(id),
  last_used_at  TIMESTAMPTZ,
  expires_at    TIMESTAMPTZ,
  revoked_at    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_api_keys_workspace ON api_keys(workspace_id);
CREATE INDEX idx_api_keys_prefix ON api_keys(key_prefix);

-- Webhooks
CREATE TABLE webhooks (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  url           TEXT NOT NULL,
  events        TEXT[] NOT NULL,            -- Array of event types
  description   TEXT,
  secret_hash   TEXT NOT NULL,              -- HMAC signing secret (hashed)
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  failure_count INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_webhooks_workspace ON webhooks(workspace_id);

-- Webhook Deliveries
CREATE TABLE webhook_deliveries (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  webhook_id    UUID NOT NULL REFERENCES webhooks(id) ON DELETE CASCADE,
  event_type    TEXT NOT NULL,
  payload       JSONB NOT NULL,
  status_code   INTEGER,
  response_body TEXT,
  attempt       INTEGER NOT NULL DEFAULT 1,
  delivered_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_wd_webhook ON webhook_deliveries(webhook_id);
CREATE INDEX idx_wd_created ON webhook_deliveries(created_at DESC);
```

### 3.2 Billing Tables

```sql
-- Subscriptions (synced from Stripe via webhook)
CREATE TABLE subscriptions (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id            UUID NOT NULL UNIQUE REFERENCES workspaces(id),
  stripe_customer_id      TEXT NOT NULL,
  stripe_subscription_id  TEXT UNIQUE,
  plan                    TEXT NOT NULL DEFAULT 'free',
  status                  TEXT NOT NULL DEFAULT 'active'
                          CHECK (status IN ('active', 'past_due', 'cancelled', 'trialing')),
  current_period_start    TIMESTAMPTZ,
  current_period_end      TIMESTAMPTZ,
  cancel_at               TIMESTAMPTZ,
  created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sub_stripe ON subscriptions(stripe_customer_id);

-- Usage Records (aggregated per billing period)
CREATE TABLE usage_records (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID NOT NULL REFERENCES workspaces(id),
  period_start    DATE NOT NULL,
  period_end      DATE NOT NULL,
  agent_count     INTEGER NOT NULL DEFAULT 0,
  task_count      INTEGER NOT NULL DEFAULT 0,
  tokens_used     BIGINT NOT NULL DEFAULT 0,
  cost_cents      INTEGER NOT NULL DEFAULT 0,     -- Cost in cents
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (workspace_id, period_start)
);
```

### 3.3 Integration Tables

```sql
-- MCP Sessions (tracking active connections)
CREATE TABLE mcp_sessions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID NOT NULL REFERENCES workspaces(id),
  client_info   JSONB,                      -- Client name, version
  connected_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_heartbeat TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  disconnected_at TIMESTAMPTZ,
  status        TEXT NOT NULL DEFAULT 'connected'
                CHECK (status IN ('connected', 'disconnected'))
);

CREATE INDEX idx_mcp_workspace ON mcp_sessions(workspace_id);

-- Agent Templates
CREATE TABLE agent_templates (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  description   TEXT NOT NULL,
  category      TEXT NOT NULL,              -- 'customer-support', 'data-extraction', etc.
  config        JSONB NOT NULL,
  icon          TEXT,                       -- Emoji or icon name
  is_public     BOOLEAN NOT NULL DEFAULT TRUE,
  created_by    TEXT REFERENCES users(id),
  usage_count   INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_templates_category ON agent_templates(category);
CREATE INDEX idx_templates_public ON agent_templates(is_public) WHERE is_public = TRUE;
```

### 3.4 Row-Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhooks ENABLE ROW LEVEL SECURITY;

-- Workspace access: user must be a member
CREATE POLICY workspace_access ON workspaces
  USING (id IN (
    SELECT workspace_id FROM workspace_members
    WHERE user_id = current_setting('app.current_user_id')
  ));

-- Agent access: user must be member of agent's workspace
CREATE POLICY agent_access ON agents
  USING (workspace_id IN (
    SELECT workspace_id FROM workspace_members
    WHERE user_id = current_setting('app.current_user_id')
  ));

-- Task access: same pattern
CREATE POLICY task_access ON tasks
  USING (workspace_id IN (
    SELECT workspace_id FROM workspace_members
    WHERE user_id = current_setting('app.current_user_id')
  ));

-- API Key access: same pattern
CREATE POLICY api_key_access ON api_keys
  USING (workspace_id IN (
    SELECT workspace_id FROM workspace_members
    WHERE user_id = current_setting('app.current_user_id')
  ));
```

---

## 4. Authentication & Authorization

### 4.1 Authentication Flow

```
┌──────────┐     ┌───────────┐     ┌──────────────┐     ┌──────────┐
│  Browser  │────►│  Clerk    │────►│  OAuth       │────►│  Google/  │
│           │◄────│  Component│◄────│  Callback    │◄────│  GitHub   │
└──────────┘     └───────────┘     └──────────────┘     └──────────┘
     │
     │  Session cookie set by Clerk
     ▼
┌──────────────────────────────────────┐
│  Next.js API Routes                   │
│  ┌────────────────────────────────┐  │
│  │  Clerk Middleware               │  │
│  │  - Validates session cookie     │  │
│  │  - OR validates API key header  │  │
│  │  - Sets req.auth.userId         │  │
│  │  - Sets req.auth.workspaceId    │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

### 4.2 Authorization Model — RBAC Permission Matrix

| Action | Owner | Admin | Member | Viewer |
|---|---|---|---|---|
| View workspace | Yes | Yes | Yes | Yes |
| View agents & tasks | Yes | Yes | Yes | Yes |
| Create/edit agents | Yes | Yes | Yes | No |
| Deploy/pause agents | Yes | Yes | No | No |
| Delete agents | Yes | Yes | No | No |
| Submit tasks | Yes | Yes | Yes | No |
| Manage team members | Yes | Yes | No | No |
| Manage billing | Yes | No | No | No |
| Delete workspace | Yes | No | No | No |
| Generate API keys | Yes | Yes | No | No |
| Manage webhooks | Yes | Yes | Yes | No |

### 4.3 API Key Authentication

```typescript
// Middleware for API key validation
async function validateApiKey(req: NextRequest): Promise<AuthContext | null> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ak_')) return null;

  const key = authHeader.replace('Bearer ', '');
  const prefix = key.substring(0, 12);

  // Find by prefix, then verify full key hash
  const apiKey = await db.query(
    'SELECT * FROM api_keys WHERE key_prefix = $1 AND revoked_at IS NULL',
    [prefix]
  );

  if (!apiKey || !await bcrypt.compare(key, apiKey.key_hash)) return null;
  if (apiKey.expires_at && apiKey.expires_at < new Date()) return null;

  // Update last_used_at (fire-and-forget)
  db.query('UPDATE api_keys SET last_used_at = NOW() WHERE id = $1', [apiKey.id]);

  return {
    userId: apiKey.created_by,
    workspaceId: apiKey.workspace_id,
    authMethod: 'api_key',
  };
}
```

### 4.4 Rate Limiting

| Plan | API Requests | Task Submissions | MCP Tool Calls |
|---|---|---|---|
| Free | 60/min | 10/min | 30/min |
| Starter | 300/min | 60/min | 60/min |
| Pro | 1000/min | 200/min | 120/min |
| Enterprise | Custom | Custom | Custom |

Implementation: Upstash Redis with sliding window algorithm.

```typescript
// Rate limit middleware using Upstash Ratelimit
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(60, '1 m'),  // Free tier default
  analytics: true,
});
```

---

## 5. Agent Lifecycle Management

### 5.1 Agent State Machine

```
                    ┌─────────────┐
                    │             │
            ┌──────►   DRAFT     │◄──────────────────────────┐
            │       │             │                            │
            │       └──────┬──────┘                            │
            │              │                                   │
            │              │ deploy                            │ reconfigure
            │              ▼                                   │
            │       ┌─────────────┐                     ┌──────┴──────┐
            │       │             │                     │             │
            │       │  DEPLOYED   │────────────────────►│   ERROR     │
            │       │             │     error            │             │
            │       └──────┬──────┘                     └─────────────┘
            │              │
            │              │ pause          resume
            │              ▼               ┌──────┐
            │       ┌─────────────┐        │      │
            │       │             │◄───────┘      │
     delete │       │   PAUSED    │───────────────┘
            │       │             │
            │       └──────┬──────┘
            │              │
            │              │ delete
            ▼              ▼
      ┌─────────────────────────┐
      │                         │
      │       DELETED           │  (soft delete, 30-day retention)
      │                         │
      └─────────────────────────┘
```

### 5.2 Agent Configuration Schema

```typescript
interface AgentConfig {
  // Core settings
  systemPrompt: string;
  model: SupportedModel;
  temperature: number;
  maxTokens: number;

  // Execution settings
  tools: AgentTool[];
  retryPolicy: {
    maxRetries: number;
    backoffMultiplier: number;
    initialDelayMs: number;
  };
  timeout: number;              // seconds
  concurrency: number;          // max parallel tasks

  // Cost controls
  budget?: {
    maxTokensPerDay: number;
    maxTokensPerMonth: number;
    maxCostPerTaskCents: number;
  };

  // Memory settings
  memory?: {
    enabled: boolean;
    contextWindow: number;      // number of previous messages to include
    persistAcrossTasks: boolean;
  };
}

type SupportedModel =
  | 'claude-sonnet-4-6'
  | 'claude-haiku-4-5-20251001'
  | 'claude-opus-4-6'
  | 'gpt-4o'
  | 'gpt-4o-mini'
  | 'gpt-4.1';
```

### 5.3 Task Execution Flow (Worker)

```typescript
// Worker process (runs on Railway/Fly.io)
import { Worker } from 'bullmq';

const worker = new Worker('agent-tasks', async (job) => {
  const { taskId, agentId, workspaceId, input } = job.data;

  // 1. Update task status to 'running'
  await db.query(
    'UPDATE tasks SET status = $1, started_at = NOW() WHERE id = $2',
    ['running', taskId]
  );

  // 2. Load agent configuration
  const agent = await db.query(
    'SELECT * FROM agents WHERE id = $1',
    [agentId]
  );

  // 3. Check budget limits
  const usage = await checkBudgetLimits(workspaceId, agent.config.budget);
  if (usage.exceeded) {
    throw new BudgetExceededError(usage.reason);
  }

  // 4. Execute via Paperclip engine bridge
  const result = await paperclipBridge.executeTask({
    agentConfig: agent.config,
    input,
    timeout: agent.config.timeout * 1000,
  });

  // 5. Store result
  await db.query(
    `UPDATE tasks SET
      status = 'completed',
      output = $1,
      tokens_used = $2,
      model_calls = $3,
      tool_calls = $4,
      duration_ms = $5,
      completed_at = NOW()
    WHERE id = $6`,
    [result.output, result.tokensUsed, result.modelCalls,
     result.toolCalls, result.durationMs, taskId]
  );

  // 6. Update usage records
  await incrementUsage(workspaceId, result.tokensUsed);

  // 7. Fire webhooks
  await fireWebhooks(workspaceId, 'task.completed', {
    taskId, agentId, output: result.output
  });

  // 8. Publish Redis event (for real-time dashboard updates)
  await redis.publish(`workspace:${workspaceId}:tasks`, JSON.stringify({
    type: 'task.completed', taskId
  }));

  return result;
}, {
  connection: redisConnection,
  concurrency: 10,               // Process up to 10 tasks simultaneously
  limiter: {
    max: 100,                     // Max 100 jobs per minute
    duration: 60000,
  },
});

// Error handling with retry
worker.on('failed', async (job, err) => {
  if (job && job.attemptsMade >= job.opts.attempts!) {
    // Max retries exceeded — mark as failed
    await db.query(
      `UPDATE tasks SET
        status = 'failed',
        error_code = $1,
        error_message = $2,
        completed_at = NOW()
      WHERE id = $3`,
      [err.code || 'EXECUTION_ERROR', err.message, job.data.taskId]
    );

    await fireWebhooks(job.data.workspaceId, 'task.failed', {
      taskId: job.data.taskId,
      error: { code: err.code, message: err.message }
    });
  }
});
```

### 5.4 Long-Running Task Architecture

```
┌──────────────────────────────────────────────────────────┐
│  Vercel (API Layer)                                       │
│                                                           │
│  POST /api/v1/tasks                                       │
│  ┌─────────────────┐                                     │
│  │ 1. Validate     │──► Response: { taskId, status }     │
│  │ 2. Insert DB    │    (returns immediately, < 500ms)   │
│  │ 3. Enqueue      │                                     │
│  └────────┬────────┘                                     │
└───────────┼──────────────────────────────────────────────┘
            │ Redis (BullMQ)
            ▼
┌──────────────────────────────────────────────────────────┐
│  Railway (Worker Layer)                                   │
│                                                           │
│  ┌─────────────────────────────────────────────────┐     │
│  │  BullMQ Worker Process                           │     │
│  │                                                   │     │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐         │     │
│  │  │ Task 1  │  │ Task 2  │  │ Task 3  │  ...     │     │
│  │  │ (Agent) │  │ (Agent) │  │ (Agent) │         │     │
│  │  └─────────┘  └─────────┘  └─────────┘         │     │
│  │                                                   │     │
│  │  Concurrency: up to 10 parallel tasks             │     │
│  │  Timeout: up to 10 minutes per task               │     │
│  └─────────────────────────────────────────────────┘     │
│                                                           │
│  Real-time updates via Redis pub/sub                     │
└──────────────────────────────────────────────────────────┘
            │
            ▼
┌──────────────────────────────────────────────────────────┐
│  Client Polling / SSE                                     │
│                                                           │
│  Option A: Poll GET /api/v1/tasks/:id every 2-5 seconds  │
│  Option B: SSE stream at /api/v1/tasks/:id/stream        │
│  Option C: Webhook callback to callbackUrl               │
└──────────────────────────────────────────────────────────┘
```

---

## 6. MCP Server Specification

### 6.1 Overview

AgentHub exposes deployed agents as MCP tools, allowing any MCP-compatible client (Claude Code, Cursor, Windsurf, etc.) to invoke agents directly.

### 6.2 MCP Server Implementation

```typescript
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'agenthub',
  version: '1.0.0',
  capabilities: {
    tools: {},
    resources: {},
  },
});

// Dynamic tool registration from deployed agents
async function registerAgentTools(workspaceId: string) {
  const agents = await db.query(
    "SELECT * FROM agents WHERE workspace_id = $1 AND status = 'deployed'",
    [workspaceId]
  );

  for (const agent of agents) {
    server.tool(
      `agent_${agent.id}`,
      agent.description || `Execute task with ${agent.name}`,
      {
        input: z.string().describe('The task input or instruction for the agent'),
        priority: z.enum(['low', 'normal', 'high']).optional()
          .describe('Task priority level'),
      },
      async ({ input, priority }) => {
        // Submit task via the same execution pipeline
        const task = await submitTask({
          agentId: agent.id,
          workspaceId,
          input,
          priority: priority || 'normal',
        });

        // Wait for completion (with timeout)
        const result = await waitForTaskCompletion(task.id, agent.config.timeout);

        return {
          content: [{
            type: 'text',
            text: typeof result.output === 'string'
              ? result.output
              : JSON.stringify(result.output, null, 2),
          }],
        };
      }
    );
  }
}

// Start server with appropriate transport
async function startServer() {
  const transport = process.env.MCP_TRANSPORT === 'sse'
    ? new SSEServerTransport('/mcp', express())
    : new StdioServerTransport();

  await server.connect(transport);
}
```

### 6.3 MCP Authentication

```typescript
// MCP config includes API key for authentication
// The server validates the key before registering tools

async function authenticateMcpConnection(apiKey: string): Promise<string> {
  const prefix = apiKey.substring(0, 12);
  const keyRecord = await db.query(
    'SELECT * FROM api_keys WHERE key_prefix = $1 AND revoked_at IS NULL',
    [prefix]
  );

  if (!keyRecord || !await bcrypt.compare(apiKey, keyRecord.key_hash)) {
    throw new Error('Invalid API key');
  }

  return keyRecord.workspace_id;
}
```

### 6.4 MCP Configuration Examples

#### Claude Code (`~/.claude/claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server"],
      "env": {
        "AGENTHUB_API_KEY": "ak_live_xxxxxxxxxxxxxxxxxxxx",
        "AGENTHUB_WORKSPACE": "my-workspace"
      }
    }
  }
}
```

#### Remote MCP (SSE transport)

```json
{
  "mcpServers": {
    "agenthub": {
      "url": "https://mcp.agenthub.ai/my-workspace/sse",
      "headers": {
        "Authorization": "Bearer ak_live_xxxxxxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

#### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "agenthub": {
      "command": "npx",
      "args": ["-y", "@agenthub/mcp-server"],
      "env": {
        "AGENTHUB_API_KEY": "ak_live_xxxxxxxxxxxxxxxxxxxx",
        "AGENTHUB_WORKSPACE": "my-workspace"
      }
    }
  }
}
```

---

## 7. Integration Specifications

### 7.1 OpenClaw Integration

#### Import Flow

```
OpenClaw Agent Definition (JSON)
        │
        ▼
┌─────────────────────────┐
│  POST /api/v1/agents/   │
│  import/openclaw         │
│                         │
│  1. Parse OpenClaw JSON │
│  2. Map fields to       │
│     AgentConfig          │
│  3. Create agent (draft)│
│  4. Return agent ID     │
└─────────────────────────┘
```

#### Field Mapping

| OpenClaw Field | AgentHub Field |
|---|---|
| `name` | `name` |
| `description` | `description` |
| `system_prompt` | `config.systemPrompt` |
| `model` | `config.model` (mapped to supported models) |
| `tools[]` | `config.tools[]` (mapped to AgentTool format) |
| `memory.enabled` | `config.memory.enabled` |

### 7.2 GPT Actions (ChatGPT Custom Actions)

Auto-generate OpenAPI spec per workspace:

```
GET /api/v1/openapi/{workspace_slug}
```

Returns a valid OpenAPI 3.1 spec where each deployed agent is an endpoint:

```yaml
openapi: 3.1.0
info:
  title: AgentHub - {workspace_name}
  version: 1.0.0
paths:
  /agents/{agent_id}/execute:
    post:
      operationId: execute_{agent_name}
      summary: {agent_description}
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                input:
                  type: string
      responses:
        '200':
          description: Task result
```

OAuth 2.0 flow for GPT Actions auth:

| Endpoint | URL |
|---|---|
| Authorization | `https://agenthub.ai/api/v1/oauth/authorize` |
| Token | `https://agenthub.ai/api/v1/oauth/token` |
| Scopes | `agents:read`, `agents:execute`, `tasks:read` |

### 7.3 Website Widget

#### Embed via Script Tag

```html
<script
  src="https://widget.agenthub.ai/v1/widget.js"
  data-agent-id="agent_xxxx"
  data-token="wt_xxxx"
  data-theme="light"
  data-position="bottom-right"
  data-greeting="Hi! How can I help you today?"
  async
></script>
```

#### React Component

```bash
npm install @agenthub/react-widget
```

```tsx
import { AgentHubWidget } from '@agenthub/react-widget';

export function Support() {
  return (
    <AgentHubWidget
      agentId="agent_xxxx"
      token="wt_xxxx"
      theme="dark"
      position="bottom-right"
      greeting="Hi! How can I help?"
      onMessage={(msg) => console.log('User:', msg)}
      onResponse={(res) => console.log('Agent:', res)}
    />
  );
}
```

#### Widget Communication Protocol

```
Widget (Browser)              WebSocket Server (Railway)
    │                               │
    │  ws://ws.agenthub.ai          │
    │  + token in query params      │
    │──────────────────────────────►│
    │                               │  Validate embed token
    │                               │  Check domain allowlist
    │  { type: 'connected' }       │
    │◄──────────────────────────────│
    │                               │
    │  { type: 'user_message',     │
    │    payload: 'Hello' }        │
    │──────────────────────────────►│
    │                               │  Submit task to agent
    │  { type: 'agent_thinking' }  │
    │◄──────────────────────────────│
    │                               │
    │  { type: 'agent_response',   │
    │    payload: '...' }          │
    │◄──────────────────────────────│
    │                               │
    │  { type: 'session_end' }     │
    │◄──────────────────────────────│
```

### 7.4 Webhook Delivery

#### Payload Format

```json
{
  "id": "evt_xxxxxxxxxxxx",
  "type": "task.completed",
  "timestamp": "2026-03-27T10:30:00Z",
  "workspace_id": "ws_xxxx",
  "data": {
    "task_id": "task_xxxx",
    "agent_id": "agent_xxxx",
    "status": "completed",
    "output": "...",
    "duration_ms": 3456,
    "tokens_used": 1250
  }
}
```

#### Webhook Security

```typescript
// Signing webhook payloads
import crypto from 'crypto';

function signWebhookPayload(payload: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
}

// Verification (customer-side)
function verifyWebhook(payload: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  );
}
```

#### Retry Policy

| Attempt | Delay | Timeout |
|---|---|---|
| 1 | Immediate | 10 seconds |
| 2 | 1 minute | 10 seconds |
| 3 | 5 minutes | 10 seconds |
| 4 | 30 minutes | 10 seconds |

After 4 failed attempts: webhook marked as failing. After 7 consecutive failures across different events: webhook automatically disabled with email notification to workspace owner.

---

## 8. Error Handling & Monitoring

### 8.1 Unified Error Response Format

All API errors follow this format:

```typescript
interface ApiError {
  error: {
    code: string;             // Machine-readable error code
    message: string;          // Human-readable message
    details?: unknown;        // Additional context (validation errors, etc.)
    requestId: string;        // Unique request ID for support
  };
}
```

### 8.2 Error Codes

| HTTP Status | Code | Description |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Request body failed Zod validation |
| 400 | `INVALID_INPUT` | Input doesn't meet business rules |
| 401 | `UNAUTHORIZED` | Missing or invalid authentication |
| 403 | `FORBIDDEN` | Insufficient permissions for this action |
| 404 | `NOT_FOUND` | Resource doesn't exist or not accessible |
| 409 | `CONFLICT` | Resource state doesn't allow this action (e.g., deploying a deleted agent) |
| 429 | `RATE_LIMITED` | Too many requests |
| 402 | `PLAN_LIMIT_EXCEEDED` | Plan limits reached (agents, tasks, etc.) |
| 402 | `BUDGET_EXCEEDED` | Agent budget limit reached |
| 500 | `INTERNAL_ERROR` | Unexpected server error |
| 502 | `AGENT_EXECUTION_ERROR` | Agent failed during task execution |
| 504 | `AGENT_TIMEOUT` | Agent task exceeded timeout |

### 8.3 Logging Strategy

```typescript
// Structured JSON logging
interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  requestId: string;
  workspaceId?: string;
  agentId?: string;
  taskId?: string;
  userId?: string;
  durationMs?: number;
  error?: {
    code: string;
    message: string;
    stack?: string;
  };
  timestamp: string;
}
```

### 8.4 Monitoring Stack

| Tool | Purpose | Key Metrics |
|---|---|---|
| **Sentry** | Error tracking, performance monitoring | Error rate, p95 latency, crash-free sessions |
| **Vercel Analytics** | Web vitals, page performance | LCP, FID, CLS, TTFB |
| **BetterStack** | Uptime monitoring, log aggregation | API uptime, response time, error trends |
| **Upstash Redis Analytics** | Queue metrics | Queue depth, processing rate, failed jobs |

### 8.5 Health Check Endpoint

```typescript
// GET /api/v1/health
interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  checks: {
    database: 'up' | 'down';
    redis: 'up' | 'down';
    workers: 'up' | 'down';
    mcp: 'up' | 'down';
  };
  timestamp: string;
}
```

---

## 9. Security Requirements

### 9.1 Data Security

| Requirement | Implementation |
|---|---|
| Encryption at rest | Neon PostgreSQL default encryption (AES-256) |
| Encryption in transit | TLS 1.3 enforced on all endpoints |
| PII handling | Agent inputs/outputs may contain PII; data retention configurable per workspace |
| Data retention | Soft-deleted data purged after 30 days; task logs retained per plan (Free: 7 days, Starter: 30 days, Pro: 90 days, Enterprise: custom) |
| Backups | Neon automated daily backups with 30-day retention |

### 9.2 Application Security

| Threat | Mitigation |
|---|---|
| SQL Injection | Parameterized queries via ORM (Drizzle); never concatenate user input into SQL |
| XSS | React's default escaping; Content-Security-Policy headers; sanitized outputs in widget |
| CSRF | SameSite=Strict cookies; Clerk handles CSRF for session auth |
| API Key Exposure | Keys shown once on creation; stored as bcrypt hashes; prefix-based lookup |
| Webhook Replay | HMAC-SHA256 signatures with timestamp; reject payloads older than 5 minutes |
| Rate Limiting | Upstash Ratelimit at edge; per-plan limits; sliding window algorithm |
| Dependency Vulnerabilities | Dependabot for automated dependency updates; npm audit in CI |

### 9.3 Infrastructure Security

| Area | Implementation |
|---|---|
| Environment variables | Vercel encrypted env vars; Railway encrypted env vars; never committed to git |
| Secret rotation | API keys rotatable by users; webhook secrets rotatable; database credentials rotated quarterly |
| Access control | Principle of least privilege; Railway/Vercel team access limited to founders |
| Audit logging | All agent config changes logged with user ID and timestamp; immutable task execution logs |

---

## Appendix A: Technology Stack Summary

| Category | Technology | Version | Purpose |
|---|---|---|---|
| Framework | Next.js | 15.x | Frontend + API Routes |
| Language | TypeScript | 5.x | Type safety |
| Database | Neon PostgreSQL | 16.x | Primary data store |
| ORM | Drizzle ORM | Latest | Type-safe SQL queries |
| Cache/Queue | Upstash Redis | — | Caching, rate limiting, BullMQ |
| Task Queue | BullMQ | 5.x | Background job processing |
| Auth | Clerk | Latest | Authentication, user management |
| Payments | Stripe | Latest | Subscriptions, usage billing |
| MCP SDK | @modelcontextprotocol/sdk | Latest | MCP server implementation |
| Agent Engine | Paperclip | Latest | Agent orchestration |
| Validation | Zod | 3.x | Runtime schema validation |
| Email | Resend | Latest | Transactional emails |
| Monitoring | Sentry | Latest | Error tracking |
| UI | Tailwind CSS + shadcn/ui | Latest | Component library |
| Deployment | Vercel + Railway | — | Frontend/API + Workers |

---

## Appendix B: Document History

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-03-27 | Engineering Team | Initial FRD |
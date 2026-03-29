# AgentHub — Go-to-Market Strategy

**Version:** 1.0
**Date:** 2026-03-27
**Status:** Draft
**Owner:** Growth Team

---

## 1. Positioning & Messaging

### 1.1 Positioning Statement

> AgentHub is the deployment platform for AI agent teams. Built on open-source Paperclip, it gives SMBs and developers the same agent orchestration capabilities that enterprises pay $100K+ for — starting free.

### 1.2 Tagline Options (A/B Test on Launch)

| Option | Angle | Best For |
|---|---|---|
| **"Deploy AI agent teams in minutes, not months"** | Speed/simplicity | Product Hunt, landing page |
| **"The Vercel for AI Agents"** | Developer analogy | Hacker News, Twitter/X |
| **"Agent orchestration for the rest of us"** | Accessibility | LinkedIn, broader audience |
| **"Your agents. Your platform. Your rules."** | Control/ownership | Open-source community |

### 1.3 Value Propositions by Persona

| Persona | Message | Supporting Proof |
|---|---|---|
| **Developer (Dana)** | "Ship AI agents with an API call. No infra to manage." | REST API, MCP server, TypeScript SDK, <5 min to first agent |
| **Product Manager (Pete)** | "Turn any workflow into an AI agent — no code required." | Templates, visual dashboard, Zapier/Make integration |
| **Agency (Alex)** | "White-label AI agents for every client." | Multi-workspace, client isolation, branded widget, team permissions |
| **Experimenter (Sam)** | "Free tier. No credit card. Deploy your first agent in 5 minutes." | Generous free tier (1 agent, 100 tasks/mo), MCP included |

### 1.4 Key Messaging Pillars

1. **Open-Core Trust:** "Built on Paperclip (35K+ GitHub stars). No vendor lock-in. Self-host anytime."
2. **MCP-Native:** "The only platform where your agents work directly in Claude Code, Cursor, and 20+ AI tools."
3. **Cost Transparency:** "Per-agent budgets. Usage dashboards. Know exactly what each agent costs."
4. **Ship Fast:** "Pre-built templates. Deploy in 5 minutes. Focus on your product, not infrastructure."

### 1.5 Messaging Framework: Problem → Agitation → Solution

**Problem:**
AI agents are transforming businesses, but deploying them is still painfully hard. You need task queues, state management, cost controls, monitoring, and multi-agent coordination — that's 3-6 months of engineering before you can ship a single agent.

**Agitation:**
Meanwhile, Salesforce charges $2/conversation. ServiceNow costs $100K+/year. Your competitors are shipping AI features while you're still building infrastructure. Every week spent on agent plumbing is a week not spent on your actual product.

**Solution:**
AgentHub deploys your first AI agent in 5 minutes. Pre-built templates, managed infrastructure, built-in cost controls, and universal connectivity (MCP, REST API, ChatGPT, website widget). Start free, scale to thousands of agents. Built on Paperclip (open-source, 35K+ stars) — no vendor lock-in, ever.

---

## 2. Target Audience / ICP

### 2.1 Primary ICP: Technical Founders & Developers at Startups

| Attribute | Detail |
|---|---|
| **Company Size** | 1-50 employees |
| **Role** | CTO, Technical Founder, Senior Developer, DevOps |
| **Industry** | SaaS, AI/ML, Developer Tools, E-commerce |
| **Current Stack** | LangChain, CrewAI, custom Python/TS scripts, various LLM APIs |
| **Budget** | $49-149/mo for developer tools |
| **Pain** | Building agent infrastructure from scratch; maintaining custom orchestration code |
| **Buying Trigger** | Needs to ship AI-powered features but can't afford 3-6 months of infra work |
| **Where They Hang Out** | GitHub, Hacker News, Twitter/X, Discord, Dev.to, Reddit (r/artificial, r/SaaS) |

### 2.2 Secondary ICPs

**Digital Agencies:**
- Building AI solutions for multiple clients
- Need multi-tenant, white-label capabilities
- Higher budget ($500+/mo)
- Found through: agency directories, partnership outreach, LinkedIn

**SMB Product Teams:**
- Non-technical PMs wanting to add AI capabilities
- Using Zapier/Make for automation already
- Budget: $149-299/mo
- Found through: Product Hunt, LinkedIn, industry newsletters

**Indie Hackers / Solopreneurs:**
- Experimenting with AI agents for new product ideas
- Near-zero budget initially
- Found through: YouTube, Reddit, Product Hunt, free tier word-of-mouth

### 2.3 Anti-Personas (Who NOT to Target)

| Anti-Persona | Why Not | Redirect |
|---|---|---|
| Large Enterprises (500+) | Long sales cycles, procurement, security audits we can't support yet | "Enterprise plan coming soon" waitlist |
| Pure Non-Technical Users | Product requires some technical understanding early on | Recommend partner agencies |
| Hobbyists with No Product Intent | Consume free tier resources without conversion potential | Generous but bounded free tier |

---

## 3. Launch Plan

### 3.1 Pre-Launch Phase (T-60 to T-0)

#### Week 1-2: Foundation

- [ ] **Landing page** live at agenthub.ai
  - Hero: "Deploy AI agent teams in minutes, not months"
  - Animated demo GIF showing agent deployment flow
  - Feature highlights with icons
  - Pricing preview
  - Waitlist form (email capture)
  - Social proof placeholder (will add beta testimonials)
  - Stack: Next.js on Vercel, simple email capture to Resend list

- [ ] **Social accounts** created
  - Twitter/X: @AgentHubAI
  - GitHub: github.com/agenthub
  - Discord: discord.gg/agenthub
  - YouTube: @AgentHubAI

- [ ] **"Building in Public" series** begins
  - Twitter/X thread #1: "We're building the Vercel for AI Agents. Here's why."
  - Blog post #1: "Why Agent Orchestration Shouldn't Cost $100K"
  - Blog post #2: "What We Learned Building on Paperclip"

#### Week 2-4: Community Seeding

- [ ] **Discord community** launched (invite-only)
  - Channels: #general, #feedback, #showcase, #integrations, #help
  - Post in relevant communities about beta access
  - Target: 100 Discord members

- [ ] **Content cadence** established
  - 2x Twitter/X threads per week (technical insights, behind-the-scenes)
  - 1x blog post per week
  - Daily Twitter/X engagement (reply to AI/agent discussions)

- [ ] **Developer outreach**
  - DM 50 developers who've tweeted about agent orchestration pain
  - Reach out to 20 AI/ML newsletter authors
  - Contact 10 YouTube creators in the AI space

#### Week 4-6: Private Beta

- [ ] **Private beta** launched with 50 hand-picked users
  - Mix of personas: 60% developers, 20% PMs, 20% agency owners
  - Weekly 30-min feedback calls with 10 most active users
  - Dedicated #beta-feedback Discord channel
  - In-app feedback widget

- [ ] **Key metrics tracked from day 1:**
  - Time to First Agent (TTFA)
  - Activation rate (% who deploy an agent)
  - Feature usage (which templates, which integrations)
  - NPS score (weekly survey)

#### Week 6-8: Beta Expansion

- [ ] **Beta expanded** to 200 users
  - Open waitlist to 200 users (prioritize based on ICP fit)
  - Case study development (2-3 beta success stories)
  - Documentation polish (docs.agenthub.ai)
  - 3+ video tutorials published on YouTube

- [ ] **Launch prep:**
  - Product Hunt assets designed (logo, screenshots, GIF)
  - Hacker News Show HN post drafted
  - Twitter/X launch thread written (15+ tweets)
  - Launch email sequence prepared
  - Press/media outreach list compiled

### 3.2 Launch Day (T-0)

**Target: Tuesday (historically best PH launch day)**

#### Product Hunt Launch

| Time | Action |
|---|---|
| 12:01 AM PT | Product Hunt listing goes live |
| 12:15 AM PT | Maker's comment posted (personal story + why we built this) |
| 6:00 AM PT | Email blast to waitlist: "We're live on Product Hunt!" |
| 7:00 AM PT | Twitter/X launch thread published |
| 8:00 AM PT | Hacker News "Show HN" post |
| All Day | Respond to EVERY Product Hunt comment within 30 minutes |
| All Day | Engage with all Twitter/X mentions |
| All Day | Post in Discord: real-time launch updates |
| 6:00 PM PT | Blog post: "Launch Day Recap" (metrics, feedback, next steps) |

#### Product Hunt Listing

```
Name: AgentHub
Tagline: Deploy AI agent teams in minutes, not months
Description: Open-core platform for deploying, orchestrating, and monitoring
AI agents. MCP-native (works in Claude Code, Cursor), REST API, website widget,
GPT Actions. Built on Paperclip (35K+ GitHub stars). Start free.

Topics: Artificial Intelligence, Developer Tools, SaaS, Open Source
```

#### Maker's Comment (Template)

> Hey Product Hunt! 👋
>
> I'm [Name], and I built AgentHub because I was frustrated spending months
> building agent infrastructure instead of shipping features.
>
> The problem: deploying AI agents requires task queues, state management,
> cost controls, monitoring, and multi-agent coordination. That's 3-6 months
> of engineering before you ship a single agent. Enterprise solutions
> (Salesforce, ServiceNow) cost $100K+/year.
>
> AgentHub gives you all of that in 5 minutes:
> - Deploy agents from pre-built templates
> - Use them from Claude Code, Cursor, or ChatGPT (via MCP)
> - Embed them on your website with a script tag
> - Built-in cost controls and monitoring
> - Open-core (built on Paperclip, MIT license)
>
> Start free — no credit card required. I'd love your feedback! 🚀

#### Hacker News Show HN Post

```
Title: Show HN: AgentHub – Open-core platform for deploying AI agent teams (MCP-native)

Body:
We built AgentHub because deploying AI agents still requires building
custom infrastructure — task queues, state management, cost controls,
multi-agent coordination. That's months of work before you ship anything.

AgentHub is a managed platform built on Paperclip (MIT, 35K+ GitHub stars):

- Deploy agents in <5 minutes from pre-built templates
- MCP server included — agents work directly in Claude Code, Cursor
- REST API + TypeScript SDK for programmatic access
- Website widget (embed with a single script tag)
- GPT Actions support (agents work as ChatGPT custom actions)
- Per-agent budgets, usage dashboards, cost controls
- Multi-tenant with team management and RBAC

Tech stack: Next.js (App Router), Neon PostgreSQL, Upstash Redis,
BullMQ workers on Railway, @modelcontextprotocol/sdk for MCP.

Free tier: 1 agent, 100 tasks/month, MCP access included.

Live at: https://agenthub.ai
GitHub (Paperclip): https://github.com/paperclipai/paperclip
```

#### Additional Launch Channels

- [ ] **Reddit posts** (different angles per subreddit):
  - r/artificial: Technical deep-dive on MCP integration
  - r/SaaS: Business model and pricing strategy discussion
  - r/startups: "How we built and launched in X weeks"
  - r/MachineLearning: Architecture and engineering decisions

- [ ] **Dev.to / Hashnode** technical launch post:
  - "How We Built an MCP-Native Agent Orchestration Platform"
  - Technical content that developers actually want to read

- [ ] **LinkedIn post** for professional audience:
  - Frame around business value: "AI agents are a $52B market by 2030..."

### 3.3 Post-Launch Phase (T+0 to T+90)

#### Week 1-2: Ride Momentum

- Respond to all launch feedback
- Fix critical bugs reported during launch
- Publish "Week 1 Metrics" transparency post (building in public)
- Reach out to everyone who signed up — offer onboarding help

#### Week 3-4: First Integration Launch

- **Claude Code MCP integration** highlight blog post
- "How to Use Your AI Agents Directly in Claude Code" tutorial (YouTube + blog)
- Reach out to Anthropic DevRel for potential co-marketing

#### Week 5-8: Content Flywheel

- Content flywheel begins (see Section 4)
- Guest posts on AI newsletters
- First podcast appearance (pitch to AI-focused podcasts)
- Community reaches 1,000 Discord members

#### Week 8-12: Expansion

- Integration marketplace beta launch
- Partnership outreach (Zapier, Make, n8n)
- First conference talk proposal submitted
- Referral program launched

---

## 4. Content Strategy

### 4.1 Content Pillars

| Pillar | Goal | Example Topics |
|---|---|---|
| **Agent Engineering** | Technical credibility | "Building Reliable Agent Task Queues", "MCP Server Patterns", "Multi-Agent Orchestration Strategies" |
| **AI Automation** | Business value | "5 Agent Teams Every E-commerce Store Needs", "How AI Agents Cut Our Support Costs by 60%", case studies |
| **MCP & Interoperability** | Ecosystem positioning | "MCP Explained: The Universal Connector for AI", "Connect Your Agents to 20+ AI Tools", integration tutorials |
| **Building in Public** | Trust & authenticity | Weekly metrics updates, engineering decisions, lessons learned, roadmap discussions |

### 4.2 AI Engine Optimization (AEO)

AEO is the 2026 evolution of SEO — structuring content so AI assistants (Claude, ChatGPT, Perplexity) cite your content when answering user queries.

**AEO Tactics:**

1. **FAQ-structured content:** Every blog post ends with 5-10 FAQ items with concise, citation-worthy answers
2. **Definitive statements:** "AgentHub is an open-core agent orchestration platform that..." — optimized for AI extraction
3. **Schema markup:** JSON-LD structured data on all content pages
4. **Comprehensive documentation:** docs.agenthub.ai is a content asset (AI assistants reference documentation heavily)
5. **Comparison content:** "AgentHub vs CrewAI vs LangGraph" pages that AI can reference when users ask for comparisons

### 4.3 Content Calendar (First 90 Days)

| Week | Blog Posts | YouTube | Twitter/X | Discord |
|---|---|---|---|---|
| 1 | "Why We Built AgentHub" | Launch demo video | Launch thread (15 tweets) | Launch announcement |
| 2 | "5-Minute Agent Deployment Guide" | Getting Started tutorial | Thread: MCP explained | Weekly Q&A |
| 3 | "MCP: The Universal AI Connector" | MCP setup tutorial | Thread: Cost control tips | Agent Showcase #1 |
| 4 | Case Study #1 | Template walkthrough | Thread: Building in public | Weekly Q&A |
| 5 | "Multi-Agent Workflows 101" | Multi-agent tutorial | Thread: Architecture decisions | Agent Showcase #2 |
| 6 | "AgentHub vs CrewAI vs LangGraph" | Comparison video | Thread: Week 4 metrics | Weekly Q&A |
| 7 | Case Study #2 | Widget embed tutorial | Thread: Customer stories | Agent Showcase #3 |
| 8 | "GPT Actions + AgentHub" | GPT Actions setup | Thread: Integration ecosystem | Weekly Q&A |
| 9 | "The Agent Marketplace Vision" | Marketplace preview | Thread: Roadmap discussion | Agent Showcase #4 |
| 10 | Guest post (AI newsletter) | Monthly recap | Thread: Month 2 metrics | Monthly AMA |
| 11 | "Self-Hosting AI Agents" | Self-host tutorial | Thread: Open-source philosophy | Agent Showcase #5 |
| 12 | "State of AgentHub Q1" | Q1 recap video | Thread: What's next | Quarterly planning |

### 4.4 SEO/AEO Keywords

**Primary Keywords (High intent):**
- "AI agent platform"
- "deploy AI agents"
- "agent orchestration platform"
- "MCP server"
- "AI agent as a service"

**Long-Tail Keywords:**
- "how to deploy AI agents for customer support"
- "multi-agent orchestration tutorial"
- "MCP server setup guide typescript"
- "AI agent cost management"
- "Paperclip agent tutorial"
- "alternative to Salesforce Agentforce for startups"
- "embed AI chatbot on website"
- "Claude Code MCP tools"

**Comparison Keywords:**
- "AgentHub vs CrewAI"
- "AgentHub vs LangGraph"
- "AgentHub vs Salesforce Agentforce"
- "best AI agent platform for startups"
- "open source agent orchestration"

---

## 5. Community Building Plan

### 5.1 Discord Community

**Channel Structure:**

```
AgentHub Discord
├── 📢 announcements          (team only — launches, updates, milestones)
├── 🏠 general                (open discussion)
├── 🎯 showcase               (users demo their agents — weekly feature)
├── 💡 feature-requests        (upvote system for prioritization)
├── 🐛 bugs                   (bug reports)
├── ❓ help                   (community + team support)
├── 🔌 integrations           (MCP, GPT Actions, widget, webhooks)
├── 🔧 paperclip-dev          (Paperclip open-source discussion)
├── 💼 jobs-and-projects       (hiring, freelance, collaborations)
└── 🎙️ voice-channels         (weekly office hours, AMAs)
```

**Community Roles:**

| Role | Criteria | Perks |
|---|---|---|
| **Core Team** | AgentHub employees | All access, admin powers |
| **Beta Tester** | Participated in beta | Early access to features, special badge |
| **Contributor** | PRs merged to Paperclip or examples repo | Special badge, Pro trial |
| **Agent Builder** | Shared agent in showcase | Featured in newsletter, special badge |
| **Community Mod** | Active helper, 100+ messages | Moderate channels, early access |

**Regular Events:**

| Event | Frequency | Format |
|---|---|---|
| Agent Showcase | Weekly (Thursdays) | Users demo their agents, community votes on best |
| Office Hours | Weekly (Tuesdays) | 30-min voice call, Q&A with team |
| Monthly AMA | Monthly (1st Friday) | Team answers anything, roadmap preview |
| Build-a-thon | Quarterly | 48-hour agent building challenge with prizes |

### 5.2 GitHub Community

**Repositories:**

| Repo | Purpose |
|---|---|
| `agenthub/examples` | Community-contributed agent templates and code examples |
| `agenthub/mcp-server` | MCP server npm package (open-source) |
| `agenthub/react-widget` | React widget component (open-source) |
| `agenthub/docs` | Documentation site (open for PRs) |

**Contribution Strategy:**
- "Good first issue" labels on all repos
- CONTRIBUTING.md with clear setup instructions
- Contributor leaderboard on docs site
- Monthly "Contributor Spotlight" in newsletter

### 5.3 Referral Program

**Mechanics:**

| Action | Reward |
|---|---|
| Invite 1 user who signs up | 50 bonus tasks/month for both |
| Invite 3 users who deploy an agent | 1 month Starter free for referrer |
| Invite 10 users who become paying | 3 months Pro free for referrer |

**Implementation:**
- Unique referral link per user (`agenthub.ai/r/{code}`)
- UTM parameter tracking for attribution
- Referral dashboard in user settings
- Email notifications for referral milestones

### 5.4 "Powered by AgentHub" Growth Loop

The website widget shows a small "Powered by AgentHub" badge by default (removable on Pro+):

```
[Widget chat bubble]
"Powered by AgentHub ↗" (links to agenthub.ai?ref=widget&source=example.com)
```

**Expected impact:**
- Each active widget generates ~50-200 impressions/day
- 0.1-0.5% click-through rate
- Compounds as more customers embed widgets

---

## 6. Pricing Strategy

### 6.1 Pricing Tiers

| | **Free** | **Starter** | **Pro** | **Enterprise** |
|---|---|---|---|---|
| **Price** | $0/mo | $49/mo | $149/mo | Custom |
| **Annual Price** | — | $39/mo (20% off) | $119/mo (20% off) | Custom |
| **Agents** | 1 | 3 | 10 | Unlimited |
| **Tasks/Month** | 100 | 1,000 | 10,000 | Unlimited |
| **Team Members** | 1 | 3 | 10 | Unlimited |
| **Workspaces** | 1 | 3 | 10 | Unlimited |
| **Templates** | All | All | All | All + Custom |
| **MCP Server** | Yes | Yes | Yes | Yes |
| **REST API** | Yes | Yes | Yes | Yes |
| **Website Widget** | Yes (with badge) | Yes (with badge) | Yes (no badge) | Yes (white-label) |
| **GPT Actions** | Yes | Yes | Yes | Yes |
| **Webhooks** | 2 | 10 | 50 | Unlimited |
| **Multi-Agent Workflows** | — | Sequential only | All types | All types |
| **Task Log Retention** | 7 days | 30 days | 90 days | Custom |
| **Support** | Community | Email (48h) | Priority (4h) | Dedicated + SLA |
| **SSO** | — | — | — | SAML/OIDC |
| **Audit Logs** | — | — | 30 days | Custom |
| **White-Label** | — | — | — | Yes |
| **Self-Hosted** | — | — | — | Yes |

### 6.2 Usage-Based Add-Ons

| Add-On | Price | Available On |
|---|---|---|
| Additional tasks | $5 per 1,000 tasks | Starter, Pro |
| Additional agents | $15/agent/month | Starter, Pro |
| Additional team seats | $10/seat/month | Starter, Pro |
| Additional workspaces | $20/workspace/month | Starter, Pro |
| Extended log retention | $10/month (extends to 90 days) | Starter |

### 6.3 Competitor Price Comparison

| Platform | Starting Price | Per-Task/Conversation | Free Tier | Self-Hosted |
|---|---|---|---|---|
| **AgentHub** | **$0 (free)** | **~$0.005/task (Starter)** | **Yes (100 tasks/mo)** | **Yes (Enterprise)** |
| Salesforce Agentforce | ~$50K+/yr | $2.00/conversation | No | No |
| ServiceNow (Moveworks) | ~$100K+/yr | Enterprise pricing | No | No |
| CrewAI+ (managed) | $29/mo | ~$0.01/run | Yes (limited) | Yes (OSS) |
| LangGraph Cloud | Usage-based | ~$0.01-0.05/run | Yes (limited) | No |

### 6.4 Pricing Psychology

| Tactic | Implementation |
|---|---|
| **"Most Popular" badge** | Placed on Pro tier ($149/mo) |
| **Annual discount** | 20% off = "2 months free" framing |
| **No credit card for free** | Reduces signup friction |
| **Generous free tier** | Enough to build something real (1 agent, 100 tasks) |
| **Transparent pricing** | All pricing on website, no "contact sales" except Enterprise |
| **$49 psychological anchor** | Starter at $49 makes Pro at $149 feel reasonable |
| **Usage add-ons visible** | Shows scaling path without tier lock-in |

### 6.5 Revenue Projections (Conservative)

| Month | Free Users | Paid Users | MRR | Assumptions |
|---|---|---|---|---|
| 1 | 200 | 10 | $890 | Launch momentum, 5% conversion |
| 3 | 800 | 50 | $5,500 | Content flywheel begins |
| 6 | 2,000 | 150 | $16,000 | Integration marketplace, word-of-mouth |
| 9 | 4,000 | 350 | $35,000 | Referral program, partnerships |
| 12 | 7,000 | 600 | $55,000 | Enterprise customers, expansion revenue |

*Assumes: 70% Starter ($49), 25% Pro ($149), 5% Enterprise ($500 avg). ARPU: ~$85/mo.*

---

## 7. Growth Loops & Viral Mechanics

### 7.1 Product-Led Growth Loops

#### Loop 1: Widget Impressions

```
User deploys agent → Embeds widget on website
→ Website visitors see "Powered by AgentHub"
→ Some click through to agenthub.ai
→ Sign up and deploy their own agents
→ Embed widgets on their websites
→ Repeat
```

**Amplification:** Each widget generates 50-200 daily impressions. At 0.2% CTR, 100 active widgets = 10-40 new signups/day.

#### Loop 2: MCP Community Discovery

```
User adds AgentHub MCP server to Claude Code/Cursor
→ Mentions AgentHub in developer communities / blog posts
→ Other developers discover AgentHub through MCP ecosystem
→ Sign up to try MCP integration
→ Deploy agents, share with their communities
→ Repeat
```

**Amplification:** MCP is a growing ecosystem. Being listed as an MCP server provider creates ongoing discovery.

#### Loop 3: Agent Template Marketplace

```
User creates a useful agent template
→ Shares on AgentHub template marketplace
→ Other users discover template, sign up to use it
→ Some users create their own templates
→ More templates = more useful marketplace = more users
→ Repeat
```

**Amplification:** Network effect — marketplace becomes more valuable with each template added.

#### Loop 4: Integration Ecosystem

```
User connects AgentHub to Zapier/Make
→ AgentHub appears in Zapier/Make integration directories
→ Automation users discover AgentHub
→ Sign up and create agents
→ Build more automations
→ Repeat
```

### 7.2 Viral Coefficient Targets

| Metric | Target (Month 6) | Target (Month 12) |
|---|---|---|
| Referral rate (% of users who refer) | 5% | 10% |
| Referral conversion rate | 20% | 25% |
| Viral coefficient (K) | 0.15 | 0.30 |
| Widget-driven signups/month | 50 | 200 |
| Organic MCP discovery signups/month | 30 | 100 |

*Note: K < 1 is normal for B2B SaaS. The goal is organic supplementation, not pure virality.*

---

## 8. Channel Strategy

### 8.1 Organic Channels

| Channel | Priority | Effort | Expected Impact | Metric |
|---|---|---|---|---|
| **SEO/AEO (Blog + Docs)** | High | 8 hrs/week | 30% of signups by Month 6 | Organic traffic, keyword rankings |
| **Twitter/X** | High | 5 hrs/week | 20% of signups | Followers, engagement, referral traffic |
| **GitHub** | High | 3 hrs/week | 15% of signups | Stars, forks, contributor count |
| **YouTube** | Medium | 4 hrs/week | 10% of signups | Views, subscribers, watch time |
| **Discord** | Medium | 5 hrs/week | Community retention | Members, active users, messages |
| **Product Hunt** | Medium | Burst (launch) | 10% of month 1 signups | Upvotes, ranking |
| **Hacker News** | Medium | Burst (launch) | 8% of month 1 signups | Points, comments |
| **Reddit** | Low | 2 hrs/week | 5% of signups | Post engagement, referral traffic |
| **LinkedIn** | Low | 2 hrs/week | 3% of signups | Impressions, profile views |
| **Dev.to / Hashnode** | Low | 2 hrs/week | 4% of signups | Views, reactions |

### 8.2 Paid Channels (Post-PMF — Month 4+)

| Channel | Budget | Target CPA | Notes |
|---|---|---|---|
| **Google Ads** | $1,000/mo | $15-25 | Keywords: "AI agent platform", "deploy AI agents" |
| **Twitter/X Ads** | $500/mo | $10-20 | Target AI/ML developers, startup founders |
| **Newsletter Sponsorships** | $2,000/mo | $8-15 | TLDR AI, The Batch, AI Breakfast, Console.dev |
| **YouTube Sponsorships** | $1,000/mo | $12-20 | AI/dev tool YouTubers (Fireship, Theo, etc.) |

### 8.3 Partnership Channels

| Partner Type | Targets | Value Exchange |
|---|---|---|
| **MCP Ecosystem** | Anthropic official directory, MCP community | Listed as official MCP server provider |
| **LLM Providers** | Anthropic, OpenAI partner programs | Featured integration, co-marketing |
| **Automation Platforms** | Zapier, Make, n8n | Listed in integration directories |
| **Cloud Providers** | Vercel, Railway | Case study, startup program |
| **Agency Partners** | AI agencies, digital agencies | White-label reseller program |
| **AI Education** | Bootcamps, course creators | Free Pro tier for students; course integration |

---

## 9. 90-Day Marketing Roadmap

### Days 1-30: Foundation

| Task | Owner | Status | Success Metric |
|---|---|---|---|
| Landing page live with waitlist | Growth | ☐ | 500+ waitlist signups |
| Discord community launched | Growth | ☐ | 100 members |
| Twitter/X account active | Growth | ☐ | 500 followers |
| First 10 blog posts published | Content | ☐ | 5,000 total page views |
| 3 video tutorials published | Content | ☐ | 1,000 total views |
| Private beta with 50 users | Product | ☐ | 40% activation rate |
| SEO keyword research finalized | Growth | ☐ | Top 30 keywords identified |
| Docs site launched | Engineering | ☐ | docs.agenthub.ai live |
| Email nurture sequence (5 emails) | Growth | ☐ | 30% open rate |
| Competitor analysis published | Content | ☐ | Ranks for comparison keywords |

### Days 31-60: Build Momentum

| Task | Owner | Status | Success Metric |
|---|---|---|---|
| Beta expanded to 200 users | Product | ☐ | 35% activation rate |
| 2 case studies published | Content | ☐ | 500 views each |
| Product Hunt launch executed | Growth | ☐ | Top 5 Product of the Day |
| Hacker News Show HN posted | Growth | ☐ | 100+ points |
| First partnership conversation | Growth | ☐ | 1 signed LOI |
| Email waitlist blast (launch) | Growth | ☐ | 40% open, 15% click |
| Community reaches 500 members | Growth | ☐ | 500 Discord members |
| First paid customers | Product | ☐ | 25+ paying customers |
| MCP integration blog + tutorial | Content | ☐ | 2,000 views |
| Twitter/X reaches 2,000 followers | Growth | ☐ | 2,000 followers |

### Days 61-90: Scale

| Task | Owner | Status | Success Metric |
|---|---|---|---|
| Public launch (open signup) | Product | ☐ | 500 signups in week 1 |
| 20+ blog posts total | Content | ☐ | 20,000 total page views |
| First 50 paying customers | Growth | ☐ | $4,500+ MRR |
| Integration marketplace beta | Product | ☐ | 5+ integrations listed |
| Conference talk submitted | Growth | ☐ | 1 talk accepted |
| Referral program launched | Growth | ☐ | 10% referral participation |
| Monthly content cadence stable | Content | ☐ | 8 pieces/month |
| YouTube reaches 500 subscribers | Content | ☐ | 500 subscribers |
| Community reaches 1,000 members | Growth | ☐ | 1,000 Discord members |
| First newsletter sponsorship | Growth | ☐ | $1,000 budget tested |

---

## 10. Budget Allocation (First 6 Months)

### Monthly Budget: $5,000-10,000 (Lean Startup Mode)

| Category | % | Monthly $ | Items |
|---|---|---|---|
| **Content Creation** | 40% | $2,000-4,000 | Blog writer (freelance or AI-assisted), video editing, thumbnail design, course creation |
| **Community Management** | 20% | $1,000-2,000 | Discord moderation (part-time), community events, swag for contributors |
| **Paid Acquisition** | 15% | $750-1,500 | Google Ads, Twitter/X Ads, newsletter sponsorships (starts Month 3+) |
| **Tools & Infrastructure** | 15% | $750-1,500 | Analytics (PostHog), email (Resend), CMS (Ghost), design (Figma), social scheduling |
| **Events & Sponsorships** | 10% | $500-1,000 | Meetup sponsorships, virtual event hosting, conference tickets |

### 6-Month Total: $30,000-60,000

### Key Tools

| Tool | Cost | Purpose |
|---|---|---|
| PostHog | Free tier | Product analytics, feature flags |
| Resend | $20/mo | Transactional + marketing email |
| Ghost | $25/mo | Blog CMS |
| Typefully | $29/mo | Twitter/X thread scheduling |
| Riverside | $24/mo | Podcast/video recording |
| Canva Pro | $13/mo | Design assets |
| Buffer | $30/mo | Social media scheduling |
| Fathom Analytics | $14/mo | Privacy-focused web analytics |

---

## Appendix A: Competitive Positioning Map

```
                    Enterprise ────────────────────── SMB
                         │                            │
                         │                            │
        Salesforce ●     │                            │
        Agentforce       │                            │
                         │                            │
        ServiceNow ●     │                            │
        (Moveworks)      │                            │
                         │                            │
                         │        ● LangGraph         │
    Managed ─────────────┼────────── Cloud ───────────┤
                         │                            │
                         │              ★ AgentHub    │
                         │              (sweet spot)  │
                         │                            │
                         │                            │
                         │                            │
                         │    ● CrewAI    ● AutoGen   │
    Self-hosted ─────────┼────────────────────────────┤
                         │                            │
```

AgentHub's sweet spot: **Managed + SMB** — the quadrant where no established player exists.

---

## Appendix B: Document History

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-03-27 | Growth Team | Initial go-to-market strategy |

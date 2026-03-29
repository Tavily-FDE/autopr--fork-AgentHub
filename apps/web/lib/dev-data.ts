// Sample data for dev mode — shows what a fully populated dashboard looks like

export const DEV_AGENTS = [
  {
    id: "a1b2c3d4-0001-4000-8000-000000000001",
    name: "Customer Support Bot",
    description: "Handles tier-1 support tickets with empathy. Resolves FAQs, checks order status, and escalates complex issues to human agents.",
    status: "deployed",
    config: JSON.stringify({ model: "claude-sonnet-4-6", temperature: 0.3, maxTokens: 1024, systemPrompt: "You are a helpful customer support agent..." }),
    currentVersion: 3,
    deployedAt: daysAgo(14),
    createdAt: daysAgo(21),
    updatedAt: daysAgo(2),
  },
  {
    id: "a1b2c3d4-0002-4000-8000-000000000002",
    name: "Blog Content Writer",
    description: "Creates SEO-optimized blog posts, social media captions, and marketing copy with consistent brand voice.",
    status: "deployed",
    config: JSON.stringify({ model: "claude-sonnet-4-6", temperature: 0.7, maxTokens: 4096, systemPrompt: "You are a skilled content writer..." }),
    currentVersion: 5,
    deployedAt: daysAgo(10),
    createdAt: daysAgo(18),
    updatedAt: daysAgo(1),
  },
  {
    id: "a1b2c3d4-0003-4000-8000-000000000003",
    name: "Invoice Data Extractor",
    description: "Extracts line items, totals, dates, and vendor info from PDF invoices into structured JSON.",
    status: "deployed",
    config: JSON.stringify({ model: "claude-haiku-4-5", temperature: 0.1, maxTokens: 2048, systemPrompt: "You are a precise data extraction agent..." }),
    currentVersion: 2,
    deployedAt: daysAgo(7),
    createdAt: daysAgo(15),
    updatedAt: daysAgo(3),
  },
  {
    id: "a1b2c3d4-0004-4000-8000-000000000004",
    name: "Research Assistant",
    description: "Deep-dives into topics, synthesizes findings from multiple sources, and produces cited summaries.",
    status: "paused",
    config: JSON.stringify({ model: "claude-opus-4-6", temperature: 0.4, maxTokens: 8192, systemPrompt: "You are a thorough research assistant..." }),
    currentVersion: 1,
    deployedAt: daysAgo(20),
    createdAt: daysAgo(25),
    updatedAt: daysAgo(5),
  },
  {
    id: "a1b2c3d4-0005-4000-8000-000000000005",
    name: "Email Responder",
    description: "Drafts professional email responses matching tone and context of incoming messages.",
    status: "draft",
    config: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.4, maxTokens: 1024, systemPrompt: "You are a professional email drafting assistant..." }),
    currentVersion: 1,
    deployedAt: null,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: "a1b2c3d4-0006-4000-8000-000000000006",
    name: "Code Review Agent",
    description: "Reviews pull requests for bugs, security issues, and style violations. Suggests improvements.",
    status: "deployed",
    config: JSON.stringify({ model: "claude-sonnet-4-6", temperature: 0.2, maxTokens: 4096, systemPrompt: "You are an expert code reviewer..." }),
    currentVersion: 4,
    deployedAt: daysAgo(5),
    createdAt: daysAgo(12),
    updatedAt: daysAgo(1),
  },
  {
    id: "a1b2c3d4-0007-4000-8000-000000000007",
    name: "Meeting Summarizer",
    description: "Processes meeting transcripts and produces structured summaries with action items and decisions.",
    status: "error",
    config: JSON.stringify({ model: "gpt-4o", temperature: 0.3, maxTokens: 2048, systemPrompt: "You are a meeting summarizer..." }),
    currentVersion: 2,
    deployedAt: daysAgo(8),
    createdAt: daysAgo(16),
    updatedAt: daysAgo(1),
  },
];

const TASK_OUTPUTS: Record<string, any> = {
  completed_support: {
    response: "Hi Sarah! I checked your order #ORD-4821 and it shipped yesterday via FedEx. Tracking number: FX-789012345. Expected delivery is Thursday. I've also applied a 10% discount code SORRY10 to your account for the delay. Is there anything else I can help with?",
    model: "claude-sonnet-4-6",
    cost: 0.0023,
  },
  completed_blog: {
    response: "# 5 Ways AI Agents Are Transforming E-commerce in 2026\n\n## Introduction\nThe e-commerce landscape is undergoing a seismic shift...\n\n## 1. Personalized Shopping Assistants\nAI agents now handle 60% of customer inquiries...\n\n## 2. Automated Inventory Management\n...\n\n## 3. Dynamic Pricing Optimization\n...\n\n## 4. Fraud Detection in Real-Time\n...\n\n## 5. Post-Purchase Experience\n...\n\n## Conclusion\nRetailers who deploy AI agent teams today will have a decisive advantage...\n\n*Word count: 1,847 | Reading time: 8 min | Flesch score: 62*",
    model: "claude-sonnet-4-6",
    cost: 0.0145,
  },
  completed_invoice: {
    response: { vendor: "Acme Corp", invoiceNumber: "INV-2026-0847", date: "2026-03-15", lineItems: [{ description: "Cloud hosting (March)", quantity: 1, unitPrice: 249.00, total: 249.00 }, { description: "SSL certificate renewal", quantity: 3, unitPrice: 29.99, total: 89.97 }], subtotal: 338.97, tax: 27.12, total: 366.09, currency: "USD" },
    model: "claude-haiku-4-5",
    cost: 0.0008,
  },
  completed_code: {
    response: "## Code Review: PR #142 - Add user preferences API\n\n### Issues Found\n1. **SQL Injection Risk** (line 47): User input passed directly to query. Use parameterized queries.\n2. **Missing validation** (line 23): `preferences` object not validated with Zod schema.\n3. **N+1 query** (line 68-72): Fetching related records in a loop. Use a JOIN instead.\n\n### Suggestions\n- Add rate limiting to the preferences endpoint\n- Consider caching preferences (they rarely change)\n\n### Verdict: Request Changes (3 issues, 2 suggestions)",
    model: "claude-sonnet-4-6",
    cost: 0.0067,
  },
};

export const DEV_TASKS = [
  task("t001", "a1b2c3d4-0001-4000-8000-000000000001", "Customer Support Bot", "completed", "Customer asks: Where is my order #ORD-4821? I placed it 5 days ago and haven't received any updates.", TASK_OUTPUTS.completed_support, 487, 1, 0, 1823, hoursAgo(1)),
  task("t002", "a1b2c3d4-0002-4000-8000-000000000002", "Blog Content Writer", "completed", "Write a blog post about AI agents transforming e-commerce. Target: 1500-2000 words, SEO optimized for 'AI agents ecommerce'.", TASK_OUTPUTS.completed_blog, 3241, 1, 0, 8472, hoursAgo(2)),
  task("t003", "a1b2c3d4-0003-4000-8000-000000000003", "Invoice Data Extractor", "completed", "[PDF content] Acme Corp Invoice #INV-2026-0847...", TASK_OUTPUTS.completed_invoice, 312, 1, 0, 956, hoursAgo(3)),
  task("t004", "a1b2c3d4-0006-4000-8000-000000000006", "Code Review Agent", "completed", "Review this PR: https://github.com/acme/api/pull/142 - Adds user preferences endpoint with CRUD operations.", TASK_OUTPUTS.completed_code, 1876, 1, 0, 4521, hoursAgo(4)),
  task("t005", "a1b2c3d4-0001-4000-8000-000000000001", "Customer Support Bot", "completed", "I want to cancel my subscription. Account email: john@example.com", { response: "I understand you'd like to cancel your subscription. I've processed the cancellation for account john@example.com. You'll retain access until the end of your billing period (April 15). A confirmation email has been sent. Would you like to share why you're canceling? We'd love to improve.", model: "claude-sonnet-4-6", cost: 0.0019 }, 392, 1, 0, 1456, hoursAgo(5)),
  task("t006", "a1b2c3d4-0002-4000-8000-000000000002", "Blog Content Writer", "running", "Write a comparison article: AgentHub vs CrewAI vs LangGraph. Include pricing, features, and use cases. 2000 words.", null, 0, 0, 0, null, minutesAgo(2)),
  task("t007", "a1b2c3d4-0003-4000-8000-000000000003", "Invoice Data Extractor", "queued", "[PDF content] TechSupply Inc. Invoice #TS-9921...", null, 0, 0, 0, null, minutesAgo(1)),
  task("t008", "a1b2c3d4-0001-4000-8000-000000000001", "Customer Support Bot", "failed", "Check warranty status for product SKU-INVALID-000", { code: "AGENT_EXECUTION_ERROR", message: "Product lookup tool returned 404: SKU not found in inventory database" }, 156, 1, 1, 2100, hoursAgo(6)),
  task("t009", "a1b2c3d4-0006-4000-8000-000000000006", "Code Review Agent", "completed", "Review the database migration in PR #138 - adds indexes to tasks table.", { response: "## Code Review: PR #138 - Add task indexes\n\n### Approved\nAll changes look good. The composite index on (workspace_id, status) will significantly improve dashboard queries. The migration is reversible.\n\n### Minor suggestion\n- Consider adding a partial index for `status = 'running'` since that's the most common filter.\n\n### Verdict: Approved", model: "claude-sonnet-4-6", cost: 0.0041 }, 1102, 1, 0, 3200, hoursAgo(8)),
  task("t010", "a1b2c3d4-0001-4000-8000-000000000001", "Customer Support Bot", "timeout", "Translate this entire product catalog to French and Spanish with SEO metadata for each product.", { code: "AGENT_TIMEOUT", message: "Task execution timed out after 300000ms" }, 4200, 3, 0, 300000, hoursAgo(10)),
  task("t011", "a1b2c3d4-0003-4000-8000-000000000003", "Invoice Data Extractor", "completed", "[PDF content] GlobalTech Solutions Invoice #GT-5523...", { vendor: "GlobalTech Solutions", invoiceNumber: "GT-5523", date: "2026-03-20", total: 1250.00, currency: "USD" }, 289, 1, 0, 834, hoursAgo(12)),
  task("t012", "a1b2c3d4-0002-4000-8000-000000000002", "Blog Content Writer", "completed", "Write 5 social media posts promoting our new AI agent templates feature.", { response: "1. 🚀 Deploy AI agents in 5 minutes with our new templates...\n2. Customer support, content writing, data extraction...\n3. Built on open-source Paperclip — no vendor lock-in...\n4. Free tier includes 1 agent and 100 tasks/month...\n5. MCP integration means your agents work in Claude Code, Cursor, and 20+ tools...", model: "claude-sonnet-4-6", cost: 0.0052 }, 1456, 1, 0, 3800, hoursAgo(14)),
];

export const DEV_METRICS = {
  totalAgents: 7,
  activeAgents: 4,
  tasksToday: 4,
  successRate: 83,
};

export const DEV_USAGE = {
  plan: "starter",
  taskCount: 847,
  maxTasks: 1000,
  tokensUsed: 284_520,
  agentCount: 7,
  estimatedCost: "4.23",
};

// --- helpers ---

function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function hoursAgo(n: number): Date {
  const d = new Date();
  d.setHours(d.getHours() - n);
  return d;
}

function minutesAgo(n: number): Date {
  const d = new Date();
  d.setMinutes(d.getMinutes() - n);
  return d;
}

// ===== COMPANY BUNDLES =====

export const DEV_BUNDLES = [
  {
    id: "bundle-0001", name: "SaaS Startup", slug: "saas-startup",
    description: "Complete AI team for solo founders. Handles strategy, support, content, code review, and analytics so you can focus on product.",
    industry: "saas", icon: "rocket", agentCount: 5, price: 49,
    rating: 4.8, ratingCount: 312, usageCount: 847,
    agents: [
      { role: "CEO Strategist", description: "Analyzes market data, prioritizes roadmap, drafts investor updates", model: "claude-opus-4-6" },
      { role: "Support Bot", description: "Handles tier-1 tickets, resolves FAQs, escalates complex issues", model: "claude-sonnet-4-6" },
      { role: "Content Writer", description: "Creates blog posts, changelogs, social media content", model: "claude-sonnet-4-6" },
      { role: "Code Reviewer", description: "Reviews PRs for bugs, security issues, and style", model: "claude-sonnet-4-6" },
      { role: "Data Analyst", description: "Generates daily metrics reports, identifies trends", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Replaced 3 contractors. Pays for itself in a day.", author: "Alex K.", date: daysAgo(5) },
      { rating: 5, comment: "The code reviewer alone saved us 20 hours/week.", author: "Sarah M.", date: daysAgo(12) },
      { rating: 4, comment: "Great for MVPs. CEO Strategist needs more industry context.", author: "Dev P.", date: daysAgo(20) },
    ],
  },
  {
    id: "bundle-0002", name: "Marketing Agency", slug: "marketing-agency",
    description: "Full-service marketing team. Creative direction, SEO, social media, email campaigns, and performance analytics.",
    industry: "marketing", icon: "megaphone", agentCount: 5, price: 79,
    rating: 4.6, ratingCount: 198, usageCount: 623,
    agents: [
      { role: "Creative Director", description: "Sets brand voice, reviews all content for consistency", model: "claude-opus-4-6" },
      { role: "SEO Specialist", description: "Keyword research, content optimization, technical SEO audits", model: "claude-sonnet-4-6" },
      { role: "Social Media Manager", description: "Creates platform-specific posts, schedules content", model: "claude-sonnet-4-6" },
      { role: "Email Marketer", description: "Writes nurture sequences, newsletters, campaign copy", model: "claude-sonnet-4-6" },
      { role: "Analytics Reporter", description: "Weekly performance reports, A/B test analysis, ROI tracking", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Running 3 client accounts with this. Incredible output quality.", author: "Maria L.", date: daysAgo(3) },
      { rating: 4, comment: "SEO specialist is spot-on. Social media needs more personality.", author: "Jake R.", date: daysAgo(15) },
    ],
  },
  {
    id: "bundle-0003", name: "Dev Agency", slug: "dev-agency",
    description: "Software development team with project management, frontend, backend, QA, and DevOps. Ship features faster.",
    industry: "development", icon: "code", agentCount: 5, price: 99,
    rating: 4.7, ratingCount: 167, usageCount: 512,
    agents: [
      { role: "Project Manager", description: "Breaks epics into tasks, writes specs, tracks progress", model: "claude-opus-4-6" },
      { role: "Frontend Dev", description: "React/Next.js components, UI implementation, accessibility", model: "claude-sonnet-4-6" },
      { role: "Backend Dev", description: "API design, database queries, business logic", model: "claude-sonnet-4-6" },
      { role: "QA Tester", description: "Writes test cases, finds edge cases, regression testing", model: "claude-sonnet-4-6" },
      { role: "DevOps Engineer", description: "CI/CD pipelines, monitoring, deployment automation", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Like having a senior dev team on standby 24/7.", author: "Tom H.", date: daysAgo(7) },
      { rating: 5, comment: "QA agent found bugs our human testers missed.", author: "Nina S.", date: daysAgo(18) },
    ],
  },
  {
    id: "bundle-0004", name: "E-commerce Ops", slug: "ecommerce-ops",
    description: "Run your online store on autopilot. Customer support, inventory analysis, product copy, reviews, and returns.",
    industry: "ecommerce", icon: "shopping-cart", agentCount: 5, price: 59,
    rating: 4.5, ratingCount: 284, usageCount: 934,
    agents: [
      { role: "Customer Support", description: "Order inquiries, shipping updates, refund processing", model: "claude-sonnet-4-6" },
      { role: "Inventory Analyst", description: "Stock level alerts, reorder recommendations, trend analysis", model: "claude-haiku-4-5" },
      { role: "Product Copywriter", description: "SEO product descriptions, A+ content, category pages", model: "claude-sonnet-4-6" },
      { role: "Review Responder", description: "Professional responses to all reviews, sentiment analysis", model: "claude-haiku-4-5" },
      { role: "Returns Processor", description: "Handles return requests, generates labels, updates inventory", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Handling 200+ support tickets/day. Response time under 30 seconds.", author: "Chris W.", date: daysAgo(2) },
      { rating: 4, comment: "Product copy is excellent. Returns agent needs more store-specific training.", author: "Lisa T.", date: daysAgo(10) },
    ],
  },
  {
    id: "bundle-0005", name: "Content Studio", slug: "content-studio",
    description: "Content production at scale. Editorial direction, blogs, social posts, newsletters, and SEO optimization.",
    industry: "content", icon: "pen-tool", agentCount: 5, price: 69,
    rating: 4.4, ratingCount: 221, usageCount: 728,
    agents: [
      { role: "Editor-in-Chief", description: "Sets editorial calendar, reviews all content, maintains quality", model: "claude-opus-4-6" },
      { role: "Blog Writer", description: "Long-form articles, tutorials, thought leadership pieces", model: "claude-sonnet-4-6" },
      { role: "Social Creator", description: "Platform-native posts for Twitter, LinkedIn, Instagram", model: "claude-sonnet-4-6" },
      { role: "Newsletter Writer", description: "Weekly digests, subscriber engagement, A/B subject lines", model: "claude-sonnet-4-6" },
      { role: "SEO Optimizer", description: "Keyword targeting, meta tags, internal linking strategy", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Publishing 20 articles/week now. Quality is consistently high.", author: "Emma D.", date: daysAgo(4) },
    ],
  },
  {
    id: "bundle-0006", name: "Sales Team", slug: "sales-team",
    description: "B2B sales pipeline on autopilot. Outreach, research, proposals, follow-ups, and CRM management.",
    industry: "sales", icon: "trending-up", agentCount: 5, price: 89,
    rating: 4.9, ratingCount: 347, usageCount: 1203,
    agents: [
      { role: "SDR (Outreach)", description: "Personalized cold emails, LinkedIn messages, follow-up sequences", model: "claude-sonnet-4-6" },
      { role: "Lead Researcher", description: "Company research, decision-maker identification, pain point analysis", model: "claude-sonnet-4-6" },
      { role: "Proposal Writer", description: "Custom proposals, pricing packages, case study selection", model: "claude-opus-4-6" },
      { role: "Follow-up Manager", description: "Automated nurture sequences, meeting scheduling, objection handling", model: "claude-sonnet-4-6" },
      { role: "CRM Updater", description: "Deal stage updates, contact enrichment, activity logging", model: "claude-haiku-4-5" },
    ],
    reviews: [
      { rating: 5, comment: "Booked 47 meetings in the first month. SDR agent is incredible.", author: "Ryan M.", date: daysAgo(1) },
      { rating: 5, comment: "Proposal writer closed a $50K deal. Best ROI of any tool we use.", author: "Diana K.", date: daysAgo(8) },
      { rating: 5, comment: "Replaced 2 BDRs. Pipeline is 3x what it was.", author: "Mark J.", date: daysAgo(14) },
    ],
  },
];

export const DEV_BUNDLE_DEPLOYMENTS = [
  { id: "dep-001", bundleId: "bundle-0001", bundleName: "SaaS Startup", status: "active", agentCount: 5, rentalType: "monthly", tasksCompleted: 234, monthlySpend: "$49", deployedAt: daysAgo(14) },
  { id: "dep-002", bundleId: "bundle-0006", bundleName: "Sales Team", status: "active", agentCount: 5, rentalType: "goal", goalTarget: 1000, goalProgress: 472, monthlySpend: "$89", deployedAt: daysAgo(7) },
];

export const DEV_SCHEDULES = [
  { id: "sched-001", agentName: "Customer Support Bot", cron: "*/15 * * * *", label: "Every 15 min", input: "Check for new unresolved support tickets", lastRun: minutesAgo(12), nextRun: minutesAgo(-3), runCount: 847, enabled: true },
  { id: "sched-002", agentName: "Data Analyst", cron: "0 9 * * *", label: "Daily 9am", input: "Generate daily metrics report for all products", lastRun: hoursAgo(15), nextRun: hoursAgo(-9), runCount: 21, enabled: true },
  { id: "sched-003", agentName: "Blog Content Writer", cron: "0 10 * * 1", label: "Weekly Monday", input: "Write a blog post about trending topics in our industry", lastRun: daysAgo(5), nextRun: daysAgo(-2), runCount: 8, enabled: true },
  { id: "sched-004", agentName: "SEO Optimizer", cron: "0 0 1 * *", label: "Monthly", input: "Run full SEO audit on all published content", lastRun: daysAgo(28), nextRun: daysAgo(-2), runCount: 3, enabled: false },
];

export const DEV_ROI = {
  tasksAutomated: 847,
  hoursSaved: 142,
  manuallyCostPerHour: 50,
  moneySaved: 7100,
  agentHubCost: 49,
  roi: 14389,
  costPerTask: 0.058,
  topAgent: { name: "Customer Support Bot", tasksSaved: 312, hoursSaved: 52 },
  trend: [
    { month: "Jan", tasks: 120, saved: 980 },
    { month: "Feb", tasks: 310, saved: 2580 },
    { month: "Mar", tasks: 847, saved: 7100 },
  ],
};

export const DEV_CREATOR = {
  totalEarnings: 234.50,
  totalExecutions: 1847,
  listings: [
    { id: "cl-001", title: "Legal Document Analyzer", type: "agent", price: 0.05, executions: 1203, earnings: 168.42, rating: 4.7, status: "published" },
    { id: "cl-002", title: "Podcast Show Notes Generator", type: "agent", price: 0.03, executions: 644, earnings: 66.08, rating: 4.3, status: "published" },
  ],
  pendingPayout: 89.20,
  nextPayoutDate: daysAgo(-5),
};

// ===== LEADERBOARD =====

export const DEV_LEADERBOARD = [
  { rank: 1, name: "Sales Team SDR", creator: "AgentHub", category: "Sales", successRate: 97.2, avgDuration: 2.1, tasksCompleted: 14820, rating: 4.9, model: "claude-sonnet-4-6" },
  { rank: 2, name: "Customer Support Bot", creator: "AgentHub", category: "Support", successRate: 96.8, avgDuration: 1.8, tasksCompleted: 23410, rating: 4.8, model: "claude-sonnet-4-6" },
  { rank: 3, name: "Legal Doc Analyzer", creator: "@emma_ai", category: "Legal", successRate: 95.1, avgDuration: 4.5, tasksCompleted: 8920, rating: 4.7, model: "claude-opus-4-6" },
  { rank: 4, name: "Code Review Agent", creator: "AgentHub", category: "Development", successRate: 94.3, avgDuration: 4.2, tasksCompleted: 11200, rating: 4.7, model: "claude-sonnet-4-6" },
  { rank: 5, name: "SEO Content Writer", creator: "@mark_growth", category: "Marketing", successRate: 93.7, avgDuration: 8.1, tasksCompleted: 6340, rating: 4.6, model: "claude-sonnet-4-6" },
  { rank: 6, name: "Invoice Extractor", creator: "AgentHub", category: "Data", successRate: 93.2, avgDuration: 0.9, tasksCompleted: 31050, rating: 4.5, model: "claude-haiku-4-5" },
  { rank: 7, name: "Meeting Summarizer", creator: "@productteam", category: "Productivity", successRate: 92.8, avgDuration: 3.4, tasksCompleted: 9870, rating: 4.5, model: "gpt-4o" },
  { rank: 8, name: "Proposal Writer", creator: "AgentHub", category: "Sales", successRate: 91.5, avgDuration: 12.3, tasksCompleted: 4210, rating: 4.9, model: "claude-opus-4-6" },
  { rank: 9, name: "Email Responder", creator: "@sarahdev", category: "Communication", successRate: 90.9, avgDuration: 1.4, tasksCompleted: 18700, rating: 4.4, model: "gpt-4o-mini" },
  { rank: 10, name: "Data Pipeline Agent", creator: "@dataops_co", category: "Data", successRate: 90.1, avgDuration: 6.7, tasksCompleted: 5630, rating: 4.3, model: "claude-sonnet-4-6" },
];

// ===== A/B TEST =====

export const DEV_AB_TESTS = [
  {
    id: "ab-001", agentName: "Customer Support Bot", status: "running",
    variantA: { name: "Formal Tone", prompt: "You are a professional customer support agent. Use formal language...", tasks: 156, successRate: 94.2, avgSatisfaction: 4.1, avgDuration: 2.1 },
    variantB: { name: "Friendly Tone", prompt: "You are a friendly, empathetic support buddy. Use casual language...", tasks: 148, successRate: 96.8, avgSatisfaction: 4.6, avgDuration: 1.9 },
    startedAt: daysAgo(3), confidence: 87,
  },
  {
    id: "ab-002", agentName: "Blog Content Writer", status: "completed",
    variantA: { name: "Short Format", prompt: "Write concise blog posts under 800 words...", tasks: 50, successRate: 88.0, avgSatisfaction: 3.8, avgDuration: 4.2 },
    variantB: { name: "Long Format", prompt: "Write comprehensive blog posts 1500-2000 words...", tasks: 50, successRate: 92.0, avgSatisfaction: 4.4, avgDuration: 8.5 },
    startedAt: daysAgo(14), confidence: 95, winner: "B",
  },
];

// ===== AUDIT TRAIL =====

export const DEV_AUDIT_LOG = [
  { id: "audit-01", action: "agent.deployed", actor: "you@company.com", target: "Code Review Agent", details: "Deployed v4 to production", timestamp: hoursAgo(1) },
  { id: "audit-02", action: "task.completed", actor: "Customer Support Bot", target: "Task f1e2d3c4", details: "Resolved order inquiry, 487 tokens", timestamp: hoursAgo(1.5) },
  { id: "audit-03", action: "bundle.deployed", actor: "you@company.com", target: "Sales Team", details: "5 agents created from bundle", timestamp: hoursAgo(3) },
  { id: "audit-04", action: "agent.config_updated", actor: "you@company.com", target: "Blog Content Writer", details: "Changed temperature from 0.7 to 0.8", timestamp: hoursAgo(5) },
  { id: "audit-05", action: "api_key.created", actor: "you@company.com", target: "MCP Server Key", details: "New API key generated", timestamp: hoursAgo(8) },
  { id: "audit-06", action: "task.failed", actor: "Customer Support Bot", target: "Task f1e2d3c4", details: "SKU not found in inventory", timestamp: hoursAgo(10) },
  { id: "audit-07", action: "agent.paused", actor: "you@company.com", target: "Research Assistant", details: "Manually paused by owner", timestamp: hoursAgo(12) },
  { id: "audit-08", action: "webhook.fired", actor: "system", target: "https://hooks.slack.com/...", details: "task.completed event delivered (200)", timestamp: hoursAgo(14) },
  { id: "audit-09", action: "billing.upgraded", actor: "you@company.com", target: "Workspace", details: "Upgraded from Free to Starter ($49/mo)", timestamp: daysAgo(2) },
  { id: "audit-10", action: "member.invited", actor: "you@company.com", target: "dev@company.com", details: "Invited as member role", timestamp: daysAgo(3) },
  { id: "audit-11", action: "usage.threshold", actor: "system", target: "Workspace", details: "80% task limit reached (800/1000)", timestamp: daysAgo(4) },
  { id: "audit-12", action: "agent.created", actor: "you@company.com", target: "Meeting Summarizer", details: "Created from template", timestamp: daysAgo(5) },
];

// ===== PLAYGROUND MESSAGES =====

export const DEV_PLAYGROUND_MESSAGES = [
  { role: "user" as const, content: "A customer says: 'I ordered 3 days ago and my package hasn't arrived yet. Order #ORD-9821. I'm really frustrated.' How would you handle this?" },
  { role: "assistant" as const, content: "Hi there! I completely understand your frustration — waiting for a package you're excited about is never fun.\n\nI just looked up order #ORD-9821, and here's what I found:\n\n**Order Status:** Shipped via FedEx\n**Tracking:** FX-441928374\n**Estimated Delivery:** Tomorrow by end of day\n\nIt looks like there was a slight delay at the regional sorting facility, but your package is back on track. I've also applied a **10% discount code (SORRY10)** to your account for the inconvenience.\n\nWould you like me to set up a delivery notification so you know the moment it arrives?" },
];

// ===== HELPERS =====

function task(
  idSuffix: string,
  agentId: string,
  agentName: string,
  status: string,
  input: string,
  output: any,
  tokensUsed: number,
  modelCalls: number,
  toolCalls: number,
  durationMs: number | null,
  createdAt: Date
) {
  return {
    id: `f1e2d3c4-0000-4000-8000-00000000${idSuffix}`,
    agentId,
    agentName,
    status,
    input: JSON.stringify(typeof input === "string" ? { text: input } : input),
    output: output ? JSON.stringify(output) : null,
    error: status === "failed" || status === "timeout" ? JSON.stringify(output) : null,
    tokensUsed,
    modelCalls,
    toolCalls,
    durationMs,
    priority: "normal",
    createdAt,
    startedAt: status !== "queued" ? new Date(createdAt.getTime() + 200) : null,
    completedAt: ["completed", "failed", "timeout"].includes(status) ? new Date(createdAt.getTime() + (durationMs || 1000)) : null,
    queuedAt: createdAt,
  };
}

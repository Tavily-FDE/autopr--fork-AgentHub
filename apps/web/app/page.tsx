import Link from "next/link";
import { Bot, Zap, Shield, Code, Globe, BarChart3, FileText, Terminal, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Terminal, title: "Autonomous Tools", description: "Agents read files, execute code, search the web, and write outputs — not just chat." },
  { icon: Zap, title: "Instant Deploy", description: "Idea to deployed agent in under 5 minutes. No infrastructure to manage." },
  { icon: Code, title: "REST API & MCP", description: "Full API access plus MCP integration for Cursor, Windsurf, and 20+ tools." },
  { icon: Globe, title: "Website Widget", description: "Embed agents on your website with a single script tag." },
  { icon: Shield, title: "Built-in Controls", description: "Per-agent budgets, usage dashboards, sandboxed execution, and rate limiting." },
  { icon: BarChart3, title: "Real-time Monitoring", description: "Track every task with detailed metrics, tool call history, and performance data." },
];

const tools = [
  { icon: FileText, name: "File Read", description: "Read any file in the workspace" },
  { icon: FileText, name: "File Write", description: "Create and update files" },
  { icon: Terminal, name: "Shell Command", description: "Execute commands in sandbox" },
  { icon: Search, name: "Content Search", description: "Regex search with ripgrep" },
  { icon: Search, name: "File Search", description: "Find files by pattern" },
  { icon: Globe, name: "Web Fetch", description: "Fetch content from URLs" },
  { icon: Globe, name: "Web Search", description: "Search the web for info" },
];

const stats = [
  { value: "5 min", label: "Time to deploy" },
  { value: "7", label: "Autonomous tools" },
  { value: "25", label: "Max reasoning steps" },
  { value: "$0", label: "To start" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="border-b border-border/50">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-[var(--primary)]" />
            <span className="text-sm font-bold tracking-tight">AgentHub</span>
            <Badge variant="default" className="text-[10px]">Pro</Badge>
          </div>
          <nav className="flex items-center gap-3">
            <Link href="/pricing"><Button variant="ghost" size="sm" className="text-xs">Pricing</Button></Link>
            <Link href="/dashboard"><Button size="sm" className="text-xs glow-sm">Dashboard</Button></Link>
          </nav>
        </div>
      </header>

      {/* Launch Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center py-2 px-4">
        <p className="text-sm">
          <span className="font-bold">Launch Special:</span> Get lifetime Pro access for $249
          <Link href="/pricing" className="ml-2 underline underline-offset-2 font-medium">
            Claim your deal &rarr;
          </Link>
        </p>
      </div>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-24 pb-16 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[var(--primary)] opacity-[0.06] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-2xl space-y-6 relative">
          <div className="inline-block rounded-full border border-border/50 bg-secondary/50 px-4 py-1 text-xs font-medium text-muted-foreground">
            Powered by AgentHub Engine
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl gradient-text leading-tight">
            AI Agents That Take Real Actions, Not Just Answer Questions
          </h1>
          <p className="text-base text-muted-foreground max-w-lg mx-auto">
            Deploy autonomous agents that read files, execute code, search the web, and write outputs.
            From chatbot to autonomous worker in 5 minutes.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/dashboard"><Button className="glow-sm">Start Free</Button></Link>
            <Link href="/pricing"><Button variant="outline">Get Lifetime Deal — $249</Button></Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="text-center py-4 rounded-md border border-border/50 bg-card/50">
              <p className="text-2xl font-bold gradient-text">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before/After */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">From Chatbot to Autonomous Agent</h2>
          <p className="text-muted-foreground text-sm mt-2">The difference between answering and doing</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="rounded-lg border border-border/50 p-6 bg-muted/20">
            <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-3">Before: Simple Agent</p>
            <div className="space-y-2 text-sm">
              <div className="rounded-md bg-muted/50 border p-3">User: "Review this code for bugs"</div>
              <div className="rounded-md bg-card border p-3">Agent: "I'd be happy to review code. Please paste it here and I'll analyze it for common issues..."</div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 italic">Just talks. Can't actually read your code.</p>
          </div>
          <div className="rounded-lg border-2 border-primary p-6 bg-primary/5">
            <div className="flex items-center gap-2 mb-3">
              <p className="text-xs uppercase tracking-wide text-primary font-medium">After: AgentHub Pro</p>
              <Badge variant="default" className="text-[10px]">Autonomous</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="rounded-md bg-muted/50 border p-3">User: "Review this code for bugs"</div>
              <div className="rounded-md bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 p-2 text-xs font-mono text-orange-700 dark:text-orange-300">
                Tool: glob **/*.ts &rarr; Found 23 files<br/>
                Tool: file_read src/auth.ts &rarr; 142 lines<br/>
                Tool: grep "password|secret" &rarr; 3 matches<br/>
                Tool: file_read src/db.ts &rarr; 89 lines
              </div>
              <div className="rounded-md bg-card border p-3">Agent: "Found 3 security issues: hardcoded secret on line 42 of auth.ts, SQL injection risk in db.ts:67, missing input validation in api.ts:23. Here are the fixes..."</div>
            </div>
            <p className="text-xs text-primary mt-3 font-medium">Actually reads your code, finds real bugs.</p>
          </div>
        </div>
      </section>

      {/* Autonomous Tools */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">7 Autonomous Tools</h2>
          <p className="text-muted-foreground text-sm mt-2">
            Your agents can use any combination of these tools during task execution
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
          {tools.map((t) => (
            <div key={t.name} className="rounded-md border border-border/50 bg-card p-4 flex items-start gap-3">
              <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <t.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">Everything You Need to Ship AI Agents</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {features.map((f) => (
            <div key={f.title} className="rounded-md border border-border/50 bg-card/80 p-5 space-y-2 hover:glow-sm transition-shadow">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-md bg-[var(--primary)] bg-opacity-10 flex items-center justify-center">
                  <f.icon className="h-4 w-4 text-[var(--primary)]" />
                </div>
                <h3 className="text-sm font-semibold">{f.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-[var(--primary)] opacity-[0.04] blur-[100px] pointer-events-none" />
        <div className="mx-auto max-w-lg space-y-4 relative">
          <h2 className="text-2xl font-bold">Ready to Deploy Autonomous Agents?</h2>
          <p className="text-sm text-muted-foreground">
            Start free. Upgrade to Pro for autonomous tools. Launch special: lifetime deal for $249.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/dashboard"><Button className="glow-sm">Get Started Free</Button></Link>
            <Link href="/pricing"><Button variant="outline">View Pricing</Button></Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AgentHub Pro. Powered by AgentHub Engine.
        </div>
      </footer>
    </div>
  );
}

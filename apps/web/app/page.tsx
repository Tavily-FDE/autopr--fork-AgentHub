import Link from "next/link";
import { Bot, Zap, Shield, Code, Globe, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Bot, title: "Agent Templates", description: "Pre-built templates for support, content, data extraction, research, and more." },
  { icon: Zap, title: "Instant Deploy", description: "Idea to deployed agent in under 5 minutes. No infrastructure to manage." },
  { icon: Code, title: "REST API & MCP", description: "Full API access plus MCP integration for Claude Code, Cursor, and 20+ tools." },
  { icon: Globe, title: "Website Widget", description: "Embed agents on your website with a single script tag." },
  { icon: Shield, title: "Built-in Controls", description: "Per-agent budgets, usage dashboards, and rate limiting." },
  { icon: BarChart3, title: "Real-time Monitoring", description: "Track every task with detailed metrics, logs, and performance data." },
];

const stats = [
  { value: "5 min", label: "Time to deploy" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "6", label: "LLM models" },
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
          </div>
          <nav className="flex items-center gap-3">
            <Link href="/pricing"><Button variant="ghost" size="sm" className="text-xs">Pricing</Button></Link>
            <Link href="/dashboard"><Button size="sm" className="text-xs glow-sm">Dashboard</Button></Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-24 pb-16 text-center relative">
        {/* Extra glow behind hero */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[var(--primary)] opacity-[0.06] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-2xl space-y-6 relative">
          <div className="inline-block rounded-full border border-border/50 bg-secondary/50 px-4 py-1 text-xs font-medium text-muted-foreground">
            Built on open-source Paperclip
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl gradient-text leading-tight">
            Deploy AI Agent Teams in Minutes, Not Months
          </h1>
          <p className="text-base text-muted-foreground max-w-lg mx-auto">
            The managed platform for deploying and orchestrating AI agents.
            Same capabilities enterprises pay $100K+ for — starting free.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/dashboard"><Button className="glow-sm">Get Started</Button></Link>
            <Link href="/pricing"><Button variant="outline">View Pricing</Button></Link>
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
          <h2 className="text-2xl font-bold">Ready to Deploy Your First Agent?</h2>
          <p className="text-sm text-muted-foreground">
            Join developers shipping AI-powered features faster with AgentHub.
          </p>
          <Link href="/dashboard"><Button className="glow-sm">Get Started Free</Button></Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AgentHub. Built on open-source Paperclip.
        </div>
      </footer>
    </div>
  );
}

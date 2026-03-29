"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Bot, ListTodo, Settings, Zap, Plus,
  DollarSign, Search, Sparkles, Building2,
  BarChart3, Plug, Store, FlaskConical, Trophy, Shield, MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
}

const quickActions: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, badge: 4 },
];

const workItems: NavItem[] = [
  { href: "/tasks", label: "Tasks", icon: ListTodo },
  { href: "/agents", label: "Agents", icon: Bot },
  { href: "/playground", label: "Playground", icon: MessageSquare },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/marketplace", label: "Marketplace", icon: Sparkles },
];

const insightsItems: NavItem[] = [
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/activity", label: "Audit Trail", icon: Shield },
];

const companyItems: NavItem[] = [
  { href: "/creator", label: "Creator", icon: Store },
  { href: "/settings/integrations", label: "Integrations", icon: Plug },
  { href: "/settings/billing", label: "Costs", icon: DollarSign },
  { href: "/settings", label: "Settings", icon: Settings },
];

function SidebarSection({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <div className="space-y-0.5">
      {label && (
        <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
      )}
      {items.map((item) => {
        const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge !== undefined && (
              <span className="text-[10px] tabular-nums bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 flex-col border-r sidebar-gradient">
      <div className="flex h-12 items-center justify-between px-4 border-b border-[var(--sidebar-border)]">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-[hsl(var(--primary))]" strokeWidth={2} />
          <span className="text-sm font-bold tracking-tight">AgentHub</span>
        </Link>
        <button className="h-7 w-7 rounded-md flex items-center justify-center hover:bg-accent/50 text-muted-foreground">
          <Search className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="px-3 pt-3 pb-1">
        <Link
          href="/agents/new"
          className="flex items-center gap-2 rounded-md border border-dashed border-border/50 px-3 py-1.5 text-[13px] text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          New Agent
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
        <SidebarSection label="" items={quickActions} />
        <SidebarSection label="Work" items={workItems} />
        <SidebarSection label="Insights" items={insightsItems} />
        <SidebarSection label="Settings" items={companyItems} />
      </nav>

      <div className="border-t border-[var(--sidebar-border)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-[hsl(var(--primary))]/20 flex items-center justify-center text-[10px] font-bold text-[hsl(var(--primary))]">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">My Workspace</p>
            <p className="text-[10px] text-muted-foreground">Starter plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

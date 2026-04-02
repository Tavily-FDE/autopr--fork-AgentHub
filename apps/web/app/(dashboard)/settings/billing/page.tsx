"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEV_USAGE } from "@/lib/dev-data";
import { PRICING } from "@/lib/plans";

export default function BillingPage() {
  const usage = DEV_USAGE;
  const taskPercent = Math.round((usage.taskCount / usage.maxTasks) * 100);
  const [upgrading, setUpgrading] = useState<string | null>(null);

  async function handleUpgrade(priceId: string, isLifetime: boolean) {
    setUpgrading(priceId);
    try {
      const res = await fetch("/api/v1/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, isLifetime }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setUpgrading(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
        <p className="text-muted-foreground">
          Manage your subscription and monitor usage.
        </p>
      </div>

      {/* Launch Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-lg">Launch Special: Lifetime Deal</p>
            <p className="text-purple-100 text-sm">
              Pay once, use forever. Limited to first 100 buyers.
            </p>
          </div>
          <Badge className="bg-white text-purple-700 hover:bg-white">
            Limited Time
          </Badge>
        </div>
      </div>

      {/* Current Plan Stats */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                You are on the{" "}
                {usage.plan.charAt(0).toUpperCase() + usage.plan.slice(1)} plan.
              </CardDescription>
            </div>
            <Badge variant="default">
              {usage.plan.charAt(0).toUpperCase() + usage.plan.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Agents</p>
              <p className="text-lg font-semibold">
                {usage.agentCount} / {usage.plan === "free" ? "3" : "Unlimited"}
              </p>
              {usage.plan === "free" && (
                <div className="h-2 rounded-full bg-muted mt-1">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{
                      width: `${Math.min((usage.agentCount / 3) * 100, 100)}%`,
                    }}
                  />
                </div>
              )}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tasks This Month</p>
              <p className="text-lg font-semibold">
                {usage.taskCount.toLocaleString()} /{" "}
                {usage.maxTasks.toLocaleString()}
              </p>
              <div className="h-2 rounded-full bg-muted mt-1">
                <div
                  className={`h-2 rounded-full ${taskPercent >= 90 ? "bg-destructive" : taskPercent >= 70 ? "bg-yellow-500" : "bg-primary"}`}
                  style={{ width: `${taskPercent}%` }}
                />
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tokens Used</p>
              <p className="text-lg font-semibold">
                {usage.tokensUsed.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Estimated Cost</p>
              <p className="text-lg font-semibold">${usage.estimatedCost}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plan Cards */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Choose Your Plan</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {/* Free */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Free</CardTitle>
              <CardDescription>$0/month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>3 agents</p>
              <p>100 tasks/month</p>
              <p>Simple LLM responses only</p>
              <p className="text-muted-foreground">No autonomous tools</p>
              <Button variant="outline" className="w-full mt-4" disabled>
                {usage.plan === "free" ? "Current Plan" : "Downgrade"}
              </Button>
            </CardContent>
          </Card>

          {/* Pro */}
          <Card className="border-primary ring-2 ring-primary relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary">Most Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle className="text-lg">Pro</CardTitle>
              <CardDescription>
                <span className="text-2xl font-bold text-foreground">$29</span>
                /month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="font-medium">Everything in Free, plus:</p>
              <p>Unlimited agents</p>
              <p>1,000 tasks/month</p>
              <p className="font-medium text-primary">
                All 7 autonomous tools
              </p>
              <p>File read/write, bash, grep, web search</p>
              <div className="space-y-2 mt-4">
                <Button
                  className="w-full"
                  onClick={() =>
                    handleUpgrade(
                      process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID || "",
                      false
                    )
                  }
                  disabled={upgrading !== null}
                >
                  {upgrading ? "Redirecting..." : "Upgrade to Pro"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary"
                  onClick={() =>
                    handleUpgrade(
                      process.env.NEXT_PUBLIC_STRIPE_PRO_LIFETIME_PRICE_ID ||
                        "",
                      true
                    )
                  }
                  disabled={upgrading !== null}
                >
                  Lifetime Deal — ${PRICING.pro.lifetime}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Team */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Team</CardTitle>
              <CardDescription>
                <span className="text-2xl font-bold text-foreground">$79</span>
                /seat/month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="font-medium">Everything in Pro, plus:</p>
              <p>5,000 tasks/month</p>
              <p>Priority queue</p>
              <p>Custom skill creation</p>
              <p>Team collaboration</p>
              <div className="space-y-2 mt-4">
                <Button
                  className="w-full"
                  onClick={() =>
                    handleUpgrade(
                      process.env.NEXT_PUBLIC_STRIPE_TEAM_MONTHLY_PRICE_ID ||
                        "",
                      false
                    )
                  }
                  disabled={upgrading !== null}
                >
                  Upgrade to Team
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    handleUpgrade(
                      process.env.NEXT_PUBLIC_STRIPE_TEAM_LIFETIME_PRICE_ID ||
                        "",
                      true
                    )
                  }
                  disabled={upgrading !== null}
                >
                  Lifetime (3 seats) — ${PRICING.team.lifetime}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enterprise */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Enterprise</CardTitle>
              <CardDescription>Custom pricing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="font-medium">Everything in Team, plus:</p>
              <p>Unlimited tasks</p>
              <p>Self-hosted deployment</p>
              <p>SSO / SAML</p>
              <p>Dedicated support + SLA</p>
              <Button variant="outline" className="w-full mt-4">
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

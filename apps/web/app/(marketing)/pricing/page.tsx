import Link from "next/link";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try AgentHub with basic agents",
    features: [
      { text: "3 agents", included: true },
      { text: "100 tasks/month", included: true },
      { text: "MCP & REST API", included: true },
      { text: "Simple LLM responses", included: true },
      { text: "Autonomous tools", included: false },
      { text: "Priority queue", included: false },
    ],
    cta: "Start Free",
    ctaLink: "/sign-up",
    highlighted: false,
    lifetime: null,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Autonomous agents with full tool access",
    features: [
      { text: "Unlimited agents", included: true },
      { text: "1,000 tasks/month", included: true },
      { text: "All 7 autonomous tools", included: true },
      { text: "File read/write, bash, grep, glob", included: true },
      { text: "Web search & fetch", included: true },
      { text: "Tool call history & viewer", included: true },
    ],
    cta: "Upgrade to Pro",
    ctaLink: "/sign-up",
    highlighted: true,
    lifetime: { price: "$249", label: "Lifetime Deal", remaining: 100 },
  },
  {
    name: "Team",
    price: "$79",
    period: "/seat/month",
    description: "For teams building with AI agents",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "5,000 tasks/month", included: true },
      { text: "Priority task queue", included: true },
      { text: "Custom skill creation", included: true },
      { text: "Team collaboration", included: true },
      { text: "Shared agent library", included: true },
    ],
    cta: "Upgrade to Team",
    ctaLink: "/sign-up",
    highlighted: false,
    lifetime: {
      price: "$599",
      label: "Lifetime (3 seats)",
      remaining: 50,
    },
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Self-hosted with full control",
    features: [
      { text: "Everything in Team", included: true },
      { text: "Unlimited tasks", included: true },
      { text: "Self-hosted deployment", included: true },
      { text: "SSO / SAML", included: true },
      { text: "Dedicated support + SLA", included: true },
      { text: "Custom integrations", included: true },
    ],
    cta: "Contact Sales",
    ctaLink: "mailto:hello@agenthub.ai",
    highlighted: false,
    lifetime: null,
  },
];

const comparisonRows = [
  { feature: "Agents", free: "3", pro: "Unlimited", team: "Unlimited", enterprise: "Unlimited" },
  { feature: "Tasks/month", free: "100", pro: "1,000", team: "5,000", enterprise: "Unlimited" },
  { feature: "Autonomous tools", free: "No", pro: "All 7", team: "All 7", enterprise: "All 7" },
  { feature: "File read/write", free: "No", pro: "Yes", team: "Yes", enterprise: "Yes" },
  { feature: "Shell commands", free: "No", pro: "Yes", team: "Yes", enterprise: "Yes" },
  { feature: "Web search/fetch", free: "No", pro: "Yes", team: "Yes", enterprise: "Yes" },
  { feature: "Tool call viewer", free: "No", pro: "Yes", team: "Yes", enterprise: "Yes" },
  { feature: "Priority queue", free: "No", pro: "No", team: "Yes", enterprise: "Yes" },
  { feature: "Custom skills", free: "No", pro: "No", team: "Yes", enterprise: "Yes" },
  { feature: "Self-hosted", free: "No", pro: "No", team: "No", enterprise: "Yes" },
  { feature: "SSO / SAML", free: "No", pro: "No", team: "No", enterprise: "Yes" },
  { feature: "Support", free: "Community", pro: "Email (24h)", team: "Priority (4h)", enterprise: "Dedicated + SLA" },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Launch Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white text-center mb-12">
        <p className="text-2xl font-bold">Launch Special: Lifetime Deals</p>
        <p className="text-purple-100 mt-1">
          Pay once, use forever. Limited availability — first come, first served.
        </p>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Start free. Add autonomous tools when you need real power.
        </p>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={
              plan.highlighted ? "border-primary shadow-lg relative" : ""
            }
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary">Most Popular</Badge>
              </div>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div>
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li
                    key={f.text}
                    className="flex items-center gap-2 text-sm"
                  >
                    {f.included ? (
                      <Check className="h-4 w-4 text-primary shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/40 shrink-0" />
                    )}
                    <span
                      className={
                        f.included ? "" : "text-muted-foreground/60"
                      }
                    >
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="space-y-2">
                <Link href={plan.ctaLink} className="block">
                  <Button
                    className="w-full"
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </Link>
                {plan.lifetime && (
                  <Link href={plan.ctaLink} className="block">
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary"
                    >
                      {plan.lifetime.label} — {plan.lifetime.price}
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="max-w-5xl mx-auto mt-20">
        <h2 className="text-2xl font-bold text-center mb-8">
          Feature Comparison
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium">Feature</th>
                <th className="text-center py-3 px-4 font-medium">Free</th>
                <th className="text-center py-3 px-4 font-medium text-primary">
                  Pro
                </th>
                <th className="text-center py-3 px-4 font-medium">Team</th>
                <th className="text-center py-3 px-4 font-medium">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="border-b">
                  <td className="py-3 px-4 text-muted-foreground">
                    {row.feature}
                  </td>
                  <td className="py-3 px-4 text-center">{formatCell(row.free)}</td>
                  <td className="py-3 px-4 text-center font-medium">
                    {formatCell(row.pro)}
                  </td>
                  <td className="py-3 px-4 text-center">{formatCell(row.team)}</td>
                  <td className="py-3 px-4 text-center">
                    {formatCell(row.enterprise)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto mt-20">
        <h2 className="text-2xl font-bold text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <FaqItem
            q="What are autonomous tools?"
            a="Autonomous tools let your agents take real actions: read and write files, execute shell commands, search the web, and more. Instead of just generating text, your agents can actually interact with code and data."
          />
          <FaqItem
            q="What is a lifetime deal?"
            a="Pay once ($249 for Pro, $599 for Team), use AgentHub forever. No monthly fees. This is a limited launch offer — once all spots are claimed, it's gone."
          />
          <FaqItem
            q="Can I upgrade or downgrade anytime?"
            a="Yes. You can switch plans at any time. If you upgrade mid-cycle, you'll be charged the prorated difference. Lifetime deals cannot be downgraded."
          />
          <FaqItem
            q="Is my data safe?"
            a="Yes. Agent tasks run in sandboxed environments. Tool execution is scoped to your workspace directory. We use Microsoft Fabric SQL with enterprise-grade encryption and row-level security."
          />
        </div>
      </div>
    </div>
  );
}

function formatCell(value: string) {
  if (value === "Yes")
    return <Check className="h-4 w-4 text-primary mx-auto" />;
  if (value === "No")
    return <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
  return value;
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div>
      <h3 className="font-medium">{q}</h3>
      <p className="text-sm text-muted-foreground mt-1">{a}</p>
    </div>
  );
}

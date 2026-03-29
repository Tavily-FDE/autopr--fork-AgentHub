import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for experimenting",
    features: ["1 agent", "100 tasks/month", "1 team member", "MCP & REST API", "7-day log retention", "Community support"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "For developers shipping AI features",
    features: ["3 agents", "1,000 tasks/month", "3 team members", "Sequential workflows", "30-day log retention", "Email support (48h)"],
    cta: "Start Trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$149",
    period: "/month",
    description: "For teams scaling AI operations",
    features: ["10 agents", "10,000 tasks/month", "10 team members", "All workflow types", "90-day log retention", "Priority support (4h)", "No widget badge"],
    cta: "Start Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced needs",
    features: ["Unlimited agents", "Unlimited tasks", "Unlimited members", "White-label widget", "Custom retention", "Dedicated support + SLA", "SSO/SAML", "SOC 2"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
        <p className="text-lg text-muted-foreground mt-2">Start free. Scale as you grow. No hidden fees.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.highlighted ? "border-primary shadow-lg" : ""}>
            {plan.highlighted && (
              <div className="bg-primary text-primary-foreground text-center py-1 text-xs font-medium rounded-t-lg">
                Most Popular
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
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/sign-up" className="block">
                <Button className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

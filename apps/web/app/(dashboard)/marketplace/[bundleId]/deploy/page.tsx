"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DeployProgress } from "@/components/marketplace/deploy-progress";
import { DEV_BUNDLES } from "@/lib/dev-data";

export default function DeployWizardPage() {
  const params = useParams();
  const router = useRouter();
  const bundle = DEV_BUNDLES.find((b) => b.id === params.bundleId);

  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState("");
  const [rentalType, setRentalType] = useState<"trial" | "monthly" | "goal">("trial");
  const [deployedCount, setDeployedCount] = useState(0);
  const [done, setDone] = useState(false);

  // Simulate deployment animation
  useEffect(() => {
    if (step === 4 && bundle && deployedCount < bundle.agents.length) {
      const timer = setTimeout(() => setDeployedCount((c) => c + 1), 800);
      return () => clearTimeout(timer);
    }
    if (step === 4 && bundle && deployedCount >= bundle.agents.length) {
      setTimeout(() => setDone(true), 500);
    }
  }, [step, deployedCount, bundle]);

  if (!bundle) return <p>Bundle not found</p>;

  if (step === 1) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <div className="text-center space-y-2">
          <Zap className="h-10 w-10 text-[hsl(var(--primary))] mx-auto" />
          <h1 className="text-xl font-bold">Deploy {bundle.name}</h1>
          <p className="text-sm text-muted-foreground">{bundle.agentCount} agents will be created and deployed automatically.</p>
        </div>
        <div className="rounded-md border border-border/50 card-gradient p-4 space-y-2">
          {bundle.agents.map((a, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <div className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />
              <span className="font-medium">{a.role}</span>
              <span className="text-xs text-muted-foreground ml-auto">{a.model}</span>
            </div>
          ))}
        </div>
        <Button className="w-full glow-sm" onClick={() => setStep(2)}>Continue</Button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold">Customize (Optional)</h1>
          <p className="text-sm text-muted-foreground">Your company name will be added to all agent system prompts.</p>
        </div>
        <div className="space-y-3">
          <Label className="text-xs">Company Name</Label>
          <Input placeholder="e.g., Acme Corp" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
          <Button className="flex-1 glow-sm" onClick={() => setStep(3)}>Continue</Button>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold">Choose Plan</h1>
        </div>
        <div className="space-y-3">
          {[
            { type: "trial" as const, title: "7-Day Free Trial", desc: "No credit card required", price: "Free" },
            { type: "monthly" as const, title: "Monthly", desc: "Cancel anytime", price: `$${bundle.price}/mo` },
            { type: "goal" as const, title: "Goal-Based", desc: "Pay until goal is reached", price: `$${bundle.price}/mo` },
          ].map((plan) => (
            <button
              key={plan.type}
              className={`w-full rounded-md border p-4 text-left transition-all ${
                rentalType === plan.type ? "border-[hsl(var(--primary))] glow-sm" : "border-border/50 hover:border-border"
              }`}
              onClick={() => setRentalType(plan.type)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{plan.title}</p>
                  <p className="text-xs text-muted-foreground">{plan.desc}</p>
                </div>
                <span className="text-sm font-bold">{plan.price}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Back</Button>
          <Button className="flex-1 glow-sm" onClick={() => setStep(4)}>Deploy Now</Button>
        </div>
      </div>
    );
  }

  if (step === 4 && !done) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold">Deploying {bundle.name}...</h1>
          <p className="text-sm text-muted-foreground">Creating and configuring your agent team.</p>
        </div>
        <DeployProgress agents={bundle.agents} deployedCount={deployedCount} done={false} />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto py-12 space-y-6 text-center">
      <CheckCircle className="h-16 w-16 text-green-400 mx-auto" />
      <h1 className="text-2xl font-bold">Your {bundle.name} is Live!</h1>
      <p className="text-sm text-muted-foreground">
        {bundle.agentCount} agents deployed and ready to work.
        {companyName && ` Configured for ${companyName}.`}
      </p>
      <DeployProgress agents={bundle.agents} deployedCount={bundle.agents.length} done={true} />
      <div className="flex gap-3 justify-center pt-4">
        <Button className="glow-sm" onClick={() => router.push("/dashboard")}>Open Dashboard</Button>
        <Button variant="outline" onClick={() => router.push("/companies")}>View Companies</Button>
      </div>
    </div>
  );
}

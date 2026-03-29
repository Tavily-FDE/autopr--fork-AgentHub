import { FlaskConical, TrendingUp, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/dashboard/metric-card";
import { DEV_AB_TESTS } from "@/lib/dev-data";

export default function ABTestPage() {
  const tests = DEV_AB_TESTS;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-[hsl(var(--primary))]" /> A/B Testing
        </h1>
        <p className="text-sm text-muted-foreground">Compare prompt variants to find what performs best.</p>
      </div>

      {tests.map((test) => (
        <div key={test.id} className="rounded-md border border-border/50 card-gradient p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold">{test.agentName}</h2>
              <Badge variant={test.status === "running" ? "default" : "success"} className="text-[9px]">
                {test.status === "running" ? "Running" : `Winner: Variant ${test.winner}`}
              </Badge>
              {test.confidence && <span className="text-[10px] text-muted-foreground">{test.confidence}% confidence</span>}
            </div>
            <span className="text-xs text-muted-foreground">Started {new Date(test.startedAt).toLocaleDateString()}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Variant A */}
            <div className={`rounded-md border p-4 space-y-3 ${test.winner === "A" ? "border-green-500/50 glow-sm" : "border-border/50"}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">A: {test.variantA.name}</span>
                {test.winner === "A" && <Award className="h-4 w-4 text-green-400" />}
              </div>
              <p className="text-[10px] text-muted-foreground line-clamp-2">{test.variantA.prompt}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold">{test.variantA.successRate}%</p>
                  <p className="text-[9px] text-muted-foreground">Success</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{test.variantA.avgSatisfaction}</p>
                  <p className="text-[9px] text-muted-foreground">Satisfaction</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{test.variantA.tasks}</p>
                  <p className="text-[9px] text-muted-foreground">Tasks</p>
                </div>
              </div>
            </div>

            {/* Variant B */}
            <div className={`rounded-md border p-4 space-y-3 ${test.winner === "B" ? "border-green-500/50 glow-sm" : "border-border/50"}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">B: {test.variantB.name}</span>
                {test.winner === "B" && <Award className="h-4 w-4 text-green-400" />}
              </div>
              <p className="text-[10px] text-muted-foreground line-clamp-2">{test.variantB.prompt}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold">{test.variantB.successRate}%</p>
                  <p className="text-[9px] text-muted-foreground">Success</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{test.variantB.avgSatisfaction}</p>
                  <p className="text-[9px] text-muted-foreground">Satisfaction</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{test.variantB.tasks}</p>
                  <p className="text-[9px] text-muted-foreground">Tasks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

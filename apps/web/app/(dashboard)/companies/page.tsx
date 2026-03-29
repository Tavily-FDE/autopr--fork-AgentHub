import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/ui/status-icon";
import { DEV_BUNDLE_DEPLOYMENTS } from "@/lib/dev-data";

export default function CompaniesPage() {
  const deployments = DEV_BUNDLE_DEPLOYMENTS;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">My Companies</h1>
          <p className="text-sm text-muted-foreground">Manage your deployed agent teams.</p>
        </div>
        <Link href="/marketplace">
          <Button size="sm" className="h-8 text-xs glow-sm">Browse Marketplace</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {deployments.map((dep) => (
          <div key={dep.id} className="rounded-md border border-border/50 card-gradient p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <StatusDot status={dep.status === "active" ? "deployed" : "paused"} />
                <div>
                  <h3 className="text-sm font-semibold">{dep.bundleName}</h3>
                  <p className="text-xs text-muted-foreground">
                    {dep.agentCount} agents &middot; {dep.rentalType} &middot; Deployed {new Date(dep.deployedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold">{dep.monthlySpend}</p>
                  <p className="text-xs text-muted-foreground">{dep.tasksCompleted} tasks</p>
                </div>
                <Badge variant={dep.status === "active" ? "success" : "secondary"}>{dep.status}</Badge>
              </div>
            </div>

            {dep.rentalType === "goal" && dep.goalTarget && (
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Goal progress</span>
                  <span>{dep.goalProgress} / {dep.goalTarget}</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted">
                  <div
                    className="h-1.5 rounded-full bg-[hsl(var(--primary))] transition-all"
                    style={{ width: `${((dep.goalProgress || 0) / dep.goalTarget) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-3">
              <Button variant="outline" size="sm" className="h-7 text-xs">View Agents</Button>
              <Button variant="outline" size="sm" className="h-7 text-xs">
                {dep.status === "active" ? "Pause" : "Resume"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

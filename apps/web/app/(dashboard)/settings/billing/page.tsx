import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEV_USAGE } from "@/lib/dev-data";

export default function BillingPage() {
  const usage = DEV_USAGE;
  const taskPercent = Math.round((usage.taskCount / usage.maxTasks) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
        <p className="text-muted-foreground">Manage your subscription and monitor usage.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are on the {usage.plan.charAt(0).toUpperCase() + usage.plan.slice(1)} plan.</CardDescription>
            </div>
            <Badge variant="default">{usage.plan.charAt(0).toUpperCase() + usage.plan.slice(1)}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Agents</p>
              <p className="text-lg font-semibold">{usage.agentCount} / 3</p>
              <div className="h-2 rounded-full bg-muted mt-1">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${Math.min((usage.agentCount / 3) * 100, 100)}%` }} />
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tasks This Month</p>
              <p className="text-lg font-semibold">{usage.taskCount.toLocaleString()} / {usage.maxTasks.toLocaleString()}</p>
              <div className="h-2 rounded-full bg-muted mt-1">
                <div className={`h-2 rounded-full ${taskPercent >= 90 ? 'bg-destructive' : taskPercent >= 70 ? 'bg-yellow-500' : 'bg-primary'}`} style={{ width: `${taskPercent}%` }} />
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tokens Used</p>
              <p className="text-lg font-semibold">{usage.tokensUsed.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Estimated Cost</p>
              <p className="text-lg font-semibold">${usage.estimatedCost}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Starter</CardTitle>
            <CardDescription>$49/month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>3 agents</p>
            <p>1,000 tasks/month</p>
            <p>3 team members</p>
            <p>30-day log retention</p>
            <Button variant="outline" className="w-full mt-4" disabled>Current Plan</Button>
          </CardContent>
        </Card>
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="text-lg">Pro</CardTitle>
            <CardDescription>$149/month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>10 agents</p>
            <p>10,000 tasks/month</p>
            <p>10 team members</p>
            <p>90-day log retention</p>
            <Button className="w-full mt-4">Upgrade</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Enterprise</CardTitle>
            <CardDescription>Custom pricing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>Unlimited agents</p>
            <p>Unlimited tasks</p>
            <p>Unlimited team members</p>
            <p>Custom log retention</p>
            <Button variant="outline" className="w-full mt-4">Contact Sales</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

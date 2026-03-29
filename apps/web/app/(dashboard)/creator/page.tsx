import Link from "next/link";
import { Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/marketplace/star-rating";
import { DEV_CREATOR } from "@/lib/dev-data";

export default function CreatorPage() {
  const creator = DEV_CREATOR;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Creator Dashboard</h1>
          <p className="text-sm text-muted-foreground">Publish agents and earn 70% of every execution.</p>
        </div>
        <Link href="/creator/publish">
          <Button size="sm" className="h-8 text-xs glow-sm"><Plus className="mr-1.5 h-3.5 w-3.5" />Publish Agent</Button>
        </Link>
      </div>

      {/* Earnings */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <MetricCard title="Total Earnings" value={`$${creator.totalEarnings.toFixed(2)}`} subtitle="all time" />
        <MetricCard title="Total Executions" value={creator.totalExecutions.toLocaleString()} subtitle="across all agents" />
        <MetricCard title="Pending Payout" value={`$${creator.pendingPayout.toFixed(2)}`} subtitle={`Next: ${new Date(creator.nextPayoutDate).toLocaleDateString()}`} />
        <MetricCard title="Revenue Share" value="70%" subtitle="you keep" breakdown="30% platform fee" />
      </div>

      {/* Listings */}
      <div className="rounded-md border border-border/50 card-gradient">
        <div className="px-4 py-3 border-b border-border/50">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Your Listings</p>
        </div>
        <div>
          {creator.listings.map((listing) => (
            <div key={listing.id} className="flex items-center gap-3 px-4 py-3 border-b border-border/30 last:border-0">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{listing.title}</p>
                  <Badge variant={listing.status === "published" ? "success" : "secondary"} className="text-[9px]">{listing.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">${listing.price}/execution &middot; {listing.type}</p>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
                <span className="tabular-nums">{listing.executions.toLocaleString()} runs</span>
                <span className="tabular-nums text-green-400 font-medium">${listing.earnings.toFixed(2)}</span>
                <StarRating rating={listing.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="rounded-md border border-border/50 card-gradient p-5 space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">How Creator Program Works</p>
        <div className="grid md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold gradient-text mb-1">1</div>
            <p className="text-xs font-medium">Build & Test</p>
            <p className="text-[10px] text-muted-foreground">Create an agent, test it, refine the prompt</p>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text mb-1">2</div>
            <p className="text-xs font-medium">Publish</p>
            <p className="text-[10px] text-muted-foreground">Set your price and publish to marketplace</p>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text mb-1">3</div>
            <p className="text-xs font-medium">Earn</p>
            <p className="text-[10px] text-muted-foreground">Get 70% of every execution revenue</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Users, Zap, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BundleRoster } from "@/components/marketplace/bundle-roster";
import { StarRating } from "@/components/marketplace/star-rating";
import { DEV_BUNDLES } from "@/lib/dev-data";

export default function BundleDetailPage({ params }: { params: { bundleId: string } }) {
  const bundle = DEV_BUNDLES.find((b) => b.id === params.bundleId);
  if (!bundle) notFound();

  const humanCost = bundle.agentCount * 5000;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/marketplace" className="hover:text-foreground">Marketplace</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>{bundle.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{bundle.name}</h1>
            <Badge variant="secondary">{bundle.industry}</Badge>
          </div>
          <p className="text-sm text-muted-foreground max-w-lg">{bundle.description}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" />{bundle.agentCount} agents</span>
            <span>{bundle.usageCount.toLocaleString()} teams deployed</span>
            <StarRating rating={bundle.rating} count={bundle.ratingCount} />
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Main */}
        <div className="flex-1 min-w-0 space-y-6">
          <BundleRoster agents={bundle.agents} />

          {/* Reviews */}
          <div className="rounded-md border border-border/50 card-gradient p-4 space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Reviews</p>
            {bundle.reviews.map((review, i) => (
              <div key={i} className="border-b border-border/30 last:border-0 pb-3 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <StarRating rating={review.rating} />
                  <span className="text-xs font-medium">{review.author}</span>
                </div>
                <p className="text-xs text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="rounded-md border border-border/50 card-gradient p-5 space-y-4 sticky top-6">
            <div className="text-center">
              <p className="text-3xl font-bold">${bundle.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
              <p className="text-xs text-muted-foreground mt-1">{bundle.agentCount} agents included</p>
            </div>

            <Link href={`/marketplace/${bundle.id}/deploy`}>
              <Button className="w-full glow-sm">
                <Zap className="mr-2 h-4 w-4" /> Deploy Now
              </Button>
            </Link>
            <Link href={`/marketplace/${bundle.id}/deploy?trial=true`}>
              <Button variant="outline" className="w-full mt-2">Try Free for 7 Days</Button>
            </Link>

            <div className="border-t border-border/30 pt-4 space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">vs Hiring Humans</p>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{bundle.agentCount} employees</span>
                <span className="line-through text-muted-foreground">${humanCost.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">AgentHub</span>
                <span className="font-bold text-green-400">${bundle.price}/mo</span>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span>You save</span>
                <span className="text-green-400">{Math.round(((humanCost - bundle.price) / humanCost) * 100)}%</span>
              </div>
            </div>

            <div className="border-t border-border/30 pt-3 space-y-1 text-xs text-muted-foreground">
              <p>Cancel anytime</p>
              <p>No credit card for trial</p>
              <p>Deploy in under 30 seconds</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

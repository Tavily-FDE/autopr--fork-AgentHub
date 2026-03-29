import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { BundleCard } from "@/components/marketplace/bundle-card";
import { DEV_BUNDLES } from "@/lib/dev-data";

const industries = ["All", "SaaS", "Marketing", "Development", "E-commerce", "Content", "Sales"];

export default function MarketplacePage() {
  const bundles = DEV_BUNDLES;

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="text-center py-6">
        <h1 className="text-2xl font-bold gradient-text">Deploy an AI Company in 30 Seconds</h1>
        <p className="text-sm text-muted-foreground mt-1">Pre-built agent teams ready to work. No configuration needed.</p>
      </div>

      {/* Search + Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search bundles..." className="pl-9 h-8 text-xs" />
        </div>
        <div className="flex items-center gap-1">
          {industries.map((ind) => (
            <button
              key={ind}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                ind === "All" ? "bg-[hsl(var(--primary))] text-white" : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Social Proof */}
      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground py-2">
        <span><strong className="text-foreground">3,847</strong> companies deployed</span>
        <span><strong className="text-foreground">284K</strong> tasks completed</span>
        <span><strong className="text-foreground">$1.2M</strong> saved by users</span>
      </div>

      {/* Bundle Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {bundles.map((bundle, i) => (
          <BundleCard
            key={bundle.id}
            id={bundle.id}
            name={bundle.name}
            description={bundle.description}
            industry={bundle.industry}
            agentCount={bundle.agentCount}
            price={bundle.price}
            rating={bundle.rating}
            ratingCount={bundle.ratingCount}
            usageCount={bundle.usageCount}
            featured={i === 0 || i === 5}
          />
        ))}
      </div>

      {/* Creator CTA */}
      <div className="rounded-md border border-border/50 card-gradient p-6 text-center">
        <p className="text-sm font-semibold">Build agents. Sell them. Earn 70% revenue.</p>
        <p className="text-xs text-muted-foreground mt-1">Publish your agents to the marketplace and earn per execution.</p>
      </div>
    </div>
  );
}

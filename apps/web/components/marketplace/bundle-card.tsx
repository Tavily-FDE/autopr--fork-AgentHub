import Link from "next/link";
import { Bot, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "./star-rating";

interface BundleCardProps {
  id: string;
  name: string;
  description: string;
  industry: string;
  agentCount: number;
  price: number;
  rating: number;
  ratingCount: number;
  usageCount: number;
  featured?: boolean;
}

export function BundleCard({ id, name, description, industry, agentCount, price, rating, ratingCount, usageCount, featured }: BundleCardProps) {
  return (
    <Link href={`/marketplace/${id}`}>
      <div className="group rounded-md border border-border/50 card-gradient p-5 space-y-3 hover:glow-sm transition-all cursor-pointer relative overflow-hidden">
        {featured && (
          <div className="absolute top-0 right-0 bg-[var(--primary)] text-[10px] font-bold text-white px-2 py-0.5 rounded-bl-md">
            POPULAR
          </div>
        )}

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-md bg-[hsl(var(--primary))]/10 flex items-center justify-center">
              <Bot className="h-5 w-5 text-[hsl(var(--primary))]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">{name}</h3>
              <Badge variant="secondary" className="text-[9px] font-normal mt-0.5">{industry}</Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold">${price}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" />{agentCount} agents</span>
            <span>{usageCount.toLocaleString()} deployed</span>
          </div>
          <StarRating rating={rating} count={ratingCount} />
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[10px] text-muted-foreground">7-day free trial</span>
          <span className="text-xs font-medium text-[hsl(var(--primary))] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Deploy <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

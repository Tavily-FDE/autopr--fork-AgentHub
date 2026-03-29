import { Trophy, TrendingUp, Zap, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/marketplace/star-rating";
import { DEV_LEADERBOARD } from "@/lib/dev-data";

export default function LeaderboardPage() {
  const agents = DEV_LEADERBOARD;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-400" /> Agent Leaderboard
        </h1>
        <p className="text-sm text-muted-foreground">Top performing agents across the platform, ranked by success rate.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-3">
        {agents.slice(0, 3).map((agent, i) => (
          <div key={agent.rank} className={`rounded-md border border-border/50 card-gradient p-4 text-center ${i === 0 ? "glow-sm" : ""}`}>
            <div className={`text-2xl font-bold mb-1 ${i === 0 ? "text-yellow-400" : i === 1 ? "text-gray-300" : "text-orange-400"}`}>
              #{agent.rank}
            </div>
            <p className="text-sm font-semibold">{agent.name}</p>
            <p className="text-[10px] text-muted-foreground">{agent.creator}</p>
            <div className="mt-2 flex items-center justify-center">
              <span className="text-xl font-bold gradient-text">{agent.successRate}%</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{agent.tasksCompleted.toLocaleString()} tasks</p>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div className="rounded-md border border-border/50 card-gradient overflow-hidden">
        <div className="px-4 py-2.5 border-b border-border/50 flex items-center gap-4 text-xs text-muted-foreground">
          <span>Top {agents.length} agents</span>
          <span>Updated hourly</span>
        </div>
        <div>
          {agents.map((agent) => (
            <div key={agent.rank} className="flex items-center gap-3 px-4 py-2.5 border-b border-border/30 last:border-0 hover:bg-accent/30 transition-colors">
              <span className={`text-sm font-bold w-6 text-center tabular-nums ${
                agent.rank === 1 ? "text-yellow-400" : agent.rank === 2 ? "text-gray-300" : agent.rank === 3 ? "text-orange-400" : "text-muted-foreground"
              }`}>
                {agent.rank}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{agent.name}</p>
                  <Badge variant="secondary" className="text-[9px] font-normal">{agent.category}</Badge>
                </div>
                <p className="text-[10px] text-muted-foreground">{agent.creator}</p>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground shrink-0">
                <div className="text-right w-14">
                  <p className={`font-semibold ${agent.successRate >= 95 ? "text-green-400" : agent.successRate >= 90 ? "text-yellow-400" : "text-foreground"}`}>
                    {agent.successRate}%
                  </p>
                  <p className="text-[9px]">success</p>
                </div>
                <div className="text-right w-14">
                  <p className="font-medium">{agent.avgDuration}s</p>
                  <p className="text-[9px]">avg time</p>
                </div>
                <div className="text-right w-16">
                  <p className="font-medium tabular-nums">{agent.tasksCompleted.toLocaleString()}</p>
                  <p className="text-[9px]">tasks</p>
                </div>
                <StarRating rating={agent.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agents } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { getPlanLimits } from "@agenthub/config";

export async function POST(request: NextRequest, { params }: { params: { agentId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const [agent] = await db
    .select()
    .from(agents)
    .where(and(eq(agents.id, params.agentId), eq(agents.workspaceId, authCtx.workspaceId)))
    .limit(1);

  if (!agent) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Agent not found" } }, { status: 404 });
  }

  if (!["draft", "paused", "error"].includes(agent.status)) {
    return NextResponse.json(
      { error: { code: "CONFLICT", message: `Cannot deploy agent in ${agent.status} state` } },
      { status: 409 }
    );
  }

  // Check plan limits
  const limits = getPlanLimits(authCtx.plan);
  const deployedAgents = await db
    .select()
    .from(agents)
    .where(and(eq(agents.workspaceId, authCtx.workspaceId), eq(agents.status, "deployed")));

  if (deployedAgents.length >= limits.maxAgents) {
    return NextResponse.json(
      { error: { code: "PLAN_LIMIT_EXCEEDED", message: `Your ${authCtx.plan} plan allows ${limits.maxAgents} deployed agent(s)` } },
      { status: 402 }
    );
  }

  // Validate config
  const rawConfig = agent.config;
  const config = typeof rawConfig === "string" ? JSON.parse(rawConfig) : (rawConfig as Record<string, any>);
  if (!config?.systemPrompt || !config?.model) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Agent must have a system prompt and model before deploying" } },
      { status: 400 }
    );
  }

  await db
    .update(agents)
    .set({ status: "deployed", deployedAt: new Date(), updatedAt: new Date() })
    .where(eq(agents.id, params.agentId));

  const [updated] = await db.select().from(agents).where(eq(agents.id, params.agentId)).limit(1);
  return NextResponse.json(updated);
}

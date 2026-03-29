import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agents } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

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

  if (agent.status !== "deployed") {
    return NextResponse.json(
      { error: { code: "CONFLICT", message: "Only deployed agents can be paused" } },
      { status: 409 }
    );
  }

  await db
    .update(agents)
    .set({ status: "paused", updatedAt: new Date() })
    .where(eq(agents.id, params.agentId));

  const [updated] = await db.select().from(agents).where(eq(agents.id, params.agentId)).limit(1);
  return NextResponse.json(updated);
}

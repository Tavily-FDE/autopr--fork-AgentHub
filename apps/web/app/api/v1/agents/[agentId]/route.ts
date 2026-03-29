import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agents, agentVersions } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: { agentId: string } }) {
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

  return NextResponse.json(agent);
}

export async function PATCH(request: NextRequest, { params }: { params: { agentId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();

  const [existing] = await db
    .select()
    .from(agents)
    .where(and(eq(agents.id, params.agentId), eq(agents.workspaceId, authCtx.workspaceId)))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Agent not found" } }, { status: 404 });
  }

  const rawConfig = existing.config;
  const existingConfig = typeof rawConfig === "string" ? JSON.parse(rawConfig) : (rawConfig as Record<string, any>) || {};
  const updatedConfig = { ...existingConfig };

  // Update config fields if provided
  for (const key of ["systemPrompt", "model", "temperature", "maxTokens", "tools", "retryPolicy", "timeout"]) {
    if (body[key] !== undefined) {
      updatedConfig[key] = body[key];
    }
  }

  const newVersion = (existing.currentVersion || 1) + 1;

  await db
    .update(agents)
    .set({
      name: body.name || existing.name,
      description: body.description !== undefined ? body.description : existing.description,
      config: JSON.stringify(updatedConfig),
      currentVersion: newVersion,
      updatedAt: new Date(),
    })
    .where(eq(agents.id, params.agentId));

  // Create new version
  await db.insert(agentVersions).values({
    agentId: params.agentId,
    version: newVersion,
    config: JSON.stringify(updatedConfig),
    changelog: body.changelog || null,
    createdBy: authCtx.userId,
  });

  const [updated] = await db.select().from(agents).where(eq(agents.id, params.agentId)).limit(1);
  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest, { params }: { params: { agentId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  await db
    .update(agents)
    .set({ status: "deleted", updatedAt: new Date() })
    .where(and(eq(agents.id, params.agentId), eq(agents.workspaceId, authCtx.workspaceId)));

  return NextResponse.json({ deleted: true });
}

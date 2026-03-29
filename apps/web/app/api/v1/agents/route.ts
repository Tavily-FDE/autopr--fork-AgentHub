import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agents, agentVersions, agentTemplates } from "@agenthub/db/schema";
import { eq, and, desc, gt } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { createAgentSchema } from "@agenthub/validators";

export async function GET(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const cursor = searchParams.get("cursor");
  const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 100);
  const status = searchParams.get("status");

  let query = db
    .select()
    .from(agents)
    .where(
      and(
        eq(agents.workspaceId, authCtx.workspaceId),
        status ? eq(agents.status, status) : undefined,
        cursor ? gt(agents.id, cursor) : undefined
      )
    )
    .orderBy(desc(agents.createdAt))
    .limit(limit + 1);

  const results = await query;
  const hasMore = results.length > limit;
  const data = results.slice(0, limit);

  return NextResponse.json({
    data,
    nextCursor: hasMore ? data[data.length - 1]?.id : undefined,
    hasMore,
  });
}

export async function POST(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createAgentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid input", details: parsed.error.flatten() } },
      { status: 400 }
    );
  }

  const { name, description, templateId, systemPrompt, model, temperature, maxTokens, tools, retryPolicy, timeout } = parsed.data;

  // If template specified, clone its config
  let baseConfig: Record<string, any> = {};
  if (templateId) {
    const [template] = await db
      .select()
      .from(agentTemplates)
      .where(eq(agentTemplates.id, templateId))
      .limit(1);
    if (template) {
      const raw = template.config;
      baseConfig = typeof raw === "string" ? JSON.parse(raw) : (raw as Record<string, any>) || {};
    }
  }

  const config = {
    ...baseConfig,
    ...(systemPrompt !== undefined && { systemPrompt }),
    ...(model !== undefined && { model }),
    ...(temperature !== undefined && { temperature }),
    ...(maxTokens !== undefined && { maxTokens }),
    ...(tools !== undefined && { tools }),
    ...(retryPolicy !== undefined && { retryPolicy }),
    ...(timeout !== undefined && { timeout }),
    model: model || baseConfig.model || "claude-sonnet-4-6",
  };

  // Insert agent (MSSQL: use $returningId for the generated ID)
  const insertResult = await db
    .insert(agents)
    .values({
      workspaceId: authCtx.workspaceId,
      name,
      description: description || null,
      config: JSON.stringify(config),
      status: "draft",
      currentVersion: 1,
    })
    .returning();

  const agentId = insertResult[0].id;

  // Create initial version
  await db.insert(agentVersions).values({
    agentId,
    version: 1,
    config: JSON.stringify(config),
    createdBy: authCtx.userId,
  });

  // Fetch the created agent
  const [agent] = await db.select().from(agents).where(eq(agents.id, agentId)).limit(1);

  return NextResponse.json(agent, { status: 201 });
}

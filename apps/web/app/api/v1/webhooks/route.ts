import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db } from "@agenthub/db";
import { webhooks } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { createWebhookSchema } from "@agenthub/validators";

export async function GET(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const list = await db
    .select({
      id: webhooks.id,
      url: webhooks.url,
      events: webhooks.events,
      active: webhooks.active,
      failureCount: webhooks.failureCount,
      createdAt: webhooks.createdAt,
    })
    .from(webhooks)
    .where(eq(webhooks.workspaceId, authCtx.workspaceId));

  const parsed = list.map((wh) => ({
    ...wh,
    events: typeof wh.events === "string" ? JSON.parse(wh.events) : wh.events,
  }));

  return NextResponse.json({ data: parsed });
}

export async function POST(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createWebhookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid input", details: parsed.error.flatten() } }, { status: 400 });
  }

  const secret = `whsec_${randomBytes(32).toString("hex")}`;

  const result = await db
    .insert(webhooks)
    .values({
      workspaceId: authCtx.workspaceId,
      url: parsed.data.url,
      events: JSON.stringify(parsed.data.events),
      secret,
    })
    .returning();

  return NextResponse.json({ id: result[0].id, secret, url: parsed.data.url, events: parsed.data.events }, { status: 201 });
}

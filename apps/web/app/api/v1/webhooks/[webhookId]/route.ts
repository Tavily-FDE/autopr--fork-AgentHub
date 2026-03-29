import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { webhooks } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function PATCH(request: NextRequest, { params }: { params: { webhookId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();
  const updates: Record<string, any> = { updatedAt: new Date() };
  if (body.url) updates.url = body.url;
  if (body.events) updates.events = JSON.stringify(body.events);
  if (body.active !== undefined) updates.active = body.active;

  await db
    .update(webhooks)
    .set(updates)
    .where(and(eq(webhooks.id, params.webhookId), eq(webhooks.workspaceId, authCtx.workspaceId)));

  return NextResponse.json({ updated: true });
}

export async function DELETE(request: NextRequest, { params }: { params: { webhookId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  await db
    .delete(webhooks)
    .where(and(eq(webhooks.id, params.webhookId), eq(webhooks.workspaceId, authCtx.workspaceId)));

  return NextResponse.json({ deleted: true });
}

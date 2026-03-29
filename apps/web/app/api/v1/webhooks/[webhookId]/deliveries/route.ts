import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { webhooks, webhookDeliveries } from "@agenthub/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: { webhookId: string } }) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  // Verify webhook belongs to workspace
  const [wh] = await db
    .select()
    .from(webhooks)
    .where(and(eq(webhooks.id, params.webhookId), eq(webhooks.workspaceId, authCtx.workspaceId)))
    .limit(1);

  if (!wh) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Webhook not found" } }, { status: 404 });
  }

  const deliveries = await db
    .select()
    .from(webhookDeliveries)
    .where(eq(webhookDeliveries.webhookId, params.webhookId))
    .orderBy(desc(webhookDeliveries.createdAt))
    .limit(100);

  return NextResponse.json({ data: deliveries });
}

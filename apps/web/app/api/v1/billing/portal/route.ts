import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { subscriptions } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { getSessionAuth } from "@/lib/auth";
import { createBillingPortalSession } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const authCtx = await getSessionAuth();
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const [sub] = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.workspaceId, authCtx.workspaceId))
    .limit(1);

  if (!sub?.stripeCustomerId) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "No billing account found" } }, { status: 404 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const session = await createBillingPortalSession(sub.stripeCustomerId, `${appUrl}/settings/billing`);

  return NextResponse.json({ url: session.url });
}

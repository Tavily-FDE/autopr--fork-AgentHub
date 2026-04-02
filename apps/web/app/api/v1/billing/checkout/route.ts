import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { subscriptions } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { getSessionAuth } from "@/lib/auth";
import { stripe, createCheckoutSession } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const authCtx = await getSessionAuth();
  if (!authCtx) {
    return NextResponse.json(
      {
        error: {
          code: "UNAUTHORIZED",
          message: "Authentication required",
        },
      },
      { status: 401 }
    );
  }

  const body = await request.json();
  const priceId = body.priceId;
  const isLifetime = body.isLifetime === true;

  if (!priceId) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "priceId is required",
        },
      },
      { status: 400 }
    );
  }

  const [sub] = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.workspaceId, authCtx.workspaceId))
    .limit(1);

  // Don't allow checkout if already on lifetime deal
  if (sub?.status === "lifetime") {
    return NextResponse.json(
      {
        error: {
          code: "ALREADY_LIFETIME",
          message: "You already have a lifetime subscription",
        },
      },
      { status: 400 }
    );
  }

  let customerId = sub?.stripeCustomerId;
  if (!customerId) {
    const customer = await stripe.customers.create({
      metadata: {
        workspaceId: authCtx.workspaceId,
        userId: authCtx.userId,
      },
    });
    customerId = customer.id;

    if (sub) {
      await db
        .update(subscriptions)
        .set({ stripeCustomerId: customerId })
        .where(eq(subscriptions.id, sub.id));
    }
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const session = await createCheckoutSession({
    workspaceId: authCtx.workspaceId,
    priceId,
    customerId: customerId || undefined,
    successUrl: `${appUrl}/settings/billing?success=true`,
    cancelUrl: `${appUrl}/settings/billing?cancelled=true`,
    isLifetime,
  });

  return NextResponse.json({ url: session.url });
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { subscriptions, workspaces } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { stripe, priceIdToTier } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json(
      { error: "Missing stripe-signature" },
      { status: 400 }
    );
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (err) {
    console.error("Stripe webhook signature failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    // Handle subscription checkout (monthly plans)
    case "checkout.session.completed": {
      const session = event.data.object as any;
      const workspaceId = session.metadata?.workspaceId;
      const isLifetime = session.metadata?.isLifetime === "true";
      if (!workspaceId) break;

      if (isLifetime) {
        // One-time payment — lifetime deal
        const priceId =
          session.line_items?.data?.[0]?.price?.id ||
          session.metadata?.priceId ||
          "";
        const plan = priceIdToTier(priceId) || "pro";

        await db
          .update(subscriptions)
          .set({
            stripeCustomerId: session.customer,
            stripePriceId: priceId,
            status: "lifetime",
            updatedAt: new Date(),
          })
          .where(eq(subscriptions.workspaceId, workspaceId));

        await db
          .update(workspaces)
          .set({ plan, updatedAt: new Date() })
          .where(eq(workspaces.id, workspaceId));
      } else {
        // Recurring subscription
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string
        );
        const priceId = subscription.items.data[0]?.price?.id || "";
        const plan = priceIdToTier(priceId) || "pro";

        await db
          .update(subscriptions)
          .set({
            stripeSubscriptionId: session.subscription,
            stripeCustomerId: session.customer,
            stripePriceId: priceId,
            status: "active",
            currentPeriodStart: new Date(
              subscription.current_period_start * 1000
            ),
            currentPeriodEnd: new Date(
              subscription.current_period_end * 1000
            ),
            updatedAt: new Date(),
          })
          .where(eq(subscriptions.workspaceId, workspaceId));

        await db
          .update(workspaces)
          .set({ plan, updatedAt: new Date() })
          .where(eq(workspaces.id, workspaceId));
      }
      break;
    }

    case "customer.subscription.updated": {
      const sub = event.data.object as any;
      const priceId = sub.items.data[0]?.price?.id || "";
      const plan = priceIdToTier(priceId) || "free";

      const [existing] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.stripeSubscriptionId, sub.id))
        .limit(1);

      if (existing) {
        // Don't downgrade lifetime deals
        if (existing.status === "lifetime") break;

        await db
          .update(subscriptions)
          .set({
            stripePriceId: priceId,
            status: sub.status === "active" ? "active" : sub.status,
            currentPeriodStart: new Date(sub.current_period_start * 1000),
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
            updatedAt: new Date(),
          })
          .where(eq(subscriptions.id, existing.id));

        await db
          .update(workspaces)
          .set({ plan, updatedAt: new Date() })
          .where(eq(workspaces.id, existing.workspaceId));
      }
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object as any;
      const [existing] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.stripeSubscriptionId, sub.id))
        .limit(1);

      if (existing) {
        // Don't cancel lifetime deals
        if (existing.status === "lifetime") break;

        await db
          .update(subscriptions)
          .set({ status: "cancelled", updatedAt: new Date() })
          .where(eq(subscriptions.id, existing.id));
        await db
          .update(workspaces)
          .set({ plan: "free", updatedAt: new Date() })
          .where(eq(workspaces.id, existing.workspaceId));
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}

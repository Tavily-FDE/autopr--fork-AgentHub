import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-12-18.acacia" as any,
  typescript: true,
});

export const PRICE_IDS = {
  // Monthly subscriptions
  pro_monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID || "",
  team_monthly: process.env.STRIPE_TEAM_MONTHLY_PRICE_ID || "",
  enterprise_monthly: process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID || "",

  // Lifetime deals (one-time payments)
  pro_lifetime: process.env.STRIPE_PRO_LIFETIME_PRICE_ID || "",
  team_lifetime: process.env.STRIPE_TEAM_LIFETIME_PRICE_ID || "",

  // Legacy
  starter: process.env.STRIPE_STARTER_PRICE_ID || "",
  pro: process.env.STRIPE_PRO_PRICE_ID || "",
};

export async function createCheckoutSession(params: {
  workspaceId: string;
  priceId: string;
  customerId?: string;
  successUrl: string;
  cancelUrl: string;
  isLifetime?: boolean;
}) {
  return stripe.checkout.sessions.create({
    mode: params.isLifetime ? "payment" : "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: params.priceId, quantity: 1 }],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    customer: params.customerId || undefined,
    metadata: {
      workspaceId: params.workspaceId,
      isLifetime: params.isLifetime ? "true" : "false",
    },
  });
}

export async function createBillingPortalSession(
  customerId: string,
  returnUrl: string
) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

/** Map a Stripe price ID to a plan tier name */
export function priceIdToTier(
  priceId: string
): "pro" | "team" | "enterprise" | null {
  if (
    priceId === PRICE_IDS.pro_monthly ||
    priceId === PRICE_IDS.pro_lifetime ||
    priceId === PRICE_IDS.pro
  ) {
    return "pro";
  }
  if (
    priceId === PRICE_IDS.team_monthly ||
    priceId === PRICE_IDS.team_lifetime
  ) {
    return "team";
  }
  if (priceId === PRICE_IDS.enterprise_monthly) {
    return "enterprise";
  }
  return null;
}

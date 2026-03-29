import { db } from "@agenthub/db";
import { webhooks, webhookDeliveries } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { createHmac } from "crypto";

export async function fireWebhooks(
  workspaceId: string,
  event: string,
  payload: Record<string, unknown>
) {
  const activeWebhooks = await db
    .select()
    .from(webhooks)
    .where(and(eq(webhooks.workspaceId, workspaceId), eq(webhooks.active, true)));

  const matchingWebhooks = activeWebhooks.filter((wh) => {
    const rawEvents = wh.events;
    const events: string[] = typeof rawEvents === "string" ? JSON.parse(rawEvents) : rawEvents as string[];
    return events.includes(event);
  });

  for (const webhook of matchingWebhooks) {
    await deliverWebhook(webhook, event, payload);
  }
}

async function deliverWebhook(
  webhook: { id: string; url: string; secret: string },
  event: string,
  payload: Record<string, unknown>
) {
  const timestamp = Date.now().toString();
  const body = JSON.stringify({ event, data: payload, timestamp });

  const signature = createHmac("sha256", webhook.secret)
    .update(`${timestamp}.${body}`)
    .digest("hex");

  try {
    const response = await fetch(webhook.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AgentHub-Event": event,
        "X-AgentHub-Signature": `sha256=${signature}`,
        "X-AgentHub-Timestamp": timestamp,
      },
      body,
      signal: AbortSignal.timeout(10000),
    });

    await db.insert(webhookDeliveries).values({
      webhookId: webhook.id,
      event,
      payload: JSON.stringify({ event, data: payload }),
      statusCode: response.status,
      responseBody: await response.text().catch(() => null),
      deliveredAt: new Date(),
    });
  } catch (error) {
    await db.insert(webhookDeliveries).values({
      webhookId: webhook.id,
      event,
      payload: JSON.stringify({ event, data: payload }),
      statusCode: 0,
      responseBody: error instanceof Error ? error.message : "Unknown error",
      deliveredAt: new Date(),
    });
  }
}

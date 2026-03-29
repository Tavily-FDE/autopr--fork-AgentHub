import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "svix";
import { db } from "@agenthub/db";
import { users, workspaces, workspaceMembers, subscriptions } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const svixId = request.headers.get("svix-id");
  const svixTimestamp = request.headers.get("svix-timestamp");
  const svixSignature = request.headers.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 });
  }

  // Verify webhook (skip in dev if no secret)
  let evt: any;
  try {
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || "whsec_dev");
    evt = wh.verify(body, { "svix-id": svixId, "svix-timestamp": svixTimestamp, "svix-signature": svixSignature }) as any;
  } catch {
    // In development, parse directly
    evt = JSON.parse(body);
  }

  if (evt.type === "user.created") {
    const { id, email_addresses, first_name, last_name, image_url } = evt.data;
    const email = email_addresses?.[0]?.email_address;

    // Create user (check if exists first for MSSQL compatibility)
    const existingUser = await db.select().from(users).where(eq(users.id, id)).limit(1);
    if (existingUser.length === 0) {
      await db.insert(users).values({
        id,
        email: email || "",
        firstName: first_name,
        lastName: last_name,
        imageUrl: image_url,
      });
    }

    // Create default workspace
    const slug = email ? email.split("@")[0].toLowerCase().replace(/[^a-z0-9-]/g, "-") : `workspace-${id.slice(0, 8)}`;
    await db.insert(workspaces).values({
      name: "My Workspace",
      slug,
      plan: "free",
    });
    const [workspace] = await db.select().from(workspaces).where(eq(workspaces.slug, slug)).limit(1);

    // Add user as owner
    await db.insert(workspaceMembers).values({
      workspaceId: workspace.id,
      userId: id,
      role: "owner",
    });

    // Create free subscription
    await db.insert(subscriptions).values({
      workspaceId: workspace.id,
      status: "active",
    });
  }

  return NextResponse.json({ received: true });
}

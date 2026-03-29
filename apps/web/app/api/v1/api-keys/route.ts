import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { db } from "@agenthub/db";
import { apiKeys } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { getSessionAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const authCtx = await getSessionAuth();
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const keys = await db
    .select({
      id: apiKeys.id,
      name: apiKeys.name,
      keyPrefix: apiKeys.keyPrefix,
      lastUsedAt: apiKeys.lastUsedAt,
      createdAt: apiKeys.createdAt,
    })
    .from(apiKeys)
    .where(eq(apiKeys.workspaceId, authCtx.workspaceId));

  return NextResponse.json({ data: keys });
}

export async function POST(request: NextRequest) {
  const authCtx = await getSessionAuth();
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  const body = await request.json();
  const name = body.name?.trim();
  if (!name || name.length > 100) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Name is required (1-100 chars)" } }, { status: 400 });
  }

  const fullKey = `ak_${randomBytes(32).toString("hex")}`;
  const keyPrefix = fullKey.slice(0, 12);
  const keyHash = await bcrypt.hash(fullKey, 10);

  const result = await db
    .insert(apiKeys)
    .values({
      workspaceId: authCtx.workspaceId,
      name,
      keyPrefix,
      keyHash,
      createdBy: authCtx.userId,
    })
    .returning();

  return NextResponse.json({ id: result[0].id, name, key: fullKey }, { status: 201 });
}

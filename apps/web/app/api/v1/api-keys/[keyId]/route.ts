import { NextRequest, NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { apiKeys } from "@agenthub/db/schema";
import { eq, and } from "drizzle-orm";
import { getSessionAuth } from "@/lib/auth";

export async function DELETE(request: NextRequest, { params }: { params: { keyId: string } }) {
  const authCtx = await getSessionAuth();
  if (!authCtx) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 });
  }

  await db
    .delete(apiKeys)
    .where(and(eq(apiKeys.id, params.keyId), eq(apiKeys.workspaceId, authCtx.workspaceId)));

  return NextResponse.json({ deleted: true });
}

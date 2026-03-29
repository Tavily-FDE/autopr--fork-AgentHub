import { auth } from "@clerk/nextjs/server";
import { db } from "@agenthub/db";
import { workspaceMembers, workspaces, apiKeys } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";

export interface AuthContext {
  userId: string;
  workspaceId: string;
  role: string;
  plan: string;
}

async function getWorkspacePlan(workspaceId: string): Promise<string> {
  const [ws] = await db
    .select({ plan: workspaces.plan })
    .from(workspaces)
    .where(eq(workspaces.id, workspaceId))
    .limit(1);
  return ws?.plan || "free";
}

export async function getSessionAuth(): Promise<AuthContext | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const [membership] = await db
    .select()
    .from(workspaceMembers)
    .where(eq(workspaceMembers.userId, userId))
    .limit(1);

  if (!membership) return null;

  const plan = await getWorkspacePlan(membership.workspaceId);

  return {
    userId,
    workspaceId: membership.workspaceId,
    role: membership.role,
    plan,
  };
}

export async function getApiKeyAuth(request: NextRequest): Promise<AuthContext | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ak_")) return null;

  const key = authHeader.slice(7);
  const prefix = key.slice(0, 12);

  const [apiKey] = await db
    .select()
    .from(apiKeys)
    .where(eq(apiKeys.keyPrefix, prefix))
    .limit(1);

  if (!apiKey) return null;

  const valid = await bcrypt.compare(key, apiKey.keyHash);
  if (!valid) return null;

  await db
    .update(apiKeys)
    .set({ lastUsedAt: new Date() })
    .where(eq(apiKeys.id, apiKey.id));

  const plan = await getWorkspacePlan(apiKey.workspaceId);

  return {
    userId: apiKey.createdBy || "",
    workspaceId: apiKey.workspaceId,
    role: "member",
    plan,
  };
}

export async function getAuth(request: NextRequest): Promise<AuthContext | null> {
  const apiKeyAuth = await getApiKeyAuth(request);
  if (apiKeyAuth) return apiKeyAuth;
  return getSessionAuth();
}

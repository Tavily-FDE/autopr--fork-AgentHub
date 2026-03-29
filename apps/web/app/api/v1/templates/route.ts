import { NextResponse } from "next/server";
import { db } from "@agenthub/db";
import { agentTemplates } from "@agenthub/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const templates = await db
    .select()
    .from(agentTemplates)
    .where(eq(agentTemplates.isPublic, true));

  return NextResponse.json({ data: templates });
}

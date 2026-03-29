import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const authCtx = await getAuth(request);
  if (!authCtx) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Authentication required" } },
      { status: 401 }
    );
  }

  return NextResponse.json({
    userId: authCtx.userId,
    workspaceId: authCtx.workspaceId,
    role: authCtx.role,
    plan: authCtx.plan,
  });
}

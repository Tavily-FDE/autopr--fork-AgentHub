import { auth } from "@clerk/nextjs/server";

const DEV_MODE = !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export async function getPageAuth(): Promise<{ userId: string } | null> {
  if (DEV_MODE) {
    return { userId: "dev_user_001" };
  }

  try {
    const { userId } = await auth();
    return userId ? { userId } : null;
  } catch {
    // Clerk not configured
    return DEV_MODE ? { userId: "dev_user_001" } : null;
  }
}

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/pricing",
  "/api/v1/health(.*)",
  "/api/v1/billing/webhooks",
  "/api/clerk",
  "/api/stripe",
  "/api/v1/(.*)",
]);

// Skip Clerk in dev when no keys are configured
const skipClerk = !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default skipClerk
  ? function devMiddleware() { return NextResponse.next(); }
  : clerkMiddleware(async (auth, req) => {
      if (!isPublicRoute(req)) {
        await auth.protect();
      }
    });

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};

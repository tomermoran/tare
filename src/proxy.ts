import { NextResponse, type NextRequest } from "next/server";
import { firstVisit, LANDING_PATH, startedCookie } from "@/lib/firstVisit";

/**
 * "/" is the landing page for a browser that hasn't started using Tare, and
 * Brew for everyone else. Deciding before the page is built means a new visitor
 * never sees a flash of the app or gets an account by looking. This only picks a
 * page; the data layer protects the data.
 */
export function proxy(request: NextRequest) {
  const visit = firstVisit((name) => request.cookies.has(name));
  if (visit === "landing") return NextResponse.rewrite(new URL(LANDING_PATH, request.url));
  const response = NextResponse.next();
  if (visit === "remember") response.cookies.set(startedCookie());
  return response;
}

// Only "/": invitations, Google's sign-in pages, the API and inner pages never get here.
export const config = { matcher: "/" };

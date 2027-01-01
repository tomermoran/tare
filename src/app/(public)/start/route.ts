import { connection, NextResponse } from "next/server";
import { startedCookie } from "@/lib/firstVisit";

/**
 * The landing page's button: remembers that this browser has started, then
 * opens the app, where the start gate creates the account.
 */
export async function GET() {
  // Never prerendered: every press must reach the server and set the cookie.
  await connection();
  // A relative address: one built from the request can name the wrong host
  // behind a proxy, and NextResponse.redirect() only takes full addresses.
  const response = new NextResponse(null, {
    status: 307,
    headers: { Location: "/", "Cache-Control": "no-store" },
  });
  response.cookies.set(startedCookie());
  return response;
}

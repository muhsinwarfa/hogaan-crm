import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

/**
 * Passcode gate. Every route except /unlock, /api/unlock, and static assets
 * requires a valid session cookie — including /api/export/*, which must redirect
 * (never return data) when unauthenticated. Fails closed if CRM_PASSCODE is unset.
 */
export async function middleware(req: NextRequest) {
  const passcode = process.env.CRM_PASSCODE;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const authorized = passcode ? await verifySession(token, passcode) : false;

  if (authorized) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Protect everything except the unlock page/route and Next internals.
    "/((?!unlock|api/unlock|_next/static|_next/image|favicon.ico).*)",
  ],
};

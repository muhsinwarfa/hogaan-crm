import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, sessionToken, timingSafeEqual } from "@/lib/auth";

/**
 * Verify the shared passcode. On success, set the HttpOnly session cookie and
 * redirect to the dashboard; on failure, redirect back to /unlock?error=1.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const submitted = String(form.get("passcode") ?? "");
  const passcode = process.env.CRM_PASSCODE ?? "";
  const ok = passcode.length > 0 && timingSafeEqual(submitted, passcode);

  const url = req.nextUrl.clone();

  if (!ok) {
    url.pathname = "/unlock";
    url.search = "?error=1";
    return NextResponse.redirect(url, { status: 303 });
  }

  url.pathname = "/";
  url.search = "";
  const res = NextResponse.redirect(url, { status: 303 });
  res.cookies.set(SESSION_COOKIE, await sessionToken(passcode), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}

import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  // if no session cookie → redirect to login
  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // allow access if logged in
  return NextResponse.next();
}

// only run for /dashboard
export const config = {
  matcher: ["/dashboard"],
};

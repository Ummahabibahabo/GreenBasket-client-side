
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./lib/auth";

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  admin: "/dashboard/admin",
  manager: "/dashboard/manager",
  customer: "/dashboard/customer",
};

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Protected routes
  const isProtectedRoute =
    pathname.startsWith("/dashboard/") ||
    pathname.startsWith("/shop/details/");

  // Public routes
  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  // Get session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const user = session?.user;

  // If user is not logged in
  if (!user) {
    const loginUrl = new URL("/login", request.url);

    // Save requested page
    loginUrl.searchParams.set(
      "callbackUrl",
      pathname + request.nextUrl.search
    );

    return NextResponse.redirect(loginUrl);
  }

  // Dashboard role checking
  if (pathname.startsWith("/dashboard/")) {
    const role = user.role as string;
    const allowedPath = ROLE_DASHBOARD_MAP[role];

    if (
      !allowedPath ||
      !(
        pathname === allowedPath ||
        pathname.startsWith(allowedPath + "/")
      )
    ) {
      return NextResponse.redirect(
        new URL("/unauthorized", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/shop/details/:path*",
  ],
};

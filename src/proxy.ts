import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "@/lib/auth";

const AUTH_ROUTES = new Set(["/login", "/register"]);

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  admin: "/dashboard/admin/overview",
  manager: "/dashboard/manager/overview",
  user: "/dashboard/customer/overview",
};

function isProtectedRoute(pathname: string): boolean {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname.startsWith("/shop/")
  );
}

function getRequiredRole(pathname: string): string | null {
  if (
    pathname === "/dashboard/admin" ||
    pathname.startsWith("/dashboard/admin/")
  ) {
    return "admin";
  }

  if (
    pathname === "/dashboard/manager" ||
    pathname.startsWith("/dashboard/manager/")
  ) {
    return "manager";
  }

  if (
    pathname === "/dashboard/customer" ||
    pathname.startsWith("/dashboard/customer/")
  ) {
    return "user";
  }

  return null;
}

function getSafeCallbackUrl(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return null;
  }

  return value;
}

function redirectToLogin(request: NextRequest): NextResponse {
  const loginUrl = new URL("/login", request.url);
  const intendedPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  loginUrl.searchParams.set("callbackUrl", intendedPath);
  return NextResponse.redirect(loginUrl);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const protectedRoute = isProtectedRoute(pathname);
  const authRoute = AUTH_ROUTES.has(pathname);

  if (!protectedRoute && !authRoute) {
    return NextResponse.next();
  }

  // Fast cookie check before hitting MongoDB
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    if (protectedRoute) {
      return redirectToLogin(request);
    }

    return NextResponse.next();
  }

  // Verify the session and inspect the user's role on the Node.js runtime
  let session: Awaited<ReturnType<typeof auth.api.getSession>> = null;

  try {
    session = await auth.api.getSession({
      headers: request.headers,
    });
  } catch (error) {
    console.error("Proxy session verification error:", error);
    if (protectedRoute) {
      return redirectToLogin(request);
    }
    return NextResponse.next();
  }

  if (!session?.user) {
    if (protectedRoute) {
      return redirectToLogin(request);
    }

    return NextResponse.next();
  }

  const role = String(session.user.role || "user").toLowerCase();
  const userDashboard = ROLE_DASHBOARD_MAP[role] || "/dashboard";

  // Redirect authenticated users away from login/register pages
  if (authRoute) {
    const callbackUrl = getSafeCallbackUrl(
      request.nextUrl.searchParams.get("callbackUrl")
    );
    return NextResponse.redirect(
      new URL(callbackUrl || userDashboard, request.url)
    );
  }

  // Enforce role-based access for dashboard sections
  const requiredRole = getRequiredRole(pathname);

  if (requiredRole && role !== requiredRole) {
    return NextResponse.redirect(new URL(userDashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/shop/:id+", "/login", "/register"],
};

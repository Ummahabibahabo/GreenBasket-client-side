
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./lib/auth";

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  admin: "/dashboard/admin",
  manager: "/dashboard/manager",
  customer: "/dashboard/customer",
};

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const user = session?.user;

  if (!user) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/dashboard/")) {
    const role = user.role as string;
    const allowedPath = ROLE_DASHBOARD_MAP[role];

    if (
      !allowedPath ||
      !pathname.startsWith(allowedPath + "/")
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
    "/shop/:path*",
    "/payment/success",
    "/payment/cancel",
    "/payment/fail",
  ],
};

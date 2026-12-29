
"use server";

import { headers } from "next/headers";
import { auth } from "../auth";
import { redirect } from "next/navigation";

// Get current session
export const getSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
};

// Get authentication token
export const getToken = async () => {
  const session = await getSession();

  if (!session || !session.session?.token) {
    redirect("/login");
  }

  return session.session.token;
};

// Get authenticated user information
export const getCurrentUser = async () => {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return session.user;
};

// GET request with authentication
export const authFetch = async (api: string) => {
  const token = await getToken();

  const res = await fetch(api, {
    method: "GET",
    headers: {
      authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  return res;
};

// POST, PATCH, PUT, DELETE request with authentication
export const protectedMutation = async (
  api: string,
  method: string,
  data?: unknown
) => {
  const token = await getToken();

  const res = await fetch(api, {
    method,
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: data !== undefined ? JSON.stringify(data) : undefined,
    cache: "no-store",
  });

  return res;
};

// Check user role
export const requireRole = async (role: string) => {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== role) {
    redirect("/unauthorized");
  }

  return session;
};

"use server";

import { CheckoutData } from "@/app/components/type";

import { headers } from "next/headers";
import { auth } from "../auth";

export const getPaymentInformation = async (
  checkoutData: CheckoutData
) => {
    const session = await auth.api.getSession({
    headers: await headers(),
  });

  const customerEmail = session?.user?.email;

  if (!customerEmail) {
    return {
      success: false,
      message: "Please login first",
    };
  }

  const res = await fetch(`${process.env.BACKEND_URL}/init-payment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...checkoutData,
      customerEmail,
    }),
    cache: "no-store",
  });

  return res.json();
};
"use server";

import { CheckoutData } from "@/app/components/type";
import { protectedMutation, getSession } from "../core/server";

export const getPaymentInformation = async (
  checkoutData: CheckoutData
) => {
  const session = await getSession();

  if (!session) {
    return {
      success: false,
      message: "Please login first",
    };
  }

  const api = `${process.env.BACKEND_URL}/init-payment`;

  const paymentData = {
    ...checkoutData,
    customerEmail: session.user.email,
  };

  const res = await protectedMutation(
    api,
    "POST",
    paymentData
  );

  const result = await res.json();

  if (!res.ok) {
    return {
      success: false,
      message: result.message || "Payment failed",
    };
  }

  return result;
};
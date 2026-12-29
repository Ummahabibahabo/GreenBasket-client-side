
"use server";

import { CheckoutData } from "@/app/components/type";
import { protectedMutation } from "../core/server";

export const getPaymentInformation = async (
  checkoutData: CheckoutData
) => {
  const api = `${process.env.BACKEND_URL}/init-payment`;

  console.log("Checkout Data:", checkoutData);

  const res = await protectedMutation(
    api,
    "POST",
    checkoutData
  );

  const result = await res.json();

  if (!res.ok) {
    return {
      success: false,
      message: result.message || "Payment initialization failed",
    };
  }

  return result;
};

"use server";

import { CheckoutData } from "@/app/components/type";
import { protectedMutation, getSession } from "../core/server";

export const getPaymentInformation = async (
  checkoutData: CheckoutData
) => {
  try {
    // Logged-in user's session
    const session = await getSession();

    if (!session) {
      return {
        success: false,
        message: "Please login first",
      };
    }

    const customerEmail = session.user.email;

    const api = `${process.env.BACKEND_URL}/init-payment`;

    // Add customerEmail from session
    const paymentData = {
      ...checkoutData,
      customerEmail,
    };

    console.log("Payment Data:", paymentData);

    const res = await protectedMutation(
      api,
      "POST",
      paymentData
    );

    const result = await res.json();

    console.log("Payment Response:", result);

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Payment initialization failed",
      };
    }

    return result;
  } catch (error) {
    console.error("Payment Action Error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
};
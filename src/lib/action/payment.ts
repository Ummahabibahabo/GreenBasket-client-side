"use server";

import { CheckoutData } from "@/app/components/type";
import { protectedMutation } from "../core/server";


export const getPaymentInformation = async (
  checkoutData: CheckoutData
) => {
  const api = `${process.env.BACKEND_URL}/init-payment`;

  const res = await protectedMutation(api, "POST", checkoutData);

  return res.json();
};
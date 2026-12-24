
"use server";

import { Product } from "@/app/components/type";

export const addProduct = async (data: Product) => {
  const res = await fetch(`${process.env.BACKEND_URL}/add-product`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

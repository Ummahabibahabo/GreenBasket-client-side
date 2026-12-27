
"use server";

import { AddCartData } from "@/app/components/type";




// get all products
export const addCart = async (data:AddCartData) => {
  const res = await fetch(`${process.env.BACKEND_URL}/add-cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// get cart-quantity
export const getCartCount = async (email: string) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/cart-count/${email}`,
    
  );

  return res.json();
};

"use server";

import { AddCartData, Cart, Order } from "@/app/components/type";
import { auth } from "../auth";
import { headers } from "next/headers";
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
// Update Cart Quantity
export const updateCart = async (id: string, quantity: number) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/update-cart/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quantity }),
    }
  );

  return res.json();
};
// my cart
export const getMyCart = async () => { 
  const res = await fetch(`${process.env.BACKEND_URL}/my-cart`);
  return res.json()
}

// Delete cart
export const deleteCartPage = async (data: Cart) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/delete-cart/${data._id}`,
    {
      method: "DELETE",
     
    }
  );

  const result = await res.json();

  console.log("Delete result:", result);

  return result;
};

// get all orders
// my cart
export const getAllOrders = async () => { 
  const res = await fetch(`${process.env.BACKEND_URL}/all-orders`);
  return res.json()
}
// get my orders by email
export const getMyOrder = async () => { 
 const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BACKEND_URL}/my-orders/${email}`)
  return res.json()
}
// delete for customer my orders
export const deleteCustomerOrder = async (data: Order) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/my-order/${data._id}`,
    {
      method: "DELETE",
      
    }
  );

  return res.json();
};
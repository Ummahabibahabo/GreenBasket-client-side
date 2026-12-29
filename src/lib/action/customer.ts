
"use server";

import { AddCartData, Cart, Order } from "@/app/components/type";
import { auth } from "../auth";
import { headers } from "next/headers";
import { authFetch, protectedMutation } from "../core/server";
//add -cart
export const addCart = async (data:AddCartData) => {
  const api=`${process.env.BACKEND_URL}/add-cart`
  const res = await protectedMutation(api,"POST",data);

  return res.json();
};

// get cart-quantity
export const getCartCount = async (email: string) => {
  const api = `${process.env.BACKEND_URL}/cart-count/${email}`;
  const res = await authFetch(api);

  return res.json();
};
// Update Cart Quantity
export const updateCart = async (id: string, quantity: number) => {
  const api=`${process.env.BACKEND_URL}/update-cart/${id}`
  const res = await protectedMutation(
    api,"PATCH");

  return res.json();
};
//get all my cart
export const getMyCart = async () => { 
  const api=`${process.env.BACKEND_URL}/my-cart`
  const res = await authFetch(api);
  return res.json()
}

// Delete cart
export const deleteCartPage = async (data: Cart) => {
  const api=`${process.env.BACKEND_URL}/delete-cart/${data._id}`
  const res = await protectedMutation(api,"DELETE");

  const result = await res.json();

  return result;
};

// get my orders by email
export const getMyOrder = async () => { 
 const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const email = user?.email;
  const api=`${process.env.BACKEND_URL}/my-orders/${email}`
  const res = await authFetch(api)
  return res.json()
}
// delete for customer my orders
export const deleteCustomerOrder = async (data: Order) => {
  const api=    `${process.env.BACKEND_URL}/my-order/${data._id}`
  const res = await protectedMutation(api,"DELETE");

  return res.json();
};
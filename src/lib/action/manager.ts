
"use server";

import { Product } from "@/app/components/type";
import { auth } from "../auth";
import { headers } from "next/headers";
// get all products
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

// get product by email

export const ManagersOwnProduct = async () => { 
 const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BACKEND_URL}/product/${email}`)
  return res.json()
}
// get orders by email

export const ManagersOrders= async () => { 
 const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BACKEND_URL}/manage-orders/${email}`)
  return res.json()
}
// edit for manager's my store data
export const editProductPage = async (data: Product) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/update-product/${data._id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  return res.json();
};
// update manager's order status
export const editOrderUpdatePage = async (id: string,
  orderStatus:string
) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/update-order/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({orderStatus}),
    }
  );

  return res.json();
};
// delete for manager's my store data
export const deleteProductPage = async (data: Product) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/delete-product/${data._id}`,
    {
      method: "DELETE",
      
    }
  );

  return res.json();
};


// manager status update
export const updateManagerStatus = async (
  id: string,
  isActive: boolean
) => {
  const res = await fetch(
    `${process.env.BACKEND_URL}/manager-status/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isActive }),
    }
  );

  return res.json();
};
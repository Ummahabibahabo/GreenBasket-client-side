
"use server";

import { Product } from "@/app/components/type";
import { authFetch, getCurrentUser, protectedMutation } from "../core/server";

// Add product
export const addProduct = async (data: Product) => {
  const api = `${process.env.BACKEND_URL}/add-product`;

  const res = await protectedMutation(api, "POST", data);

  return res.json();
};

// Get manager's own store
export const ManagersOwnProduct = async () => {
  const user = await getCurrentUser();

  if (!user.email) {
    throw new Error("User email not found");
  }

  const api = `${process.env.BACKEND_URL}/my-store/${encodeURIComponent(
    user.email
  )}`;

  console.log("API URL:", api);

  // Use authenticated fetch
  const res = await authFetch(api);

  console.log("Status:", res.status);

  const contentType = res.headers.get("content-type");
  console.log("Content Type:", contentType);

  const text = await res.text();

  console.log("API Response:", text);

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} - ${text}`);
  }

  return JSON.parse(text);
};
// Get manager's orders
export const ManagersOrders = async () => {
  const user = await getCurrentUser();

  const api = `${process.env.BACKEND_URL}/manage-orders/${(user.email)}`;

  const res = await authFetch(api);

  if (!res.ok) {
    console.error("Manager Orders Error:", res.status, await res.text());

    throw new Error("Failed to fetch manager orders");
  }

  return res.json();
};

// Edit product
export const editProductPage = async (data: Product) => {
  const api = `${process.env.BACKEND_URL}/update-product/${data._id}`;

  const res = await protectedMutation(api, "PATCH", data);

  return res.json();
};

// Update order status
export const editOrderUpdatePage = async (
  id: string,
  orderStatus: string
) => {
  const api = `${process.env.BACKEND_URL}/update-order/${id}`;

  const res = await protectedMutation(api, "PATCH", {
    orderStatus,
  });

  return res.json();
};

// Delete product
export const deleteProductPage = async (data: Product) => {
  const api = `${process.env.BACKEND_URL}/delete-product/${data._id}`;

  const res = await protectedMutation(api, "DELETE");

  return res.json();
};

// Update admin manager status
export const updateManagerStatus = async (
  id: string,
  isActive: boolean
) => {
  const api = `${process.env.BACKEND_URL}/admin-status/${id}`;

  const res = await protectedMutation(api, "PATCH", {
    isActive,
  });

  return res.json();
};

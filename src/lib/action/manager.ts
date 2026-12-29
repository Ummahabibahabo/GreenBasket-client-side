
"use server";

import { Product } from "@/app/components/type";
import { protectedMutation } from "../core/server";

// Add product
export const addProduct = async (data: Product) => {
  const api = `${process.env.BACKEND_URL}/add-product`;

  const res = await protectedMutation(api, "POST", data);

  return res.json();
};

// Get manager's own products
export const ManagersOwnProduct = async () => {
  const api = `${process.env.BACKEND_URL}/my-products`;

  const res = await protectedMutation(api, "GET");

  return res.json();
};

// Get manager's orders
export const ManagersOrders = async () => {
  const api = `${process.env.BACKEND_URL}/manage-orders`;

  const res = await protectedMutation(api, "GET");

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

// Update manager status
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

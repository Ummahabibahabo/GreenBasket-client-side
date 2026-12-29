import { authFetch } from "../core/server";

export const getAllOrders = async () => {
  const api = `${process.env.BACKEND_URL}/all-orders`;

  const res = await authFetch(api);

  if (!res.ok) {
    const error = await res.text();
    console.error("All Orders Error:", error);
    throw new Error(`All Orders API Error: ${res.status}`);
  }

  return res.json();
};
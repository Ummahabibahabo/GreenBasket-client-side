import { authFetch } from "../core/server";

export const getProducts = async () => {
  console.log("BACKEND URL:", process.env.BACKEND_URL);

  const res = await fetch(`${process.env.BACKEND_URL}/products`);
  return await res.json();
};

// details-product
export const getDetailsProduct = async (id: string) => { 
  const api = `${process.env.BACKEND_URL}/details-product/${id}`;
  const res = await authFetch(api);
  return res.json()
}
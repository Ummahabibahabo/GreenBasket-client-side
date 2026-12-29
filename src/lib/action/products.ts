import { authFetch } from "../core/server";

export const getProducts = async () => {
  const api = `${process.env.BACKEND_URL}/products`;

  const res = await authFetch(api);

  if (!res.ok) {
    const error = await res.text();
    console.error("Products Error:", error);
    throw new Error(`Products API Error: ${res.status}`);
  }

  return res.json();
};

// details-product
export const getDetailsProduct = async (id: string) => { 
  const api = `${process.env.BACKEND_URL}/details-product/${id}`;
  const res = await authFetch(api);
  return res.json()
}
import { authFetch } from "../core/server";

export const getAllUsers = async () => {
  const api = `${process.env.BACKEND_URL}/all-users`;

  const res = await authFetch(api);

  if (!res.ok) {
    const error = await res.text();
    console.error("All Users Error:", error);
    throw new Error(`All Users API Error: ${res.status}`);
  }

  return res.json();
};
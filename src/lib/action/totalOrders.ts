import { authFetch } from "../core/server";

export const getAllOrders = async () => { 
    const api=`${process.env.BACKEND_URL}/all-orders`
    const res = await authFetch(api);
    return res.json()
}
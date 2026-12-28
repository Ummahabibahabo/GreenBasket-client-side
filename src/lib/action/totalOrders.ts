export const getAllOrders = async () => { 
    const res = await fetch(`${process.env.BACKEND_URL}/all-orders`);
    return res.json()
}
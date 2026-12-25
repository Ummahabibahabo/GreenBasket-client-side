export const getProducts = async () => { 
    const res = await fetch(`${process.env.BACKEND_URL}/products`);
    return await res.json()
}
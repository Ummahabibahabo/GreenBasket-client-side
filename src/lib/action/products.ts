export const getProducts = async () => {
  console.log("BACKEND URL:", process.env.BACKEND_URL);

  const res = await fetch(`${process.env.BACKEND_URL}/products`);
  return await res.json();
};
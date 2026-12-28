
export const getAllUsers = async () => { 
    const res = await fetch(`${process.env.BACKEND_URL}/all-users`);
    return res.json();
}
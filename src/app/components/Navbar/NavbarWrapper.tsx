import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getCartCount } from "@/lib/action/customer";
import NavbarPage from "./page";



const NavbarWrapper = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
    const user = session?.user;
    const email = user?.email;
  let cartCount = 0;

  if (email) {
    const data = await getCartCount(email);
    cartCount = data.totalQuantity || 0;
    }
  console.log("Final Cart count",cartCount)

    return <NavbarPage cartCount={ cartCount}></NavbarPage>;
};

export default NavbarWrapper;
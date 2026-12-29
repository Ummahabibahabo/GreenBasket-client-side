
import { getMyCart } from "@/lib/action/customer";
import CartProducts from "./cartProducts";


const MyCartPage = async () => {
  const result = await getMyCart();
console.log("customer my cart",result)
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <CartProducts initialCart={result} />
      </div>
    </div>
  );
};

export default MyCartPage;

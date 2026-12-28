
import { getMyCart } from "@/lib/action/customer";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiMapPin,
  FiCheckCircle,
  FiShoppingBag,
} from "react-icons/fi";
import OrderSummary from "./OrderSummary";
import CheckoutForm from "./CheckOutFrom";


const CheckOutPage = async () => {
  const result = await getMyCart();
  const cart = Array.isArray(result) ? result : [];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-green-700 mb-3">
            <FiShoppingBag size={23} />
            <span className="text-sm font-bold uppercase tracking-wider">
              GreenBasket Checkout
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Complete Your Order
          </h1>

          <p className="text-gray-500 mt-2">
            Just a few more steps to get your fresh groceries delivered.
          </p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-8">
          <div className="flex items-center justify-center max-w-xl mx-auto">

            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center">
                <FiCheckCircle />
              </div>
              <span className="text-sm font-semibold text-green-700">
                Cart
              </span>
            </div>

            <div className="flex-1 h-1 bg-green-600 mx-3 rounded-full" />

            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
                2
              </div>
              <span className="text-sm font-semibold text-green-700">
                Checkout
              </span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-3 rounded-full" />

            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold">
                3
              </div>
              <span className="text-sm font-semibold text-gray-500">
                Confirmation
              </span>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Side */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <FiMapPin className="text-green-700" size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Delivery Information
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Enter your delivery details.
                  </p>
                </div>
              </div>

              <CheckoutForm />

            </div>
          </div>

          {/* Right Side */}
          <OrderSummary cart={cart} />

        </div>
      </div>
    </div>
  );
};

export default CheckOutPage;


import { Cart } from "@/app/components/type";
import Image from "next/image";
import {
  FiShield,
  FiPackage,
} from "react-icons/fi";

type Props = {
  cart: Cart[];
};

const OrderSummary = ({ cart }: Props) => {

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.totalPrice,
    0
  );

  const deliveryCharge = cart.length > 0 ? 60 : 0;

  const totalPrice = subtotal + deliveryCharge;

  return (
    <div className="lg:col-span-1">

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-6">

        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Order Summary
        </h2>

        {/* Products */}
        <div className="space-y-4 max-h-80 overflow-y-auto pr-1">

          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3"
              >

                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.productName}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">

                  <h3 className="font-semibold text-gray-800 text-sm truncate">
                    {item.productName}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {item.quantity} × ৳{item.price}
                  </p>

                </div>

                <p className="font-bold text-gray-900 text-sm">
                  ৳{item.totalPrice}
                </p>

              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <FiPackage className="mx-auto text-gray-300" size={35} />
              <p className="text-gray-500 text-sm mt-3">
                Your cart is empty.
              </p>
            </div>
          )}

        </div>

        <div className="border-t border-gray-100 my-6" />

        {/* Price Details */}
        <div className="space-y-4">

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Total Products</span>

            <span className="font-semibold text-gray-900">
              {cart.length}
            </span>
          </div>

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Total Quantity</span>

            <span className="font-semibold text-gray-900">
              {totalQuantity}
            </span>
          </div>

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Subtotal</span>

            <span className="font-semibold text-gray-900">
              ৳{subtotal}
            </span>
          </div>

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Delivery Charge</span>

            <span className="font-semibold text-gray-900">
              ৳{deliveryCharge}
            </span>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-5">

            <div className="flex justify-between items-center">

              <span className="font-bold text-gray-900">
                Total Amount
              </span>

              <span className="text-2xl font-bold text-green-700">
                ৳{totalPrice}
              </span>

            </div>

          </div>

        </div>

        {/* Security */}
        <div className="mt-7 bg-gray-50 rounded-xl p-4">

          <div className="flex items-center gap-2 mb-2">
            <FiShield className="text-green-700" size={20} />

            <span className="font-semibold text-gray-800 text-sm">
              Secure Checkout
            </span>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            Your personal information and order details are protected.
            Shop with confidence at GreenBasket.
          </p>

        </div>

      </div>
    </div>
  );
};

export default OrderSummary;

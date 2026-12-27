
import { getMyCart } from "@/lib/action/customer";
import Image from "next/image";
import Link from "next/link";

import {
  FiArrowLeft,
  FiArrowRight,
  FiMapPin,
  FiUser,
  FiPhone,
  FiTruck,
  FiShield,
  FiCreditCard,
  FiShoppingBag,
  FiCheckCircle,
  FiLock,
} from "react-icons/fi";

const CheckOutPage = async () => {
  const result = await getMyCart();

  const cart = Array.isArray(result) ? result : [];

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.totalPrice,
    0
  );

  const deliveryCharge = 60;
  const totalPrice = subtotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <FiShoppingBag size={22} />

            <span className="text-sm font-semibold uppercase tracking-wider">
              GreenBasket Checkout
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Complete Your Order
          </h1>

          <p className="text-gray-500 mt-2">
            Provide your delivery details and review your order.
          </p>
        </div>

        {/* Checkout Steps */}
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
                Delivery
              </span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-3 rounded-full" />

            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold">
                3
              </div>

              <span className="text-sm font-semibold text-gray-500">
                Payment
              </span>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Side - Checkout Form */}
          <div className="lg:col-span-2">

            <form className="space-y-7">

              {/* Delivery Information */}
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
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <div className="space-y-5">

                  {/* Customer Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Customer Name
                    </label>

                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="text"
                        name="customerName"
                        placeholder="Enter your full name"
                        required
                        className="w-full border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                      />
                    </div>
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Number
                    </label>

                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="tel"
                        name="contactNumber"
                        placeholder="01XXXXXXXXX"
                        required
                        className="w-full border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                      />
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Delivery Address
                    </label>

                    <textarea
                      name="deliveryAddress"
                      rows={4}
                      placeholder="Enter your complete delivery address, including area, road, house number..."
                      required
                      className="w-full border border-gray-200 rounded-xl p-4 outline-none resize-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                    />
                  </div>

                  {/* Delivery Note */}
                  <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex gap-3">
                    <FiTruck className="text-green-700 mt-1 shrink-0" size={20} />

                    <p className="text-sm text-green-800">
                      Please provide an accurate delivery address and active
                      contact number to ensure smooth delivery.
                    </p>
                  </div>

                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <FiCreditCard className="text-blue-600" size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Payment Method
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Choose your preferred payment gateway.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">

                  {/* SSLCommerz */}
                  <label className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-green-600 hover:bg-green-50/40 transition">

                    <input
                      type="radio"
                      name="paymentMethod"
                      value="sslcommerz"
                      required
                      className="w-4 h-4 accent-green-700"
                    />

                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <FiCreditCard className="text-blue-600" size={24} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        SSLCommerz
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Pay using cards, mobile banking and internet banking.
                      </p>
                    </div>

                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      Popular
                    </span>

                  </label>

                  {/* Stripe */}
                  <label className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-green-600 hover:bg-green-50/40 transition">

                    <input
                      type="radio"
                      name="paymentMethod"
                      value="stripe"
                      required
                      className="w-4 h-4 accent-green-700"
                    />

                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                      <FiCreditCard className="text-purple-600" size={24} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        Stripe
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Secure online card payment.
                      </p>
                    </div>

                  </label>

                </div>

                <div className="flex items-center gap-2 mt-6 text-gray-500 text-sm">
                  <FiLock className="text-green-700" />
                  Your payment information will be handled securely.
                </div>

              </div>

              {/* Back to Cart */}
              <Link
                href="/dashboard/customer/my-cart"
                className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900 transition"
              >
                <FiArrowLeft />
                Back to Shopping Cart
              </Link>

              {/* Proceed to Payment */}
              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full bg-green-700 hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-green-100"
              >
                Proceed to Payment
                <FiArrowRight />
              </button>

            </form>

          </div>

          {/* Right Side - Order Summary */}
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
                  <p className="text-gray-500 text-sm text-center py-5">
                    Your cart is empty.
                  </p>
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

              {/* Security Info */}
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

        </div>
      </div>
    </div>
  );
};

export default CheckOutPage;


"use client";

import { Cart } from "@/app/components/type";
import { updateCart } from "@/lib/action/customer";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiShoppingBag,
  FiTrash2,
  FiMinus,
  FiPlus,
  FiArrowLeft,
  FiArrowRight,
  FiTag,
  FiTruck,
  FiShield,
} from "react-icons/fi";



const CartProducts = ({ initialCart }: {initialCart:Cart[]}) => {
  const [cart, setCart] = useState<Cart[]>(initialCart);

  const router = useRouter();

  // Quantity Increase
  const handleIncrease = async (id: string) => {
    const item = cart.find((item) => item._id === id);

    if (!item) return;

    const newQuantity = item.quantity + 1;

    const result = await updateCart(id, newQuantity);

    if (result.modifiedCount > 0) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: newQuantity,
                totalPrice: item.price * newQuantity,
              }
            : item
        )
      );

      router.refresh();
    }
  };

  // Quantity Decrease
  const handleDecrease = async (id: string) => {
    const item = cart.find((item) => item._id === id);

  
    if (!item || item.quantity <= 1) return;

    const newQuantity = item.quantity - 1;

    const result = await updateCart(id, newQuantity);

    if (result.modifiedCount > 0) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: newQuantity,
                totalPrice: item.price * newQuantity,
              }
            : item
        )
      );

      router.refresh();
    }
  };

  // Remove Product (Frontend only)
  const handleRemove = (id: string) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item._id !== id)
    );
  };

  // Total Quantity
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.totalPrice,
    0
  );

  return (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <FiShoppingBag size={22} />

            <span className="font-semibold text-sm uppercase tracking-wider">
              Your Shopping Basket
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            My Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        <div className="bg-green-100 text-green-800 px-5 py-3 rounded-xl font-semibold">
          {cart.length} Products in Cart
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-5">

          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
              <FiShoppingBag
                size={55}
                className="mx-auto text-gray-300 mb-4"
              />

              <h2 className="text-2xl font-bold text-gray-800">
                Your Cart is Empty!
              </h2>

              <p className="text-gray-500 mt-2">
                Looks like you haven't added anything to your cart yet.
              </p>

              <Link
                href="/"
                className="inline-flex mt-6 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 md:p-6"
              >
                <div className="flex flex-col sm:flex-row gap-5">

                  {/* Product Image */}
                  <div className="relative w-full sm:w-36 h-44 sm:h-36 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="144px"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="flex-1 flex flex-col justify-between">

                    <div>
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <span className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full">
                            {item.category}
                          </span>

                          <h2 className="text-lg md:text-xl font-bold text-gray-900 mt-3">
                            {item.productName}
                          </h2>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemove(item._id)}
                          type="button"
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                          aria-label="Remove product"
                        >
                          <FiTrash2 size={19} />
                        </button>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        Store: {item.storeName}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                      {/* Quantity */}
                      <div>
                        <p className="text-xs text-gray-500 mb-2">
                          Quantity
                        </p>

                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">

                          {/* Decrease Button */}
                          <button
                            onClick={() => handleDecrease(item._id)}
                            type="button"
                            disabled={item.quantity <= 1}
                            className="px-3 py-2 hover:bg-gray-100 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Decrease quantity"
                          >
                            <FiMinus size={14} />
                          </button>

                          <span className="px-4 font-semibold text-gray-900">
                            {item.quantity}
                          </span>

                          {/* Increase Button */}
                          <button
                            onClick={() => handleIncrease(item._id)}
                            type="button"
                            className="px-3 py-2 hover:bg-gray-100 text-gray-700"
                            aria-label="Increase quantity"
                          >
                            <FiPlus size={14} />
                          </button>

                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-xs text-gray-500 mb-1">
                          Total Price
                        </p>

                        <p className="text-xl font-bold text-green-700">
                          ৳{item.totalPrice}
                        </p>

                        <p className="text-xs text-gray-400">
                          ৳{item.price} × {item.quantity}
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Continue Shopping */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900 transition py-3"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>

        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-6">

            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between text-gray-600">
                <span>Total Products</span>

                <span className="font-semibold text-gray-900">
                  {cart.length}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Total Quantity</span>

                <span className="font-semibold text-gray-900">
                  {totalQuantity}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>

                <span className="font-semibold text-gray-900">
                  ৳{totalPrice}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>

                <span className="font-semibold text-green-700">
                  Calculated at checkout
                </span>
              </div>

              <div className="border-t border-dashed border-gray-200 pt-5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">
                    Total Price
                  </span>

                  <span className="text-2xl font-bold text-green-700">
                    ৳{totalPrice}
                  </span>
                </div>
              </div>

            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className={`w-full mt-7 bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-green-100 ${
                cart.length === 0
                  ? "pointer-events-none opacity-50"
                  : ""
              }`}
            >
              Proceed to Checkout
              <FiArrowRight />
            </Link>

            {/* Benefits */}
            <div className="mt-7 space-y-4 border-t border-gray-100 pt-5">

              <div className="flex items-center gap-3 text-gray-600">
                <FiTruck className="text-green-700" size={20} />

                <span className="text-sm">
                  Convenient home delivery
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FiShield className="text-green-700" size={20} />

                <span className="text-sm">
                  Safe and secure shopping
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FiTag className="text-green-700" size={20} />

                <span className="text-sm">
                  Fresh products at fair prices
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default CartProducts;

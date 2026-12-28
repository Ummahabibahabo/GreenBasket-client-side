
"use client";

import React from "react";
import Link from "next/link";
import {
  FiUser,
  FiPhone,
  FiTruck,
  FiCreditCard,
  FiLock,
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { getPaymentInformation } from "@/lib/action/payment";

const CheckoutForm = () => {
  const handleButton = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const customerName = formData.get("customerName")?.toString().trim();
    const contactNumber = formData.get("contactNumber")?.toString().trim();
    const deliveryAddress = formData.get("deliveryAddress")?.toString().trim();
    const paymentMethod = formData.get("paymentMethod")?.toString();
    const orderDate = formData.get("orderDate")?.toString();

    // Required field validation
    if (
      !customerName ||
      !contactNumber ||
      !deliveryAddress ||
      !paymentMethod ||
      !orderDate
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    // Phone validation
    const phoneRegex = /^01[3-9][0-9]{8}$/;

    if (!phoneRegex.test(contactNumber)) {
      toast.error("Please enter a valid Bangladesh phone number.");
      return;
    }

    // Payment validation
    if (!["sslcommerz", "stripe"].includes(paymentMethod)) {
      toast.error("Please select a valid payment method.");
      return;
    }

    // Stripe validation
    if (paymentMethod === "stripe") {
      toast.error("Stripe payment is not available yet.");
      return;
    }

    // Checkout data
    const checkoutData = {
      customerName,
      contactNumber,
      deliveryAddress,
      paymentMethod,
      orderDate,
    };

    console.log("Checkout Data:", checkoutData);

    // Get SSLCommerz payment URL
    const result = await getPaymentInformation(checkoutData);

    console.log("Payment Result:", result);

    if (result.success && result.url) {
      window.location.href = result.url;
    } else {
      toast.error("Payment initialization failed!");
    }
  };

  return (
    <form onSubmit={handleButton} className="space-y-7">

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
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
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
            pattern="01[3-9][0-9]{8}"
            title="Enter a valid Bangladesh mobile number"
            required
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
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
          placeholder="House number, road, area, city..."
          required
          className="w-full border border-gray-200 rounded-xl p-4 outline-none resize-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
        />
      </div>

      {/* Delivery Information */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex gap-3">
        <FiTruck className="text-green-700 mt-1 shrink-0" size={20} />

        <p className="text-sm text-green-800">
          Please provide an accurate address and active phone number for smooth delivery.
        </p>
      </div>

      {/* Order Date */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Order Date
        </label>

        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="date"
            name="orderDate"
            required
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      {/* Payment Method */}
      <div className="border-t border-gray-100 pt-6">

        <div className="flex items-center gap-3 mb-7">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
            <FiCreditCard className="text-blue-600" size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Payment Method
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Choose how you want to pay.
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
                Cards, bKash, Nagad and Internet Banking.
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
                Secure international card payment.
              </p>
            </div>
          </label>

        </div>

        <div className="flex items-center gap-2 mt-6 text-gray-500 text-sm">
          <FiLock className="text-green-700" />
          Your payment information is handled securely.
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-5">

        <Link
          href="/dashboard/customer/my-cart"
          className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900"
        >
          <FiArrowLeft />
          Back to Shopping Cart
        </Link>

        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-green-100"
        >
          Proceed to Payment
          <FiArrowRight />
        </button>

      </div>

    </form>
  );
};

export default CheckoutForm;

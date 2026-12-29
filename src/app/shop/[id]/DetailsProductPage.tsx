
"use client";

import { Product } from "@/app/components/type";
import { addCart } from "@/lib/action/customer";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  FiShoppingCart,
  FiPackage,
  FiTruck,
  FiCheckCircle,
  FiAlertCircle,
  FiUser,
  FiMail,
  FiMinus,
  FiPlus,
} from "react-icons/fi";

import { MdOutlineStorefront } from "react-icons/md";
import { toast } from "react-toastify";

const DetailsProductPage = ({
  detailsData,
}: {
  detailsData: Product;
}) => {
  const router = useRouter();

  const discount = detailsData.discountPercentage || 0;
  const isAvailable = detailsData.stockQuantity > 0;

  const [quantity, setQuantity] = useState(1);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const userEmail = user?.email?.toLowerCase();
  const managerEmail = detailsData.managerEmail?.toLowerCase();

  // Only customer can add to cart
  const isCustomer = user?.role === "customer";

  // Check own product
  const isOwnProduct = userEmail === managerEmail;

  // Quantity Increase
  const handleIncrease = () => {
    if (quantity < detailsData.stockQuantity) {
      setQuantity(quantity + 1);
    }
  };

  // Quantity Decrease
  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Add To Cart
  const handleAddToCart = async () => {
    if (!user?.email) {
      toast.error("Please login first!");
      return;
    }

    if (!isCustomer) {
      toast.error("Only customers can add products to cart!");
      return;
    }

    if (!detailsData._id) {
      toast.error("Product not found!");
      return;
    }

    if (!isAvailable) {
      toast.error("This product is out of stock!");
      return;
    }

    if (isOwnProduct) {
      toast.error("You cannot add your own product!");
      return;
    }

    const result = await addCart({
      productId: detailsData._id,
      quantity,
      userEmail: user.email.toLowerCase(),
    });

    if (result?.acknowledged === true) {
      toast.success(
        `${detailsData.productName} added to cart successfully!`
      );

      router.refresh();
      router.push("/dashboard/customer/my-cart");
    } else {
      toast.error("Failed to add product to cart!");
    }
  };

  // Total Price
  const totalPrice =
    Number(detailsData.discountedPrice || detailsData.regularPrice) *
    quantity;

  // Regular Total Price
  const regularTotalPrice = detailsData.regularPrice * quantity;

  return (
    <div className="min-h-screen bg-[#f7faf7] px-4 py-10 dark:bg-[#101c19] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-green-700 dark:text-green-400">
            GreenBasket Marketplace
          </p>

          <h1 className="text-3xl font-extrabold text-[#123D32] dark:text-white sm:text-4xl">
            Product Details
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
            Discover fresh and quality products from trusted local stores.
            Find all the information you need about this product.
          </p>
        </div>

        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span>Home</span>
          <span>/</span>
          <span>Shop</span>
          <span>/</span>
          <span className="font-semibold text-green-700 dark:text-green-400">
            Product Details
          </span>
        </div>

        {/* Main Product Card */}
        <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl shadow-green-900/5 dark:border-gray-700 dark:bg-[#192a25]">

          {/* Product Image */}
          <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#e8f5eb] via-[#f7fbf7] to-[#dcefe2] dark:from-[#203a34] dark:via-[#172b29] dark:to-[#203a34]">

            {discount > 0 && (
              <div className="absolute left-5 top-5 z-10 rounded-full bg-red-500 px-5 py-2 text-sm font-bold text-white shadow-lg">
                {discount}% OFF
              </div>
            )}

            <div
              className={`absolute right-5 top-5 z-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-md ${
                isAvailable
                  ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
                  : "bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-300"
              }`}
            >
              {isAvailable ? <FiCheckCircle /> : <FiAlertCircle />}
              {isAvailable ? "Available" : "Out of Stock"}
            </div>

            <img
              src={detailsData.image}
              alt={detailsData.productName}
              className="block h-[350px] w-full object-contain p-5 transition-transform duration-500 hover:scale-105 sm:h-[500px] sm:p-8 lg:h-[600px] lg:p-10"
            />
          </div>

          {/* Product Information */}
          <div className="p-5 sm:p-8 lg:p-10">

            {/* Category */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800 dark:bg-green-900/40 dark:text-green-300">
                {detailsData.category}
              </span>

              <span className="text-sm text-gray-400">
                Product ID: {detailsData._id}
              </span>
            </div>

            {/* Product Name */}
            <h2 className="text-3xl font-extrabold leading-tight text-[#123D32] dark:text-white sm:text-4xl">
              {detailsData.productName}
            </h2>

            {/* Description */}
            <p className="mt-5 text-sm leading-8 text-gray-600 dark:text-gray-300 sm:text-base">
              {detailsData.description}
            </p>

            {/* Price Section */}
            <div className="mt-8 rounded-2xl border border-green-100 bg-[#f2faf3] p-5 dark:border-gray-700 dark:bg-[#203a34] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="mb-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Our Best Price
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-4xl font-extrabold text-[#123D32] dark:text-green-300">
                      ৳
                      {Number(
                        detailsData.discountedPrice ||
                          detailsData.regularPrice
                      )}
                    </h3>

                    {discount > 0 && (
                      <span className="text-lg text-gray-400 line-through">
                        ৳{detailsData.regularPrice}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Price per {detailsData.unit}
                  </p>
                </div>

                {discount > 0 && (
                  <div className="rounded-xl bg-red-50 px-5 py-4 text-center dark:bg-red-900/20">
                    <p className="text-2xl font-extrabold text-red-500">
                      {discount}%
                    </p>

                    <p className="text-xs font-semibold text-red-500">
                      Discount
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Product Information */}
            <div className="mt-8">
              <h3 className="mb-5 text-xl font-bold text-[#123D32] dark:text-white">
                Product Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-[#20302b]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-xl text-green-700 dark:bg-green-900/40 dark:text-green-300">
                    <FiPackage />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Product Unit
                    </p>
                    <p className="mt-1 font-bold text-gray-800 dark:text-white">
                      {detailsData.unit}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-[#20302b]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                    <FiTruck />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Available Stock
                    </p>
                    <p className="mt-1 font-bold text-gray-800 dark:text-white">
                      {detailsData.stockQuantity} {detailsData.unit}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-[#20302b]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-600 dark:bg-purple-900/40 dark:text-purple-300">
                    <MdOutlineStorefront />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Category
                    </p>
                    <p className="mt-1 font-bold text-gray-800 dark:text-white">
                      {detailsData.category}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-8 rounded-2xl border border-green-100 bg-[#f8fcf8] p-5 dark:border-gray-700 dark:bg-[#203a34] sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <h3 className="text-xl font-extrabold text-[#123D32] dark:text-white">
                    Select Quantity
                  </h3>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Choose how many products you want to purchase.
                  </p>

                  <p className="mt-2 text-xs font-medium text-green-700 dark:text-green-400">
                    Maximum available: {detailsData.stockQuantity} {detailsData.unit}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={quantity <= 1}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-green-200 bg-white text-xl text-[#123D32] transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:bg-[#17251B] dark:text-white"
                  >
                    <FiMinus />
                  </button>

                  <div className="flex h-12 min-w-16 items-center justify-center rounded-xl border border-green-200 bg-white px-4 text-xl font-extrabold text-[#123D32] dark:border-gray-600 dark:bg-[#17251B] dark:text-white">
                    {quantity}
                  </div>

                  <button
                    type="button"
                    onClick={handleIncrease}
                    disabled={quantity >= detailsData.stockQuantity}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123D32] text-xl text-white transition hover:bg-[#1b5948] disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-green-100 pt-5 dark:border-gray-600">
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Total Price ({quantity} {detailsData.unit})
                  </p>

                  <p className="mt-1 text-3xl font-extrabold text-[#123D32] dark:text-green-300">
                    ৳{totalPrice.toLocaleString("en-IN")}
                  </p>
                </div>

                {discount > 0 && (
                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      Original Total
                    </p>

                    <p className="mt-1 text-lg font-bold text-gray-400 line-through">
                      ৳{regularTotalPrice.toLocaleString("en-IN")}
                    </p>

                    <p className="text-sm font-bold text-green-600 dark:text-green-400">
                      You Save ৳
                      {(regularTotalPrice - totalPrice).toLocaleString("en-IN")}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Add To Cart */}
            <div className="mt-8 flex justify-center">
              {isPending ? (
                <button
                  disabled
                  className="w-full cursor-wait rounded-xl bg-gray-400 px-6 py-4 font-bold text-white sm:w-auto sm:min-w-[280px]"
                >
                  Checking...
                </button>
              ) : !isCustomer ? (
                <div className="w-full rounded-xl border border-orange-200 bg-orange-50 px-5 py-4 text-center dark:border-orange-900 dark:bg-orange-900/20 sm:w-auto sm:min-w-[300px]">
                  <p className="font-bold text-orange-700 dark:text-orange-300">
                    Only Customers Can Add To Cart
                  </p>

                  <p className="mt-1 text-sm text-orange-600 dark:text-orange-400">
                    Admin and Manager cannot add products to cart.
                  </p>
                </div>
              ) : isOwnProduct ? (
                <div className="w-full rounded-xl border border-orange-200 bg-orange-50 px-5 py-4 text-center dark:border-orange-900 dark:bg-orange-900/20 sm:w-auto sm:min-w-[300px]">
                  <p className="font-bold text-orange-700 dark:text-orange-300">
                    You Cannot Add Your Own Product
                  </p>

                  <p className="mt-1 text-sm text-orange-600 dark:text-orange-400">
                    This product belongs to your store.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!isAvailable}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#123D32] px-6 py-4 text-base font-bold text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:bg-[#1b5948] disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto sm:min-w-[280px]"
                >
                  <FiShoppingCart className="text-xl" />
                  {isAvailable ? "Add to Cart" : "Out of Stock"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Store Information */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-green-100 bg-white shadow-lg shadow-green-900/5 dark:border-gray-700 dark:bg-[#192a25]">
          <div className="border-b border-gray-100 bg-[#f2faf3] px-6 py-5 dark:border-gray-700 dark:bg-[#203a34] sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123D32] text-2xl text-white">
                <MdOutlineStorefront />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#123D32] dark:text-white">
                  Store Information
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Product seller and store details
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex justify-center sm:justify-start">
                <img
                  src={detailsData.managerImage}
                  alt={detailsData.managerName}
                  className="h-24 w-24 rounded-2xl border-4 border-green-100 object-cover shadow-md dark:border-gray-600"
                />
              </div>

              <div className="flex-1">
                <h4 className="text-xl font-extrabold text-[#123D32] dark:text-white">
                  {detailsData.storeName}
                </h4>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
                      <FiUser />
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Store Manager
                      </p>
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {detailsData.managerName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                      <FiMail />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Manager Email
                      </p>
                      <p className="break-all font-semibold text-gray-800 dark:text-white">
                        {detailsData.managerEmail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Benefits */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-green-100 bg-white p-6 text-center dark:border-gray-700 dark:bg-[#192a25]">
            <FiCheckCircle className="mx-auto text-3xl text-green-600 dark:text-green-400" />
            <h4 className="mt-3 font-bold text-[#123D32] dark:text-white">
              Quality Products
            </h4>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Carefully selected products for your daily needs.
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 text-center dark:border-gray-700 dark:bg-[#192a25]">
            <FiTruck className="mx-auto text-3xl text-blue-600 dark:text-blue-400" />
            <h4 className="mt-3 font-bold text-[#123D32] dark:text-white">
              Fast Delivery
            </h4>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Get your grocery products delivered to your doorstep.
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 text-center dark:border-gray-700 dark:bg-[#192a25]">
            <MdOutlineStorefront className="mx-auto text-3xl text-purple-600 dark:text-purple-400" />
            <h4 className="mt-3 font-bold text-[#123D32] dark:text-white">
              Trusted Stores
            </h4>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Shop confidently from our marketplace stores.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DetailsProductPage;

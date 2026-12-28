
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
  FiMapPin,
  FiShoppingCart,
  FiShoppingBag,
} from "react-icons/fi";

import { Product } from "../type";
import { addCart } from "@/lib/action/customer";
import { authClient } from "@/lib/auth-client";

const FeaturedProducts = ({ products }: { products: Product[] }) => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [loadingId, setLoadingId] = useState<string | null>(null);

  const featuredItems = products.slice(0, 8);

  const handleAddToCart = async (item: Product) => {
    if (!user?.email) {
      toast.error("Please login first!");
      return;
    }

    if (!item._id) {
      toast.error("Product not found!");
      return;
    }

    if (item.stockQuantity <= 0) {
      toast.error("This product is out of stock!");
      return;
    }

    if (user.email.toLowerCase() === item.managerEmail?.toLowerCase()) {
      toast.error("You cannot add your own product!");
      return;
    }

    setLoadingId(item._id);

    const result = await addCart({
      productId: item._id,
      quantity: 1,
      userEmail: user.email.toLowerCase(),
    });

    setLoadingId(null);

    if (result?.acknowledged === true) {
      toast.success(`${item.productName} added to cart!`);
      router.refresh();
    } else {
      toast.error("Could not add product to cart.");
    }
  };

  return (
    <section id="featured-products" className="py-12 md:py-16">
      {/* Section Heading */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#E5F1E7] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]">
            Fresh Picks
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
            Featured Products
          </h2>

          <p className="mt-2 max-w-xl text-sm text-[#555F57] dark:text-gray-300 md:text-base">
            Handpicked daily groceries loaded directly from our trusted local
            stores.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full border border-[#237A45] px-5 py-2.5 text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#237A45] hover:text-white dark:border-[#7CD49B] dark:text-[#7CD49B] dark:hover:bg-[#237A45] dark:hover:text-white"
        >
          View All Products
          <FiArrowRight />
        </Link>
      </div>

      {/* Product Cards Grid */}
      {featuredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-7">
          {featuredItems.map((item) => {
            const discount = Number(item.discountPercentage || 0);
            const isAvailable = item.stockQuantity > 0;
            const isLoading = loadingId === item._id;

            const sellingPrice = Number(
              item.discountedPrice || item.regularPrice
            );

            return (
              <div
                key={item._id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EDE7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-[#344A39] dark:bg-[#17251B]"
              >
                {/* Product Image */}
                <Link
                  href={`/shop/${item._id}`}
                  className="relative block h-48 overflow-hidden bg-[#F5F8F5] sm:h-52 md:h-56 dark:bg-[#203025]"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Category Badge */}
                  <span className="absolute left-3 top-3 rounded-full bg-[#237A45] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                    {item.category}
                  </span>

                  {/* Discount Badge */}
                  {discount > 0 && (
                    <span className="absolute right-3 top-3 rounded-full bg-[#E69B32] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                      {discount}% OFF
                    </span>
                  )}
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  {/* Store Name */}
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#237A45] dark:text-[#7CD49B]">
                    <FiMapPin size={13} className="shrink-0" />
                    <span className="truncate">{item.storeName}</span>
                  </div>

                  {/* Product Name */}
                  <Link href={`/shop/${item._id}`}>
                    <h3 className="line-clamp-1 text-base font-bold text-[#263D2F] transition-colors duration-300 group-hover:text-[#237A45] dark:text-white dark:group-hover:text-[#7CD49B]">
                      {item.productName}
                    </h3>
                  </Link>

                  {/* Availability & Unit */}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isAvailable
                          ? "bg-[#E5F1E7] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]"
                          : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {isAvailable ? (
                        <FiCheckCircle size={11} />
                      ) : (
                        <FiAlertCircle size={11} />
                      )}

                      {isAvailable ? "In Stock" : "Out of Stock"}
                    </span>

                    <span className="text-xs text-[#829084] dark:text-gray-400">
                      Unit: {item.unit}
                    </span>
                  </div>

                  {/* Price Section */}
                  <div className="mb-4 mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-xl font-extrabold text-[#237A45] dark:text-[#7CD49B]">
                      ৳{sellingPrice}
                    </span>

                    {discount > 0 && (
                      <span className="text-sm text-[#829084] line-through dark:text-gray-400">
                        ৳{item.regularPrice}
                      </span>
                    )}

                    <span className="text-xs text-[#829084] dark:text-gray-400">
                      / {item.unit}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    type="button"
                    disabled={!isAvailable || isLoading}
                    onClick={() => handleAddToCart(item)}
                    className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#237A45] py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#174D2D] active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    <FiShoppingCart size={16} />

                    {isLoading
                      ? "Adding..."
                      : isAvailable
                        ? "Add to Cart"
                        : "Out of Stock"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-2xl border border-dashed border-[#E8EDE7] bg-white py-16 text-center dark:border-[#344A39] dark:bg-[#17251B]">
          <FiShoppingBag className="mx-auto mb-3 text-4xl text-[#829084]" />

          <h3 className="text-lg font-bold text-[#263D2F] dark:text-white">
            No products available yet
          </h3>

          <p className="mt-1 text-sm text-[#555F57] dark:text-gray-400">
            Check back soon for fresh groceries from our local stores.
          </p>
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;

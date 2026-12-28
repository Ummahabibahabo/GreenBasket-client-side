
"use client";

import Link from "next/link";
import {
  FiArrowRight,
  FiTag,
  FiMapPin,
} from "react-icons/fi";

import { Product } from "../type";

const SpecialOffers = ({ products }: { products: Product[] }) => {
  const discountedProducts = products
    .filter((item) => Number(item.discountPercentage) > 0)
    .slice(0, 6);

  return (
    <section
      id="special-offers"
      className="my-12 rounded-3xl border border-[#E8EDE7] bg-gradient-to-br from-[#E5F1E7] via-[#FAF9F2] to-[#FFF4E3] p-5 dark:border-[#344A39] dark:from-[#172E20] dark:via-[#17251B] dark:to-[#242318] sm:p-8 md:my-16 md:p-10"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E69B32] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-white">
            <FiTag size={13} />
            Limited Time Deals
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
            Special Offers
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#555F57] dark:text-gray-300 md:text-base">
            Save more on your everyday groceries with active discounts across
            fresh produce and pantry staples.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#237A45] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#174D2D]"
        >
          See All Deals
          <FiArrowRight />
        </Link>
      </div>

      {/* Product Cards */}
      {discountedProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {discountedProducts.map((item) => {
            const discount = Number(item.discountPercentage || 0);
            const regularPrice = Number(item.regularPrice);
            const discountedPrice = Number(
              item.discountedPrice || item.regularPrice
            );

            const savedAmount = Math.max(
              0,
              regularPrice - discountedPrice
            );

            return (
              <div
                key={item._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8EDE7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#344A39] dark:bg-[#17251B]"
              >
                {/* Product Image */}
                <Link
                  href={`/shop/${item._id}`}
                  className="relative block h-52 overflow-hidden bg-[#F5F8F5] dark:bg-[#203025]"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Discount Badge */}
                  <span className="absolute left-3 top-3 rounded-full bg-[#E69B32] px-3 py-1.5 text-xs font-extrabold text-white shadow-sm">
                    -{discount}% OFF
                  </span>
                </Link>

                {/* Product Information */}
                <div className="flex flex-1 flex-col p-5">

                  {/* Store Name */}
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#237A45] dark:text-[#7CD49B]">
                    <FiMapPin size={13} className="shrink-0" />
                    <span className="truncate">{item.storeName}</span>
                  </div>

                  {/* Product Name */}
                  <Link href={`/shop/${item._id}`}>
                    <h3 className="line-clamp-1 text-lg font-bold text-[#263D2F] transition-colors group-hover:text-[#237A45] dark:text-white dark:group-hover:text-[#7CD49B]">
                      {item.productName}
                    </h3>
                  </Link>

                  {/* Discount Information */}
                  <div className="mt-3">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF4E3] px-3 py-1.5 text-xs font-bold text-[#B87213] dark:bg-[#3A2D18] dark:text-[#F4B860]">
                      <FiTag size={12} />
                      Save ৳{savedAmount}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#237A45] dark:text-[#7CD49B]">
                      ৳{discountedPrice}
                    </span>

                    <span className="text-sm text-[#829084] line-through dark:text-gray-400">
                      ৳{regularPrice}
                    </span>
                  </div>

                  {/* Shop Now Button */}
                  <Link
                    href={`/shop/${item._id}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#237A45] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#174D2D] active:scale-[0.98]"
                  >
                    Shop Now
                    <FiArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#C9D9CC] bg-white/80 py-14 text-center dark:border-[#344A39] dark:bg-[#17251B]/80">
          <FiTag className="mx-auto mb-3 text-4xl text-[#E69B32]" />

          <h3 className="text-lg font-bold text-[#263D2F] dark:text-white">
            No active discounts right now
          </h3>

          <p className="mt-1 text-sm text-[#555F57] dark:text-gray-400">
            Browse our shop for affordable everyday prices.
          </p>
        </div>
      )}
    </section>
  );
};

export default SpecialOffers;


"use client";

import { useState } from "react";
import { Product } from "../components/type";
import { CiSearch } from "react-icons/ci";
import { FiShoppingBag, FiFilter } from "react-icons/fi";
import ShopCardPage from "./shopcard";

const ShopSearchPage = ({ result }: { result: Product[] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectCategory, setSelectCategory] = useState("All Products");

  const categories = [
    "All Products",
    "Fruits",
    "Vegetables",
    "Dairy",
    "Meat & Fish",
    "Grains",
    "Beverages",
    "Snacks",
    "Cooking Essentials",
    "Bakery",
    "Frozen Foods",
  ];

  const filterdItem = result.filter((item) => {
    const matchSearch = item.productName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchCategory =
      selectCategory === "All Products" ||
      item.category === selectCategory;

    return matchCategory && matchSearch;
  });

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <FiShoppingBag className="mr-2 inline" />
              Fresh & Healthy Products
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Explore Our Shop
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-gray-500 dark:text-gray-400">
            Discover fresh groceries and quality products for your everyday needs.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-8 max-w-7xl">
          <div className="relative">
            <CiSearch
              size={25}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search your favorite products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-14 pr-5 text-gray-800 shadow-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:ring-green-900"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <FiFilter className="text-green-700 dark:text-green-400" />
            <h2 className="font-bold text-gray-800 dark:text-white">
              Shop By Category
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectCategory(category)}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                  selectCategory === category
                    ? "bg-[#237A45] text-white shadow-md shadow-green-200 dark:shadow-none"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-600 hover:bg-green-50 hover:text-green-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Our Products
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Find the best products for you
            </p>
          </div>

          <span className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
            {filterdItem.length} Products
          </span>
        </div>

        {/* Products */}
        {filterdItem.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filterdItem.map((item) => (
              <ShopCardPage key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center dark:border-gray-700 dark:bg-gray-900">
            <FiShoppingBag className="mx-auto mb-4 text-5xl text-gray-300" />

            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              Product Not Found!
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Try searching with another product name or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ShopSearchPage;


import { Product } from "../components/type";
import Image from "next/image";
import Link from "next/link";
import {
  FiShoppingBag,
  FiArrowRight,
  FiMapPin,
  FiPackage,
  FiTrendingUp,
} from "react-icons/fi";

const ShopCardPage = ({ item }: { item: Product }) => {
  const stock = Number(item.stockQuantity) || 0;
  const sold = Number(item.soldQuantity) || 0;

  // Stock Status
  const isSoldOut = stock <= 0;
  const isLowStock = stock >= 1 && stock <= 10;
  const isAvailable = stock >= 11;

  const stockStatus = isSoldOut
    ? "Out of Stock"
    : isLowStock
      ? "Low Stock"
      : "Available Stock";

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">

      {/* Product Image */}
      <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={item.image}
          alt={item.productName}
          fill
          className={`object-cover transition duration-500 group-hover:scale-110 ${
            isSoldOut ? "opacity-60" : ""
          }`}
        />

        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
          {item.category}
        </span>

        {/* Discount Badge */}
        {Number(item.discountPercentage) > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
            {item.discountPercentage}% OFF
          </span>
        )}

        {/* Stock Status Badge */}
        {isLowStock && (
          <span className="absolute bottom-3 left-3 rounded-full bg-yellow-500 px-3 py-2 text-xs font-bold text-white shadow-lg">
            LOW STOCK
          </span>
        )}

        {isSoldOut && (
          <span className="absolute bottom-3 right-3 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
            OUT OF STOCK
          </span>
        )}

        {isAvailable && (
          <span className="absolute bottom-3 left-3 rounded-full bg-green-600 px-3 py-2 text-xs font-bold text-white shadow-lg">
            AVAILABLE STOCK
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Store Name */}
        <div className="mb-3 flex items-start gap-2 rounded-lg border border-green-100 bg-green-50 px-3 py-2 dark:border-green-900 dark:bg-green-950/40">
          <FiMapPin
            className="mt-0.5 shrink-0 text-green-600"
            size={15}
          />

          <p className="text-xs font-semibold leading-relaxed text-green-800 dark:text-green-400">
            {item.storeName}
          </p>
        </div>

        {/* Product Name */}
        <h2 className="mb-3 text-lg font-bold text-gray-800 transition group-hover:text-green-700 dark:text-white">
          {item.productName}
        </h2>

        {/* Description */}
        <p className="mb-4 line-clamp-2 min-h-10 text-sm text-gray-500 dark:text-gray-400">
          {item.description}
        </p>

        {/* Price */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl font-bold text-green-700 dark:text-green-400">
            ৳{item.discountedPrice || item.regularPrice}
          </span>

          {Number(item.discountPercentage) > 0 && (
            <span className="text-sm text-gray-400 line-through">
              ৳{item.regularPrice}
            </span>
          )}

          <span className="text-xs text-gray-400">
            / {item.unit}
          </span>
        </div>

        {/* Stock & Sold Information */}
        <div className="mb-5 space-y-3 rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800">

          {/* Stock Quantity */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FiPackage className="text-green-600" />
              Available Stock
            </span>

            <span className={`text-sm font-bold ${
              isSoldOut
                ? "text-red-600"
                : isLowStock
                  ? "text-yellow-600"
                  : "text-green-700 dark:text-green-400"
            }`}>
              {stock} {item.unit}
            </span>
          </div>

          {/* Stock Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Stock Status
            </span>

            <span className={`rounded-full px-3 py-1 text-xs font-bold ${
              isSoldOut
                ? "bg-red-100 text-red-700"
                : isLowStock
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
            }`}>
              {stockStatus}
            </span>
          </div>

          {/* Total Sold */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FiTrendingUp className="text-blue-600" />
              Total Sold
            </span>

            <span className="text-sm font-bold text-blue-700 dark:text-blue-400">
              {sold} {item.unit}
            </span>
          </div>
        </div>

        {/* Button */}
        {isSoldOut ? (
          <button
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-gray-300 py-3 font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-400"
          >
            <FiShoppingBag />
            Out of Stock
          </button>
        ) : (
          <Link
            href={`/shop/${item._id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#237A45] py-3 font-semibold text-white transition hover:bg-green-800"
          >
            <FiShoppingBag />
            View Details
            <FiArrowRight className="transition group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default ShopCardPage;

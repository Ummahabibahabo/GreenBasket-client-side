
import { Product } from "../components/type";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag, FiArrowRight, FiMapPin } from "react-icons/fi";

const ShopCardPage = ({ item }: { item: Product }) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">

      {/* Product Image */}
      <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={item.image}
          alt={item.productName}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />

        <span className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
          {item.category}
        </span>

        
       {Number(item.discountPercentage) > 0 && (
  <span className="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
    {item.discountPercentage}% OFF
  </span>
)}
      </div>

      {/* Product Details */}
      <div className="p-5">

       <div className="mb-3 flex items-start gap-2 rounded-lg border border-green-100 bg-green-50 px-3 py-2 dark:border-green-900 dark:bg-green-950/40">
  <FiMapPin className="mt-0.5 shrink-0 text-green-600" size={15} />

  <p className="text-xs font-semibold leading-relaxed text-green-800 dark:text-green-400">
    {item.storeName}
  </p>
</div>

        <h2 className="mb-3 text-lg font-bold text-gray-800 transition group-hover:text-green-700 dark:text-white">
          {item.productName}
        </h2>

        <p className="mb-4 line-clamp-2 min-h-10 text-sm text-gray-500 dark:text-gray-400">
          {item.description}
        </p>

        {/* Price */}
        <div className="mb-5 flex items-center gap-2">
          <span className="text-xl font-bold text-green-700 dark:text-green-400">
            ৳{item.discountedPrice}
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

        {/* Button */}
        <Link
          href={`/shop/${item._id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#237A45] py-3 font-semibold text-white transition hover:bg-green-800"
        >
          <FiShoppingBag />
          View Details
          <FiArrowRight className="transition group-hover:translate-x-1" />
        </Link>

      </div>
    </div>
  );
};

export default ShopCardPage;

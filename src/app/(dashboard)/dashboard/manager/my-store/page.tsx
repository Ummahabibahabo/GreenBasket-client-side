
import { Product } from "@/app/components/type";
import { ManagersOwnProduct } from "@/lib/action/manager";
import Image from "next/image";
import { FiEdit, FiTrash2, FiPackage, FiShoppingBag } from "react-icons/fi";

const ManagerMyStorePage = async () => {
  const result = await ManagersOwnProduct();
  const products:Product[] = result || [];

  const totalStock = products.reduce(
    (total, product) => total + product.stockQuantity,
    0
  );

  return (
    <div className=" bg-[#F5F8F5] px-3 py-6 dark:bg-gray-950 sm:px-5 md:px-8 md:py-8">

      <div>

        {/* Header */}
        <div className="mb-6 md:mb-8">
          <p className="text-xs font-bold tracking-wider text-green-700 sm:text-sm">
            MANAGER DASHBOARD
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            My Store Products
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage all products from your assigned store.
          </p>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-5">

          <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900 sm:rounded-2xl sm:p-6">
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">
                Total Products
              </p>

              <h2 className="mt-2 text-2xl font-bold text-green-700 sm:text-3xl">
                {products.length}
              </h2>
            </div>

            <FiPackage className="text-2xl text-green-700 sm:text-4xl" />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900 sm:rounded-2xl sm:p-6">
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">
                Total Stock
              </p>

              <h2 className="mt-2 text-2xl font-bold text-green-700 sm:text-3xl">
                {totalStock}
              </h2>
            </div>

            <FiShoppingBag className="text-2xl text-green-700 sm:text-4xl" />
          </div>

        </div>

        {/* Product List */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:rounded-2xl">

          <div className="border-b border-gray-100 p-4 dark:border-gray-800 sm:p-5">

            <h2 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
              All Products
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {products.length} products available in your store
            </p>

          </div>

          {products.length > 0 ? (

            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto lg:block">

                <table className="w-full text-left">

                  <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-800">
                    <tr>
                      <th className="px-5 py-4">Product</th>
                      <th className="px-5 py-4">Category</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4">Discount</th>
                      <th className="px-5 py-4">Stock</th>
                      <th className="px-5 py-4">Store</th>
                      <th className="px-5 py-4 text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">

                    {products.map((product) => (

                      <tr
                        key={product._id}
                        className="transition hover:bg-green-50/50 dark:hover:bg-gray-800/60"
                      >

                        {/* Product */}
                        <td className="px-5 py-5">
                          <div className="flex items-center gap-3">

                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                              <Image
                                src={product.image}
                                alt={product.productName}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </div>

                            <div className="min-w-0">
                              <h3 className="font-bold text-gray-900 dark:text-white">
                                {product.productName}
                              </h3>

                              <p className="mt-1 text-xs text-gray-400">
                                Added: {product.createdAt}
                              </p>
                            </div>

                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-5 py-5">
                          <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                            {product.category}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="px-5 py-5">
                          <p className="font-bold text-green-700">
                            ৳{product.discountedPrice}
                          </p>

                          <p className="text-xs text-gray-400 line-through">
                            ৳{product.regularPrice}
                          </p>

                          <p className="text-xs text-gray-400">
                            Per {product.unit}
                          </p>
                        </td>

                        {/* Discount */}
                        <td className="px-5 py-5">
                          <span className="whitespace-nowrap rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                            {product.discountPercentage}% OFF
                          </span>
                        </td>

                        {/* Stock */}
                        <td className="px-5 py-5">
                          <span className="font-semibold text-gray-800 dark:text-white">
                            {product.stockQuantity}
                          </span>

                          <span className="ml-1 text-xs text-gray-400">
                            {product.unit}
                          </span>
                        </td>

                        {/* Store */}
                        <td className="px-5 py-5">
                          <p className="max-w-[180px] text-sm font-medium text-gray-700 dark:text-gray-300">
                            {product.storeName}
                          </p>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-5">
                          <div className="flex items-center justify-center gap-2">

                            <button className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-200">
                              <FiEdit />
                              Edit
                            </button>

                            <button className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100">
                              <FiTrash2 />
                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

              {/* Mobile & Tablet Rows */}
              <div className="divide-y divide-gray-100 lg:hidden dark:divide-gray-800">

                {products.map((product) => (

                  <div
                    key={product._id}
                    className="p-4 transition hover:bg-green-50/50 dark:hover:bg-gray-800/50 sm:p-5"
                  >

                    {/* Product Information */}
                    <div className="flex items-start gap-3 sm:gap-4">

                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-24 sm:w-24">
                        <Image
                          src={product.image}
                          alt={product.productName}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">

                        <h3 className="break-words text-base font-bold text-gray-900 dark:text-white sm:text-lg">
                          {product.productName}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                          {product.storeName}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">

                          <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800">
                            {product.category}
                          </span>

                          <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
                            {product.discountPercentage}% OFF
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* Product Details */}
                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3 dark:bg-gray-800 sm:grid-cols-4">

                      <div>
                        <p className="text-xs text-gray-400">
                          Price
                        </p>

                        <p className="mt-1 font-bold text-green-700">
                          ৳{product.discountedPrice}
                        </p>

                        <p className="text-xs text-gray-400 line-through">
                          ৳{product.regularPrice}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Stock
                        </p>

                        <p className="mt-1 font-bold text-gray-800 dark:text-white">
                          {product.stockQuantity} {product.unit}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Unit
                        </p>

                        <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                          {product.unit}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Added Date
                        </p>

                        <p className="mt-1 text-xs font-medium text-gray-800 dark:text-white">
                          {product.createdAt}
                        </p>
                      </div>

                    </div>

                    {/* Description */}
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {product.description}
                    </p>

                    {/* Actions */}
                    <div className="mt-4 flex gap-3">

                      <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-100 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-200">
                        <FiEdit />
                        Edit
                      </button>

                      <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100">
                        <FiTrash2 />
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </>

          ) : (

            <div className="px-4 py-16 text-center sm:py-20">

              <FiPackage className="mx-auto text-5xl text-gray-300" />

              <h3 className="mt-4 text-lg font-bold text-gray-800 dark:text-white sm:text-xl">
                No Products Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                No products are available in your assigned store.
              </p>

            </div>

          )}

        </div>

      </div>
    </div>
  );
};

export default ManagerMyStorePage;


import { ManagersOrders, ManagersOwnProduct } from "@/lib/action/manager";
import { Product } from "@/app/components/type";
import {
  FiPackage,
  FiCheckCircle,
  FiAlertTriangle,
  FiXCircle,
  FiShoppingBag,
  FiClock,
  FiTruck,
  FiDollarSign,
} from "react-icons/fi";
import type { IconType } from "react-icons";

type ManagerOrder = {
  _id?: string;
  totalAmount?: number;
  paymentStatus?: string;
  orderStatus?: string;
};

const ManagerOverviewPage = async () => {
  // Get manager's own products and orders
  const [productResult, orderResult] = await Promise.all([
    ManagersOwnProduct(),
    ManagersOrders(),
  ]);

  const products: Product[] = Array.isArray(productResult)
    ? productResult
    : [];

  const orders: ManagerOrder[] = Array.isArray(orderResult)
    ? orderResult
    : [];

  // Product Statistics
  const totalProducts = products.length;

  const availableProducts = products.filter(
    (product) => Number(product.stockQuantity) >= 11
  ).length;

  const lowStockProducts = products.filter((product) => {
    const stock = Number(product.stockQuantity);
    return stock >= 1 && stock <= 10;
  }).length;

  const outOfStockProducts = products.filter(
    (product) => Number(product.stockQuantity) <= 0
  ).length;

  // Order Statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "Delivered"
  ).length;

  // Total Sales: Only Paid Orders
  const totalSales = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce(
      (total, order) => total + (Number(order.totalAmount) || 0),
      0
    );

  // Statistics Cards
  const statistics: {
    title: string;
    value: string;
    description: string;
    icon: IconType;
    color: string;
    bg: string;
  }[] = [
    {
      title: "Total Products",
      value: totalProducts.toString(),
      description: "Total products in your store",
      icon: FiPackage,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-950/50",
    },
    {
      title: "Available Products",
      value: availableProducts.toString(),
      description: "Products with stock 11 or more",
      icon: FiCheckCircle,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-950/50",
    },
    {
      title: "Low Stock Products",
      value: lowStockProducts.toString(),
      description: "Products with stock between 1-10",
      icon: FiAlertTriangle,
      color: "text-yellow-600 dark:text-yellow-400",
      bg: "bg-yellow-100 dark:bg-yellow-950/50",
    },
    {
      title: "Out of Stock Products",
      value: outOfStockProducts.toString(),
      description: "Products with zero stock",
      icon: FiXCircle,
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-100 dark:bg-red-950/50",
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      description: "All orders received",
      icon: FiShoppingBag,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-100 dark:bg-purple-950/50",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.toString(),
      description: "Orders waiting for processing",
      icon: FiClock,
      color: "text-orange-600 dark:text-orange-400",
      bg: "bg-orange-100 dark:bg-orange-950/50",
    },
    {
      title: "Completed Orders",
      value: completedOrders.toString(),
      description: "Successfully delivered orders",
      icon: FiTruck,
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-100 dark:bg-teal-950/50",
    },
    {
      title: "Total Sales",
      value: `৳${totalSales.toLocaleString("en-BD")}`,
      description: "Revenue from paid orders",
      icon: FiDollarSign,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-100 dark:bg-emerald-950/50",
    },
  ];

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Store Overview
        </h1>

        <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400">
          Monitor your store products, orders and sales performance.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">

                {/* Title */}
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.title}
                  </p>

                  {/* Value */}
                  <h2 className="mt-3 text-3xl font-bold text-gray-800 dark:text-white">
                    {stat.value}
                  </h2>
                </div>

                {/* Icon */}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${stat.bg}`}
                >
                  <Icon className={`text-2xl ${stat.color}`} />
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
                {stat.description}
              </p>
            </div>
          );
        })}

      </div>

      {/* Summary */}
      <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#123D32] via-[#168f76] to-[#15A1BF] p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold">
          Store Performance Summary
        </h2>

        <p className="mt-2 text-sm text-white/80">
          You currently have {totalProducts} products and {totalOrders} orders.
          You have delivered {completedOrders} orders and earned ৳
          {totalSales.toLocaleString("en-BD")} from paid orders.
        </p>
      </div>

    </div>
  );
};

export default ManagerOverviewPage;

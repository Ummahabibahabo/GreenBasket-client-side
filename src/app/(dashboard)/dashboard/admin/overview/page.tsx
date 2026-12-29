
import { getProducts } from "@/lib/action/products";
import { getAllOrders } from "@/lib/action/totalOrders";
import { getAllUsers } from "@/lib/action/user";

import {
  FiUsers,
  FiUserCheck,
  FiShoppingBag,
  FiPackage,
  FiShoppingCart,
  FiClock,
  FiCheckCircle,
  FiDollarSign,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi";

const OverviewPage = async () => {
  const [usersData, productsData, ordersData] = await Promise.all([
    getAllUsers(),
    getProducts(),
    getAllOrders(),
  ]);

  const users = usersData || [];
  const products = productsData || [];
  const orders = ordersData || [];

  // Statistics
  const totalCustomers = users.filter(
    (user: any) => user.role === "customer"
  ).length;

  const totalManagers = users.filter(
    (user: any) => user.role === "manager"
  ).length;

  const totalStores = new Set(
    products.map((product: any) => product.storeName).filter(Boolean)
  ).size;

  const totalProducts = products.length;
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order: any) => order.orderStatus === "Pending"
  ).length;

  const processingOrders = orders.filter(
    (order: any) => order.orderStatus === "Processing"
  ).length;

  const deliveredOrders = orders.filter(
    (order: any) => order.orderStatus === "Delivered"
  ).length;

  const totalRevenue = orders
    .filter((order: any) => order.paymentResult === "Success")
    .reduce(
      (total: number, order: any) =>
        total + Number(order.totalAmount || 0),
      0
    );

  const formatNumber = (number: number) =>
    number.toLocaleString("en-BD");

  const orderPercentage = (count: number) =>
    totalOrders > 0 ? (count / totalOrders) * 100 : 0;

  // Dashboard Cards
  const statistics = [
    {
      title: "Total Customers",
      value: formatNumber(totalCustomers),
      icon: FiUsers,
      color: "blue",
      description: "Registered customers",
    },
    {
      title: "Store Managers",
      value: formatNumber(totalManagers),
      icon: FiUserCheck,
      color: "violet",
      description: "Active store managers",
    },
    {
      title: "Total Stores",
      value: formatNumber(totalStores),
      icon: FiShoppingBag,
      color: "orange",
      description: "Unique store names",
    },
    {
      title: "Total Products",
      value: formatNumber(totalProducts),
      icon: FiPackage,
      color: "cyan",
      description: "Products in marketplace",
    },
    {
      title: "Total Orders",
      value: formatNumber(totalOrders),
      icon: FiShoppingCart,
      color: "indigo",
      description: "All received orders",
    },
    {
      title: "Pending Orders",
      value: formatNumber(pendingOrders),
      icon: FiClock,
      color: "amber",
      description: "Waiting for processing",
    },
    {
      title: "Delivered Orders",
      value: formatNumber(deliveredOrders),
      icon: FiCheckCircle,
      color: "emerald",
      description: "Successfully delivered",
    },
    {
      title: "Total Revenue",
      value: `৳${formatNumber(totalRevenue)}`,
      icon: FiDollarSign,
      color: "green",
      description: "Successful payments only",
    },
  ];

  const colorStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    violet: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    cyan: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    green: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
  };

  const orderStatuses = [
    {
      title: "Pending",
      count: pendingOrders,
      percentage: orderPercentage(pendingOrders),
      color: "bg-amber-500",
      textColor: "text-amber-600 dark:text-amber-400",
      dot: "bg-amber-500",
    },
    {
      title: "Processing",
      count: processingOrders,
      percentage: orderPercentage(processingOrders),
      color: "bg-blue-500",
      textColor: "text-blue-600 dark:text-blue-400",
      dot: "bg-blue-500",
    },
    {
      title: "Delivered",
      count: deliveredOrders,
      percentage: orderPercentage(deliveredOrders),
      color: "bg-emerald-500",
      textColor: "text-emerald-600 dark:text-emerald-400",
      dot: "bg-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-1 rounded-full bg-emerald-500" />
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Administration
            </p>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
            Admin Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
            Monitor your marketplace performance and business activities.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <FiActivity className="text-emerald-500" size={19} />
          <span className="text-sm font-medium text-slate-600 dark:text-gray-300">
            Dashboard Statistics
          </span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${colorStyles[item.color]}`}
                >
                  <Icon size={25} />
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-gray-800">
                <p className="text-xs text-slate-400 dark:text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Overview */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Order Status Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                Order Status Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Track the current status of your orders.
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <FiTrendingUp size={22} />
            </div>
          </div>

          <div className="mt-7 space-y-6">
            {orderStatuses.map((status) => (
              <div key={status.title}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${status.dot}`} />
                    <span className="text-sm font-medium text-slate-600 dark:text-gray-300">
                      {status.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-bold ${status.textColor}`}>
                      {status.count}
                    </span>
                    <span className="text-xs text-slate-400">
                      {status.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${status.color}`}
                    style={{
                      width: `${status.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marketplace Summary */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-lg">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-white/10" />

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <FiActivity size={24} />
            </div>

            <h2 className="mt-6 text-xl font-bold">
              Marketplace Summary
            </h2>

            <p className="mt-2 text-sm leading-6 text-emerald-50">
              Your marketplace at a glance. Monitor customers, managers,
              stores and products from one place.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <span className="text-sm text-emerald-50">
                  Total Accounts
                </span>
                <span className="text-lg font-bold">
                  {formatNumber(users.length)}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <span className="text-sm text-emerald-50">
                  Total Products
                </span>
                <span className="text-lg font-bold">
                  {formatNumber(totalProducts)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-emerald-50">
                  Total Orders
                </span>
                <span className="text-lg font-bold">
                  {formatNumber(totalOrders)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-center text-xs text-slate-500 dark:text-gray-400">
          Admin Dashboard • Marketplace Management System
        </p>
      </div>
    </div>
  );
};

export default OverviewPage;

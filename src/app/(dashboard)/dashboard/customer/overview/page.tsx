
import { getMyOrder } from "@/lib/action/customer";
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiPackage,
} from "react-icons/fi";

const CustomerOverviewPage = async () => {
  const result = await getMyOrder();

  const orders = Array.isArray(result) ? result : [];

 
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order: any) => order.orderStatus === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order: any) => order.orderStatus === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (order: any) => order.orderStatus === "Cancelled"
  ).length;

 
  const recentOrders = [...orders]
    .sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: FiShoppingBag,
      color: "text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: FiClock,
      color: "text-yellow-500",
      bg: "bg-yellow-100 dark:bg-yellow-500/10",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      icon: FiCheckCircle,
      color: "text-green-500",
      bg: "bg-green-100 dark:bg-green-500/10",
    },
    {
      title: "Cancelled Orders",
      value: cancelledOrders,
      icon: FiXCircle,
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-500/10",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Customer Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Welcome back! Here is your order summary.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-3 text-gray-800 dark:text-white">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-4 rounded-xl ${stat.bg}`}>
                  <Icon className={`text-2xl ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3">
          <div className="p-3 rounded-xl bg-green-100 dark:bg-green-500/10">
            <FiPackage className="text-xl text-green-600" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
              Recent Orders
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your latest 5 orders
            </p>
          </div>
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-16 text-center">
            <FiShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />

            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              No Orders Found
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              You have not placed any orders yet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 dark:bg-gray-800/70 text-gray-600 dark:text-gray-300">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Order Number
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Store Name
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Order Date
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Amount
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Order Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentOrders.map((order: any) => (
                  <tr
                    key={order._id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition"
                  >
                    <td className="px-5 py-4 font-medium text-gray-800 dark:text-white whitespace-nowrap">
                      {order.orderNumber}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300 whitespace-nowrap">
                      {order.storeName}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300 whitespace-nowrap">
                      {order.orderDate
                        ? new Date(
                            `${order.orderDate}T00:00:00`
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          })
                        : "N/A"}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800 dark:text-white whitespace-nowrap">
                      ৳{Number(order.totalAmount || 0).toLocaleString()}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.orderStatus === "Delivered"
                            ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : order.orderStatus === "Cancelled"
                            ? "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                            : order.orderStatus === "Pending"
                            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                        }`}
                      >
                        {order.orderStatus || "N/A"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerOverviewPage;

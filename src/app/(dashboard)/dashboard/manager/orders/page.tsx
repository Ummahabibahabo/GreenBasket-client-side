
import { ManagersOrders } from "@/lib/action/manager";
import {
  FiPackage,
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiCreditCard,
  FiShoppingBag,
} from "react-icons/fi";
import ManageOrderStatus from "./ManagerOrderStatus";

const OrderProductPage = async () => {
  const result = await ManagersOrders();
  const orders = Array.isArray(result) ? result : [];

  const formatDate = (date: string) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400";

      case "Confirm":
        return "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400";

      case "Cancel":
        return "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400";

      case "Ready for Delivery":
        return "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400";

      case "Out for Delivery":
        return "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400";

      case "Delivered":
        return "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400";

      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 transition-colors duration-300 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Manage Orders
            </h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              View and manage all incoming customer orders.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3 shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900">
            <div className="rounded-lg bg-green-100 p-3 text-green-600 dark:bg-green-500/15 dark:text-green-400">
              <FiPackage size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Orders
              </p>

              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {orders.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Orders */}
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white py-20 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <FiPackage className="mx-auto mb-4 text-5xl text-gray-300 dark:text-gray-600" />

            <h2 className="text-xl font-semibold text-gray-700 dark:text-white">
              No Orders Found
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              You don't have any incoming orders yet.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div
                key={order._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900"
              >

                {/* Order Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-gray-200 bg-gray-50 p-5 transition-colors duration-300 md:flex-row md:items-center dark:border-gray-800 dark:bg-gray-800/60">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Order Number
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-gray-800 dark:text-white">
                      {order.orderNumber}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      <FiCalendar className="mr-1 inline" />
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${
                        order.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400"
                      }`}
                    >
                      Payment: {order.paymentStatus || "Unpaid"}
                    </span>

                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus || "Pending"}
                    </span>
                  </div>
                </div>

                {/* Order Details */}
                <div className="grid gap-6 p-5 lg:grid-cols-3">

                  {/* Customer Information */}
                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white">
                      <FiUser className="text-green-600 dark:text-green-400" />
                      Customer Information
                    </h3>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Customer Name
                      </p>

                      <p className="font-semibold text-gray-700 dark:text-gray-200">
                        {order.customerName || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Email
                      </p>

                      <p className="break-all text-sm text-gray-700 dark:text-gray-300">
                        <FiMail className="mr-2 inline text-green-600 dark:text-green-400" />
                        {order.customerEmail || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Phone
                      </p>

                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <FiPhone className="mr-2 inline text-green-600 dark:text-green-400" />
                        {order.contactNumber || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Delivery Address
                      </p>

                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <FiMapPin className="mr-2 inline text-green-600 dark:text-green-400" />
                        {order.deliveryAddress || "N/A"}
                      </p>
                    </div>
                  </div>

                  {/* Store Information */}
                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white">
                      <FiShoppingBag className="text-green-600 dark:text-green-400" />
                      Store Information
                    </h3>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Store Name
                      </p>

                      <p className="font-semibold text-gray-700 dark:text-gray-200">
                        {order.storeName || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Order Date
                      </p>

                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {formatDate(order.orderDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Transaction ID
                      </p>

                      <p className="break-all text-sm text-gray-700 dark:text-gray-300">
                        <FiCreditCard className="mr-2 inline text-green-600 dark:text-green-400" />
                        {order.transactionId || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Total Amount
                      </p>

                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        ৳{Number(order.totalAmount || 0).toLocaleString("en-BD")}
                      </p>
                    </div>
                  </div>

                  {/* Products & Status */}
                  <div>
                    <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-800 dark:text-white">
                      <FiPackage className="text-green-600 dark:text-green-400" />
                      Ordered Products
                    </h3>

                    <div className="space-y-3">
                      {order.items?.map(
                        (item: any, index: number) => (
                          <div
                            key={`${item.productId}-${index}`}
                            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800"
                          >
                            <img
                              src={item.image}
                              alt={item.productName}
                              className="h-14 w-14 rounded-lg object-cover"
                            />

                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-gray-700 dark:text-gray-200">
                                {item.productName}
                              </p>

                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                ৳{item.price} × {item.quantity}
                              </p>
                            </div>

                            <p className="font-bold text-gray-700 dark:text-white">
                              ৳{item.totalPrice}
                            </p>
                          </div>
                        )
                      )}
                    </div>

                    {/* Status Update */}
                    <ManageOrderStatus order={order} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderProductPage;

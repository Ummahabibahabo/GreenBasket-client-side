
import { getMyOrder } from "@/lib/action/customer";
import {
  FiPackage,
  FiCalendar,
  FiCreditCard,
  FiMapPin,
  FiShoppingBag,
  FiClock,
  FiUser,
  FiMail,
  FiPhone,
  FiTruck,
  FiCheckCircle,
} from "react-icons/fi";
import CancelOrderPage from "./CancelOrder";
import { Order } from "@/app/components/type";

const formatDate = (date: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

const getOrderStatus = (status: string) => {
  switch (status?.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400";
    case "processing":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400";
    case "shipped":
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400";
    case "pending":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400";
    case "cancelled":
      return "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400";
    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
  }
};

const getPaymentStatus = (status: string) => {
  return status?.toLowerCase() === "paid"
    ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400";
};

const MyOrdersPage = async () => {
  const result = await getMyOrder();

  console.log("my orders", result);

  const orders:Order[] = Array.isArray(result) ? result : result?.orders || [];

  const totalOrders = orders.length;

  const totalSpent = orders.reduce(
    (sum, order) =>
      sum + (Number(order.totalAmount) || 0),
    0
  );

  const pendingOrders = orders.filter(
    (order: any) => order.orderStatus === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order: any) => order.orderStatus === "Delivered"
  ).length;

  const cardStyle =
    "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm";

  const mutedText = "text-gray-500 dark:text-gray-400";

  const headingText = "text-gray-800 dark:text-gray-100";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-8 md:px-8 transition-colors duration-300">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-green-600 dark:text-green-400 font-semibold text-sm mb-2">
            MY ACCOUNT / ORDERS
          </p>

          <h1 className={`text-3xl md:text-4xl font-bold ${headingText}`}>
            My Orders
          </h1>

          <p className={`${mutedText} mt-2`}>
            Track and manage all your purchases from GreenBasket.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {/* Total Orders */}
          <div className={`${cardStyle} p-5`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${mutedText}`}>Total Orders</p>
                <h2 className={`text-3xl font-bold mt-2 ${headingText}`}>
                  {totalOrders}
                </h2>
              </div>

              <div className="bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 p-3 rounded-xl">
                <FiShoppingBag size={25} />
              </div>
            </div>
          </div>

          {/* Pending Orders */}
          <div className={`${cardStyle} p-5`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${mutedText}`}>Pending Orders</p>
                <h2 className={`text-3xl font-bold mt-2 ${headingText}`}>
                  {pendingOrders}
                </h2>
              </div>

              <div className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400 p-3 rounded-xl">
                <FiClock size={25} />
              </div>
            </div>
          </div>

          {/* Delivered */}
          <div className={`${cardStyle} p-5`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${mutedText}`}>Delivered</p>
                <h2 className={`text-3xl font-bold mt-2 ${headingText}`}>
                  {deliveredOrders}
                </h2>
              </div>

              <div className="bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 p-3 rounded-xl">
                <FiCheckCircle size={25} />
              </div>
            </div>
          </div>

          {/* Total Spent */}
          <div className={`${cardStyle} p-5`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${mutedText}`}>Total Spent</p>
                <h2 className={`text-3xl font-bold mt-2 ${headingText}`}>
                  ৳{totalSpent.toLocaleString("en-BD")}
                </h2>
              </div>

              <div className="bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 p-3 rounded-xl">
                <FiCreditCard size={25} />
              </div>
            </div>
          </div>

        </div>

        {/* Orders List */}
        <div className="space-y-6">

          {orders.length > 0 ? (
            orders.map((order: any) => (
              <div
                key={order._id}
                className={`${cardStyle} overflow-hidden transition-colors duration-300`}
              >

                {/* Order Header */}
                <div className="p-5 md:p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mb-1">
                        ORDER NUMBER
                      </p>

                      <h2 className={`font-bold text-lg break-all ${headingText}`}>
                        {order.orderNumber}
                      </h2>

                      <div className={`flex flex-wrap items-center gap-3 mt-2 text-sm ${mutedText}`}>

                        <span className="flex items-center gap-1">
                          <FiCalendar />
                          Order Date: {formatDate(order.orderDate)}
                        </span>

                        <span className="flex items-center gap-1">
                          <FiShoppingBag />
                          {order.items?.length || 0} Products
                        </span>

                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">

                      <span className={`px-4 py-2 rounded-full text-xs font-semibold ${getPaymentStatus(order.paymentStatus)}`}>
                        Payment: {order.paymentStatus}
                      </span>

                      <span className={`px-4 py-2 rounded-full text-xs font-semibold ${getOrderStatus(order.orderStatus)}`}>
                        Order: {order.orderStatus}
                      </span>

                    </div>

                  </div>
                </div>

                {/* Order Body */}
                <div className="p-5 md:p-6">

                  {/* Store Information */}
                  <div className="flex items-center gap-3 mb-5">

                    <div className="p-3 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-xl">
                      <FiPackage size={22} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        STORE NAME
                      </p>

                      <h3 className={`font-bold ${headingText}`}>
                        {order.storeName}
                      </h3>
                    </div>

                  </div>

                  {/* Products */}
                  <div className="space-y-4">

                    {order.items?.map((item: any, index: number) => (
                      <div
                        key={item.productId || index}
                        className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-green-300 dark:hover:border-green-800 transition"
                      >

                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-24 h-24 object-cover rounded-xl bg-gray-100 dark:bg-gray-800"
                        />

                        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                          <div>
                            <h4 className={`font-semibold ${headingText}`}>
                              {item.productName}
                            </h4>

                            <p className={`text-sm mt-1 ${mutedText}`}>
                              Price: ৳{item.price}
                            </p>

                            <p className={`text-sm mt-1 ${mutedText}`}>
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                              Subtotal
                            </p>

                            <p className="text-lg font-bold text-green-600 dark:text-green-400">
                              ৳{Number(item.totalPrice).toLocaleString("en-BD")}
                            </p>
                          </div>

                        </div>
                      </div>
                    ))}

                  </div>

                  {/* Customer and Delivery Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 pt-6 border-t border-gray-100 dark:border-gray-800">

                    {/* Customer Information */}
                    <div>
                      <h3 className={`font-bold mb-4 flex items-center gap-2 ${headingText}`}>
                        <FiUser className="text-green-600 dark:text-green-400" />
                        Customer Information
                      </h3>

                      <div className={`space-y-3 text-sm ${mutedText}`}>

                        <p className="flex items-center gap-2">
                          <FiUser className="shrink-0" />
                          {order.customerName}
                        </p>

                        <p className="flex items-center gap-2 break-all">
                          <FiMail className="shrink-0" />
                          {order.customerEmail}
                        </p>

                        <p className="flex items-center gap-2">
                          <FiPhone className="shrink-0" />
                          {order.contactNumber}
                        </p>

                      </div>
                    </div>

                    {/* Delivery Information */}
                    <div>
                      <h3 className={`font-bold mb-4 flex items-center gap-2 ${headingText}`}>
                        <FiMapPin className="text-green-600 dark:text-green-400" />
                        Delivery Information
                      </h3>

                      <div className={`space-y-3 text-sm ${mutedText}`}>

                        <p className="flex items-start gap-2">
                          <FiMapPin className="mt-1 shrink-0" />
                          <span>{order.deliveryAddress}</span>
                        </p>

                        <p className="flex items-center gap-2">
                          <FiTruck className="shrink-0" />
                          Delivery Date:
                          <span className={`font-semibold ${headingText}`}>
                            {formatDate(order.deliveryDate)}
                          </span>
                        </p>

                      </div>
                    </div>

                  </div>

                  {/* Payment Information */}
                  <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800/70 rounded-xl">

                    <h3 className={`font-semibold mb-3 flex items-center gap-2 ${headingText}`}>
                      <FiCreditCard className="text-green-600 dark:text-green-400" />
                      Payment Information
                    </h3>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm ${mutedText}`}>

                      <p className="break-all">
                        Transaction ID:{" "}
                        <span className={`font-medium ${headingText}`}>
                          {order.transactionId}
                        </span>
                      </p>

                      <p>
                        Payment Result:{" "}
                        <span className="text-green-600 dark:text-green-400 font-semibold">
                          {order.paymentResult}
                        </span>
                      </p>

                      <p>
                        Payment Date:{" "}
                        <span className={`font-medium ${headingText}`}>
                          {formatDate(order.paymentTime)}
                        </span>
                      </p>

                    </div>
                  </div>

                  {/* Order Footer */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pt-5 border-t border-gray-100 dark:border-gray-800">

                    <div>
                      <p className={`text-sm ${mutedText}`}>
                        Total Order Amount
                      </p>

                      <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                        ৳{Number(order.totalAmount).toLocaleString("en-BD")}
                      </h2>
                    </div>

                    <CancelOrderPage order={ order}></CancelOrderPage>


                    </div>
                  </div>

                </div>
             
            ))
          ) : (

            /* Empty Orders */
            <div className={`${cardStyle} p-12 text-center`}>

              <FiPackage className="mx-auto text-gray-300 dark:text-gray-600" size={65} />

              <h2 className={`text-xl font-bold mt-4 ${headingText}`}>
                No Orders Found!
              </h2>

              <p className={`${mutedText} mt-2`}>
                You haven't placed any orders yet.
              </p>

            </div>

          )}

        </div>

        {/* Support Section */}
        <div className="mt-7 bg-green-50 dark:bg-green-950/40 border border-green-100 dark:border-green-900 rounded-2xl p-5 flex items-start gap-3">

          <FiTruck className="text-green-600 dark:text-green-400 text-2xl shrink-0 mt-1" />

          <div>
            <h3 className="font-semibold text-green-800 dark:text-green-300">
              Need help with your order?
            </h3>

            <p className="text-sm text-green-700 dark:text-green-400 mt-1">
              Contact our support team if you have any questions about your
              orders or delivery.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default MyOrdersPage;

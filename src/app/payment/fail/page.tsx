import Link from "next/link";
import {
  FiXCircle,
  FiRefreshCw,
  FiShoppingBag,
  FiArrowLeft,
  FiShield,
  FiCreditCard,
  FiAlertTriangle,
  FiHeadphones,
} from "react-icons/fi";

const PaymentFailPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-red-50 via-[#FAF9F2] to-orange-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-red-100 dark:border-gray-800 p-6 sm:p-10 text-center">

        {/* Failed Icon */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
          <FiXCircle className="text-red-500 text-6xl" />
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 text-sm font-semibold mb-5">
          <FiAlertTriangle />
          Payment Failed
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
          Payment Unsuccessful!
        </h1>

        <p className="text-gray-600 dark:text-gray-400 leading-7 max-w-lg mx-auto mb-8">
          Unfortunately, we couldn't process your payment.
          This may happen due to a network issue or a problem with your
          payment method. Please try again to complete your order.
        </p>

        {/* Payment Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-500/5 border border-red-100 dark:border-red-500/20 text-left">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
              <FiCreditCard className="text-red-600 dark:text-red-400 text-xl" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">
                Payment Status
              </h3>
              <p className="text-sm text-red-600 dark:text-red-400">
                Failed
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-left">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <FiShoppingBag className="text-gray-600 dark:text-gray-300 text-xl" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">
                Order Status
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Payment Incomplete
              </p>
            </div>
          </div>

        </div>

        {/* Helpful Information */}
        <div className="text-left p-5 rounded-2xl bg-[#F5F9F5] dark:bg-gray-800/70 border border-green-100 dark:border-gray-700 mb-8">

          <h3 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white mb-4">
            <FiShield className="text-[#2F855A]" />
            How to Resolve This?
          </h3>

          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">

            <li className="flex items-start gap-2">
              <FiRefreshCw className="text-[#2F855A] mt-0.5 shrink-0" />
              Check your internet connection and try again.
            </li>

            <li className="flex items-start gap-2">
              <FiCreditCard className="text-[#2F855A] mt-0.5 shrink-0" />
              Make sure your payment information is correct.
            </li>

            <li className="flex items-start gap-2">
              <FiHeadphones className="text-[#2F855A] mt-0.5 shrink-0" />
              Contact customer support if the problem continues.
            </li>

          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            href="/dashboard/customer/checkout"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-md shadow-red-500/20"
          >
            <FiRefreshCw />
            Try Again
          </Link>

          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#2F855A] text-[#2F855A] dark:text-green-400 dark:border-green-400 hover:bg-[#2F855A] hover:text-white dark:hover:bg-green-500 dark:hover:text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>

        </div>

        {/* Footer */}
        <div className="mt-9 pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Need help? We're here for you.
          </p>

          <p className="text-sm font-bold text-[#2F855A] mt-2">
            GreenBasket
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Freshness Delivered to Your Doorstep!
          </p>
        </div>

      </div>
    </div>
  );
};

export default PaymentFailPage;
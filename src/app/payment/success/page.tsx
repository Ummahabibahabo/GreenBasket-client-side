
import Link from "next/link";
import {
  FiCheckCircle,
  FiPackage,
  FiTruck,
  FiShoppingBag,
  FiArrowRight,
  FiHome,
  FiCreditCard,
  FiShield,
  FiClock,
} from "react-icons/fi";

const PaymentSuccessPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8F5] px-4 py-12 dark:bg-[#101B13]">

      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E8EDE7] bg-white shadow-xl dark:border-[#344A39] dark:bg-[#17251B]">

        {/* Success Header */}
        <div className="bg-gradient-to-br from-[#E5F1E7] via-[#F4F9F3] to-[#FAF9F2] px-6 py-10 text-center dark:from-[#172E20] dark:via-[#1B3022] dark:to-[#242D20] sm:px-10">

          {/* Success Icon */}
          <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#237A45]/10">
            <FiCheckCircle className="text-6xl text-[#237A45] dark:text-[#7CD49B]" />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-[#237A45] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            <FiCheckCircle size={13} />
            Payment Confirmed
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-[#263D2F] dark:text-white sm:text-4xl">
            Payment Successful!
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#555F57] dark:text-gray-300 sm:text-base">
            Thank you for shopping with GreenBasket! Your payment has been
            completed successfully and your order is confirmed.
          </p>

        </div>

        {/* Order Status */}
        <div className="px-6 py-8 sm:px-10">

          <div className="mb-7 text-center">
            <h2 className="text-lg font-bold text-[#263D2F] dark:text-white">
              Your Order Status
            </h2>

            <p className="mt-1 text-sm text-[#829084] dark:text-gray-400">
              Your order is now being prepared.
            </p>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-2xl border border-[#D8EBDD] bg-[#F5FAF5] p-4 dark:border-[#344A39] dark:bg-[#203025]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#237A45]/10">
                <FiCreditCard className="text-xl text-[#237A45] dark:text-[#7CD49B]" />
              </div>

              <p className="text-xs text-[#829084] dark:text-gray-400">
                Payment Status
              </p>

              <p className="mt-1 font-bold text-[#237A45] dark:text-[#7CD49B]">
                Completed
              </p>
            </div>

            <div className="rounded-2xl border border-[#D8EBDD] bg-[#F5FAF5] p-4 dark:border-[#344A39] dark:bg-[#203025]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#237A45]/10">
                <FiPackage className="text-xl text-[#237A45] dark:text-[#7CD49B]" />
              </div>

              <p className="text-xs text-[#829084] dark:text-gray-400">
                Order Status
              </p>

              <p className="mt-1 font-bold text-[#237A45] dark:text-[#7CD49B]">
                Confirmed
              </p>
            </div>

          </div>

          {/* What's Next */}
          <div className="mt-8 rounded-2xl border border-[#E8EDE7] p-5 dark:border-[#344A39] sm:p-6">

            <h3 className="mb-5 text-base font-bold text-[#263D2F] dark:text-white">
              What Happens Next?
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] dark:bg-[#2B4231]">
                  <FiCheckCircle className="text-lg text-[#237A45] dark:text-[#7CD49B]" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#263D2F] dark:text-white">
                    Payment Verified
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-[#829084] dark:text-gray-400">
                    Your payment has been successfully processed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] dark:bg-[#2B4231]">
                  <FiPackage className="text-lg text-[#237A45] dark:text-[#7CD49B]" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#263D2F] dark:text-white">
                    Order Preparation
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-[#829084] dark:text-gray-400">
                    Our store partners will prepare your fresh grocery items.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] dark:bg-[#2B4231]">
                  <FiTruck className="text-lg text-[#237A45] dark:text-[#7CD49B]" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#263D2F] dark:text-white">
                    Delivery to Your Door
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-[#829084] dark:text-gray-400">
                    Your order will be delivered to your provided address.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Important Information */}
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#FFF4E3] p-4 dark:bg-[#3A2D18]">
            <FiShield className="mt-0.5 shrink-0 text-lg text-[#B87213] dark:text-[#F4B860]" />

            <p className="text-xs leading-relaxed text-[#8A5A19] dark:text-[#F4B860]">
              Keep your payment confirmation for future reference. You can
              check your order information from your account.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

            <Link
              href="/shop"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#237A45] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#174D2D] active:scale-[0.98]"
            >
              <FiShoppingBag size={17} />
              Continue Shopping
              <FiArrowRight size={16} />
            </Link>

            <Link
              href="/"
              className="flex items-center justify-center gap-2 rounded-xl border border-[#237A45] px-5 py-3.5 text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] dark:border-[#7CD49B] dark:text-[#7CD49B] dark:hover:bg-[#2B4231]"
            >
              <FiHome size={17} />
              Back to Home
            </Link>

          </div>

          {/* Footer */}
          <div className="mt-8 border-t border-[#E8EDE7] pt-6 text-center dark:border-[#344A39]">
            <div className="flex items-center justify-center gap-2 text-[#237A45] dark:text-[#7CD49B]">
              <FiShoppingBag size={18} />

              <span className="text-base font-extrabold">
                GreenBasket
              </span>
            </div>

            <p className="mt-2 text-xs text-[#829084] dark:text-gray-400">
              Thank you for choosing fresh. Thank you for choosing GreenBasket!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;

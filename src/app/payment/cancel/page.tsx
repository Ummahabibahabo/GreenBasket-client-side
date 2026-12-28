
import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";

const PaymentCancelPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center p-8 rounded-2xl shadow-lg border">
        <FiAlertCircle className="text-yellow-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-yellow-600 mb-3">
          Payment Cancelled!
        </h1>

        <p className="text-gray-500 mb-6">
          You cancelled the payment process.
          Your order payment is still pending.
        </p>

        <Link
          href="/dashboard/customer/checkout"
          className="inline-block bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
        >
          Back to Checkout
        </Link>
      </div>
    </div>
  );
};

export default PaymentCancelPage;

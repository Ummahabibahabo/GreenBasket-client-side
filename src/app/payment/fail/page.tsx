
import Link from "next/link";
import { FiXCircle } from "react-icons/fi";

const PaymentFailPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center p-8 rounded-2xl shadow-lg border">
        <FiXCircle className="text-red-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-red-600 mb-3">
          Payment Failed!
        </h1>

        <p className="text-gray-500 mb-6">
          Unfortunately, your payment could not be completed.
          Please try again.
        </p>

        <Link
          href="/dashboard/customer/checkout"
          className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
};

export default PaymentFailPage;

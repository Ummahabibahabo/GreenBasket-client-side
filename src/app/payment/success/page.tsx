
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

const PaymentSuccessPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center p-8 rounded-2xl shadow-lg border">
        <FiCheckCircle className="text-green-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mb-6">
          Your payment has been completed successfully.
          Your order is now confirmed.
        </p>

        <Link
          href="/"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;

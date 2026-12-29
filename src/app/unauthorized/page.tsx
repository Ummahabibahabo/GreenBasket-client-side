import { ArrowLeft, LockKeyhole, ShieldX } from "lucide-react";
import Link from "next/link";

const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4 py-12">
      <div className="w-full max-w-lg text-center">

        {/* Icon */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-red-50 shadow-inner">
          <div className="absolute inset-3 rounded-full border border-red-100"></div>
          <ShieldX className="h-14 w-14 text-red-500" strokeWidth={1.5} />
          <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-green-600 text-white">
            <LockKeyhole size={17} />
          </div>
        </div>

        {/* Error Code */}
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
          Error 403
        </p>

        {/* Heading */}
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Access <span className="text-green-600">Denied!</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mb-8 max-w-md text-base leading-7 text-gray-500 sm:text-lg">
          Oops! You don't have permission to access this page.
          Please contact the administrator if you think this is a mistake.
        </p>

        {/* Info Box */}
        <div className="mb-8 rounded-xl border border-red-100 bg-red-50/70 p-4">
          <p className="text-sm font-medium text-red-700">
            <LockKeyhole className="mr-2 inline-block h-4 w-4" />
            This page is restricted to authorized users only.
          </p>
        </div>

        {/* Button */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-green-200 transition-all duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-xl"
        >
          <ArrowLeft size={19} />
          Back to Home
        </Link>

        {/* Footer */}
        <p className="mt-10 text-sm text-gray-400">
          Need help? Please contact our support team.
        </p>

      </div>
    </div>
  );
};

export default UnauthorizedPage;

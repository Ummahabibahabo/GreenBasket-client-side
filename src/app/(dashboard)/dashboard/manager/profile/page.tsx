
"use client";

import { authClient } from "@/lib/auth-client";
import {
  FiUser,
  FiMail,
  FiShield,
  FiCalendar,
  FiEdit2,
  FiCheckCircle,
  FiClock,
  FiUserCheck,
} from "react-icons/fi";

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">
          Profile information not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 transition-colors duration-300 dark:from-[#101c1b] dark:via-[#142523] dark:to-[#102b32] sm:p-6 lg:p-8">

      <div className="mx-auto max-w-6xl space-y-7">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-emerald-600 dark:text-emerald-400">
              Manager Dashboard
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-300">
              Manage your personal information and account details.
            </p>
          </div>

          {/* Update Button */}
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123D32] to-[#168f76] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <FiEdit2 size={17} />
            Update Profile
          </button>

        </div>

        {/* Profile Banner */}
        <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl shadow-emerald-900/5 transition-colors duration-300 dark:border-white/10 dark:bg-[#1b302e] dark:shadow-black/20">

          {/* Cover */}
          <div className="relative h-36 overflow-hidden bg-gradient-to-r from-[#123D32] via-[#167c65] to-[#15A1BF] sm:h-44">

            {/* Decorative Circles */}
            <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />

            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

            <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-black/10 to-transparent" />

            {/* Personal Account Badge */}
            <div className="absolute right-5 top-5 z-10 sm:right-8 sm:top-7">
              <div className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/20 px-4 py-2.5 shadow-lg backdrop-blur-md">
                <FiUserCheck className="text-white" size={17} />

                <span className="text-xs font-bold tracking-wider text-white sm:text-sm">
                  PERSONAL ACCOUNT
                </span>
              </div>
            </div>

          </div>

          {/* Profile Details */}
          <div className="px-5 pb-8 sm:px-9">

            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">

              {/* Profile Image */}
              <div className="relative shrink-0">
                <img
                  src={user.image || "/default-avatar.png"}
                  alt={user.name || "Manager"}
                  className="h-28 w-28 rounded-3xl border-[5px] border-white bg-gray-100 object-cover shadow-xl dark:border-[#1b302e] sm:h-36 sm:w-36"
                />

                <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-white dark:border-[#1b302e]">
                  <FiCheckCircle size={16} />
                </span>
              </div>

              {/* Name and Email */}
              <div className="min-w-0 pb-1">

                <h2 className="break-words text-2xl font-extrabold text-gray-950 dark:text-white sm:text-3xl">
                  {user.name}
                </h2>

                <p className="mt-2 break-all text-sm font-medium text-gray-600 dark:text-gray-300">
                  {user.email}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold capitalize text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300">
                    <FiShield size={14} />
                    {user.role || "Manager"}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-4 py-2 text-xs font-bold text-sky-800 dark:bg-sky-400/20 dark:text-sky-300">
                    <FiUserCheck size={14} />
                    Account Holder
                  </span>

                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Personal Information */}
          <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-lg shadow-emerald-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#1b302e] dark:shadow-black/20 sm:p-8">

            <div className="mb-8 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                <FiUser size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-950 dark:text-white">
                  Personal Information
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-300">
                  Your personal account details
                </p>
              </div>

            </div>

            <div className="space-y-4">

              {/* Full Name */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/10 dark:bg-[#243b38] dark:hover:border-emerald-500/50 dark:hover:bg-[#29443f]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-[#172b29] dark:text-emerald-300">
                  <FiUser size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Full Name
                  </p>

                  <p className="break-words text-base font-bold text-gray-950 dark:text-white">
                    {user.name || "Not provided"}
                  </p>
                </div>

              </div>

              {/* Email */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/10 dark:bg-[#243b38] dark:hover:border-emerald-500/50 dark:hover:bg-[#29443f]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-[#172b29] dark:text-emerald-300">
                  <FiMail size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Email Address
                  </p>

                  <p className="break-all text-base font-bold text-gray-950 dark:text-white">
                    {user.email}
                  </p>
                </div>

              </div>

              {/* Role */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/10 dark:bg-[#243b38] dark:hover:border-emerald-500/50 dark:hover:bg-[#29443f]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-[#172b29] dark:text-emerald-300">
                  <FiShield size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Account Role
                  </p>

                  <p className="text-base font-bold capitalize text-gray-950 dark:text-white">
                    {user.role || "Manager"}
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* Account Information */}
          <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-lg shadow-blue-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#1b302e] dark:shadow-black/20 sm:p-8">

            <div className="mb-8 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                <FiShield size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-950 dark:text-white">
                  Account Information
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-300">
                  Your account status and activity
                </p>
              </div>

            </div>

            <div className="space-y-4">

              {/* Verification */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-[#243b38]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm dark:bg-[#172b29] dark:text-emerald-300">
                  <FiCheckCircle size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Email Verification
                  </p>

                  <span className={`inline-flex rounded-full px-3 py-1.5 text-sm font-bold ${
                    user.emailVerified
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300"
                  }`}>
                    {user.emailVerified ? "Verified" : "Not Verified"}
                  </span>
                </div>

              </div>

              {/* Created At */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-[#243b38]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm dark:bg-[#172b29] dark:text-sky-300">
                  <FiCalendar size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Account Created
                  </p>

                  <p className="text-base font-bold text-gray-950 dark:text-white">
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Not available"}
                  </p>
                </div>

              </div>

              {/* Updated At */}
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-[#243b38]">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm dark:bg-[#172b29] dark:text-blue-300">
                  <FiClock size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                    Last Updated
                  </p>

                  <p className="text-base font-bold text-gray-950 dark:text-white">
                    {user.updatedAt
                      ? new Date(user.updatedAt).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Not available"}
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#123D32] via-[#17634f] to-[#168fa7] p-7 shadow-xl sm:p-9">

          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-emerald-200">
                Account Overview
              </p>

              <h3 className="text-2xl font-extrabold text-white">
                Welcome, {user.name}!
              </h3>

              <p className="mt-2 text-sm font-medium text-emerald-100">
                Your manager account information at a glance.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md sm:self-auto">

              <FiCheckCircle className="text-[#C5F2A5]" size={22} />

              <div>
                <p className="text-sm font-bold text-white">
                  Account Active
                </p>

                <p className="text-xs text-emerald-100">
                  Manager Account
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;

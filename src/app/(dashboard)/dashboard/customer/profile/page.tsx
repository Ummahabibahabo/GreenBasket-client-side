
"use client";

import { authClient } from "@/lib/auth-client";
import {
  FiUser,
  FiMail,
  FiShield,
  FiCheckCircle,
  FiUserCheck,
} from "react-icons/fi";
import UpdateProfilePage from "../../manager/profile/updateProfile";



const ProfilePage =  () => {
  
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="rounded-2xl border border-gray-200 bg-white px-6 py-4 font-semibold text-gray-600 shadow-sm dark:border-white/10 dark:bg-[#1b302e] dark:text-gray-300">
          Profile information not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f9f7] p-4 transition-colors duration-300 dark:bg-[#101c1b] sm:p-6 lg:p-8">

      <div className="mx-auto max-w-6xl space-y-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-700 dark:text-emerald-400">
                Manager Dashboard
              </p>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
              Manage your personal information and account details.
            </p>
          </div>

          <div className="self-start sm:self-center">
            <UpdateProfilePage user={user} />
          </div>

        </div>

        {/* Profile Banner */}
        <div className="overflow-hidden rounded-[28px] border border-gray-200/80 bg-white shadow-[0_10px_40px_-15px_rgba(18,61,50,0.15)] dark:border-white/10 dark:bg-[#1b302e]">

          {/* Cover */}
          <div className="relative h-40 overflow-hidden bg-gradient-to-r from-[#123D32] via-[#167c65] to-[#15A1BF] sm:h-48">

            {/* Decorative Circles */}
            <div className="absolute -right-16 -top-36 h-96 w-96 rounded-full border-[45px] border-white/[0.08]" />

            <div className="absolute -bottom-32 left-[35%] h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-white/5" />

            {/* Personal Account Badge */}
            <div className="absolute right-5 top-5 z-10 sm:right-8 sm:top-7">
              <div className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 shadow-lg backdrop-blur-lg">
                <FiUserCheck className="text-white" size={17} />

                <span className="text-[11px] font-extrabold tracking-[1.5px] text-white sm:text-xs">
                  PERSONAL ACCOUNT
                </span>
              </div>
            </div>

            {/* Brand Name */}
            <div className="absolute bottom-5 left-6 sm:left-9">
              <p className="text-xs font-bold tracking-[3px] text-white/70">
                GREENBASKET
              </p>
            </div>

          </div>

          {/* Profile Details */}
          <div className="px-5 pb-8 sm:px-9">

            <div className="-mt-16 flex flex-col gap-5 sm:-mt-[76px] sm:flex-row sm:items-end sm:gap-7">

              {/* Profile Image */}
              <div className="relative w-fit shrink-0">

                <div className="rounded-[28px] bg-white p-1.5 shadow-xl dark:bg-[#1b302e]">
                  <img
                    src={user.image || "/default-avatar.png"}
                    alt={user.name || "Manager"}
                    className="h-28 w-28 rounded-[23px] border border-gray-100 bg-gray-100 object-cover sm:h-36 sm:w-36 dark:border-white/10"
                  />
                </div>

                <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-[4px] border-white bg-emerald-500 text-white shadow-md dark:border-[#1b302e]">
                  <FiCheckCircle size={16} />
                </span>

              </div>

              {/* Name and Email */}
              <div className="min-w-0 flex-1 pb-1">

                <h2 className="break-words text-2xl font-black tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                  {user.name || "Manager"}
                </h2>

                <p className="mt-2 break-all text-sm font-medium text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>

                {/* Role Badges */}
                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-extrabold capitalize text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <FiShield size={14} />
                    {user.role || "Manager"}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
                    <FiUserCheck size={14} />
                    Account Holder
                  </span>

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Personal Information */}
        <div className="rounded-[28px] border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_-15px_rgba(18,61,50,0.12)] dark:border-white/10 dark:bg-[#1b302e] sm:p-8">

          {/* Section Heading */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                <FiUser size={23} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
                  Personal Information
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Your personal account details
                </p>
              </div>

            </div>

            <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:bg-white/10 dark:text-gray-300">
              Profile Details
            </span>

          </div>

          {/* Information Items */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* Full Name */}
            <div className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-[#f8faf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-emerald-50/60 dark:border-white/[0.06] dark:bg-[#243b38] dark:hover:border-emerald-500/30 dark:hover:bg-[#29443f]">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm transition-colors group-hover:bg-emerald-100 dark:bg-[#172b29] dark:text-emerald-300 dark:group-hover:bg-emerald-400/15">
                <FiUser size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 dark:text-gray-400">
                  Full Name
                </p>

                <p className="break-words text-base font-bold text-gray-900 dark:text-white">
                  {user.name || "Not provided"}
                </p>
              </div>

            </div>

            {/* Email */}
            <div className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-[#f8faf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:bg-sky-50/60 dark:border-white/[0.06] dark:bg-[#243b38] dark:hover:border-sky-500/30 dark:hover:bg-[#29443f]">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm transition-colors group-hover:bg-sky-100 dark:bg-[#172b29] dark:text-sky-300 dark:group-hover:bg-sky-400/15">
                <FiMail size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 dark:text-gray-400">
                  Email Address
                </p>

                <p className="break-all text-base font-bold text-gray-900 dark:text-white">
                  {user.email}
                </p>
              </div>

            </div>

            {/* Role */}
            <div className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-[#f8faf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-violet-50/60 dark:border-white/[0.06] dark:bg-[#243b38] dark:hover:border-violet-500/30 dark:hover:bg-[#29443f]">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm transition-colors group-hover:bg-violet-100 dark:bg-[#172b29] dark:text-violet-300 dark:group-hover:bg-violet-400/15">
                <FiShield size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 dark:text-gray-400">
                  Account Role
                </p>

                <p className="text-base font-bold capitalize text-gray-900 dark:text-white">
                  {user.role || "Manager"}
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Account Overview */}
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#123D32] via-[#17634f] to-[#168fa7] p-6 shadow-xl shadow-emerald-900/10 sm:p-9">

          <div className="absolute -right-16 -top-28 h-72 w-72 rounded-full border-[40px] border-white/[0.08]" />

          <div className="absolute -bottom-28 left-[30%] h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            <div>
              <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[3px] text-emerald-200">
                Account Overview
              </p>

              <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                Welcome, {user.name}!
              </h3>

              <p className="mt-2 max-w-md text-sm font-medium leading-6 text-emerald-100">
                Manage your personal profile and stay connected with GreenBasket.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white/20 bg-white/10 px-5 py-4 shadow-lg backdrop-blur-md sm:self-auto">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#C5F2A5]">
                <FiCheckCircle size={23} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-white">
                  Manager Account
                </p>

                <p className="mt-1 text-xs font-medium text-emerald-100">
                  Personal Dashboard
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

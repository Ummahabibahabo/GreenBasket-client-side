
"use client";

import { authClient } from "@/lib/auth-client";

import {
  FaShoppingBasket,
  FaStore,
  FaShieldAlt,
  FaUser,
  FaBox,
  FaClipboardList,
  FaArrowRight,
 
} from "react-icons/fa";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const roleInfo = {
  admin: {
    title: "Administrator",
    description:
      "Manage users, monitor platform activities and keep GreenBasket running smoothly.",
    icon: FaShieldAlt,
    color: "bg-purple-50 text-purple-700",
    features: ["Manage Managers", "Manage Stores", "Manage Products"],
  },

  manager: {
    title: "Store Manager",
    description:
      "Manage your store, add products, handle customer orders and grow your business with GreenBasket.",
    icon: FaStore,
    color: "bg-orange-50 text-orange-700",
    features: ["My Store", "Manage Orders", "Add Products"],
  },

  user: {
    title: "Customer",
    description:
      "Discover fresh groceries, explore products and manage all your shopping activities in one place.",
    icon: FaUser,
    color: "bg-blue-50 text-blue-700",
    features: ["Explore Products", "My Cart", "My Orders"],
  },
};

const featureIcons = [
  FaStore,
  FaClipboardList,
  FaBox,
];

const DashboardPage = () => {
  const { data: session } = authClient.useSession();

  const user = session?.user;

  const role = (user?.role || "user") as keyof typeof roleInfo;

  const currentRole = roleInfo[role] || roleInfo.user;

  const RoleIcon = currentRole.icon;

  return (
    <div className="space-y-7">

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#237A45] p-7 text-white md:p-10">

        <div className="relative z-10 max-w-2xl">

          <div className="mb-5 flex items-center gap-2 text-sm text-green-100">
            <FaShoppingBasket />
            <span>GreenBasket Dashboard</span>
          </div>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Welcome Back, {user?.name?.split(" ")[0] || "User"}!
          </h1>

          <p className="mt-4 text-sm leading-7 text-green-100 md:text-base">
            Great to have you here! Manage your activities, explore your
            workspace and enjoy your GreenBasket experience.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-green-300" />
            Your account is ready
          </div>

        </div>

        <FaShoppingBasket className="absolute -right-6 -bottom-8 rotate-[-25deg] text-[190px] text-white/10 md:text-[240px]" />

      </div>

      {/* Account Information */}
      <div>

        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-[#243B2B] dark:text-white">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-[#758276]">
            Your personal information and account details.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Profile Card */}
          <div className="rounded-2xl border border-[#E5EDE5] bg-white p-6 dark:border-gray-700 dark:bg-[#17251B]">

            <div className="flex items-center gap-4">

              <Avatar className="h-16 w-16 border-2 border-[#E5F1E7]">
                <AvatarImage src={user?.image || ""} />

                <AvatarFallback className="bg-[#E5F1E7] text-xl font-bold text-[#237A45]">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-[#243B2B] dark:text-white">
                  {user?.name || "User"}
                </h3>

                <p className="truncate text-sm text-[#758276]">
                  {user?.email || "N/A"}
                </p>
              </div>

            </div>

            <div className="mt-6 space-y-4 border-t border-[#E5EDE5] pt-5 dark:border-gray-700">

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#758276]">
                  Full Name
                </span>

                <span className="text-sm font-semibold text-[#243B2B] dark:text-white">
                  {user?.name || "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#758276]">
                  Email
                </span>

                <span className="max-w-[65%] truncate text-sm font-semibold text-[#243B2B] dark:text-white">
                  {user?.email || "N/A"}
                </span>
              </div>

            </div>

          </div>

          {/* Role Card */}
          <div className="rounded-2xl border border-[#E5EDE5] bg-white p-6 dark:border-gray-700 dark:bg-[#17251B]">

            <p className="text-sm font-semibold text-[#758276]">
              Account Role
            </p>

            <div className="mt-5 flex items-center gap-4">

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${currentRole.color}`}
              >
                <RoleIcon />
              </div>

              <div>
                <h3 className="text-xl font-extrabold capitalize text-[#243B2B] dark:text-white">
                  {role}
                </h3>

                <p className="mt-1 text-sm text-[#758276]">
                  {currentRole.title}
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-xl bg-[#F1F7F1] p-4 dark:bg-[#243B2B]">
              <p className="text-sm leading-7 text-[#435B48] dark:text-gray-300">
                {currentRole.description}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Your Workspace */}
      <div>

        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-[#243B2B] dark:text-white">
            Your Workspace
          </h2>

          <p className="mt-1 text-sm text-[#758276]">
            Explore the features available for your account.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {currentRole.features.map((feature, index) => {
            const FeatureIcon = featureIcons[index];

            return (
              <div
                key={feature}
                className="group rounded-2xl border border-[#E5EDE5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#237A45]/40 hover:shadow-md dark:border-gray-700 dark:bg-[#17251B]"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F1E7] text-xl text-[#237A45] dark:bg-[#2B4231] dark:text-green-300">
                    <FeatureIcon />
                  </div>

                  <FaArrowRight className="text-sm text-[#A5B3A5] transition-all group-hover:translate-x-1 group-hover:text-[#237A45]" />

                </div>

                <h3 className="mt-5 font-bold text-[#243B2B] dark:text-white">
                  {feature}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#758276]">
                  Explore and manage your {feature.toLowerCase()}.
                </p>

              </div>
            );
          })}

        </div>

      </div>

      {/* Bottom Banner */}
      <div className="flex items-center gap-4 rounded-2xl border border-[#DCEBDD] bg-[#EAF4EA] p-6 dark:border-gray-700 dark:bg-[#243B2B]">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-[#237A45] dark:bg-[#17251B]">
          <FaShoppingBasket />
        </div>

        <div>
          <h3 className="font-bold text-[#174D2D] dark:text-green-300">
            Fresh groceries, happy living.
          </h3>

          <p className="mt-1 text-xs leading-6 text-[#647A68] dark:text-gray-300">
            Thank you for being a part of GreenBasket. We make fresh
            shopping easier for everyone!
          </p>
        </div>

      </div>

    </div>
  );
};

export default DashboardPage;

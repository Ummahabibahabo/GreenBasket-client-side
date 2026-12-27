
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
  FaChartPie,
  FaStore,
  FaShoppingBag,
  FaUser,
  FaUsers,
  FaReceipt,
  FaBox,
  FaPlusCircle,
  FaClipboardList,
  FaShoppingBasket,
} from "react-icons/fa";

import { User, TUser } from "@/app/components/type";

const roleMenus = {
  manager: [
    {
      title: "Overview",
      href: "/dashboard/manager/overview",
      icon: FaChartPie,
    },
    {
      title: "My Store",
      href: "/dashboard/manager/my-store",
      icon: FaStore,
    },
    {
      title: "Manage Orders",
      href: "/dashboard/manager/orders",
      icon: FaShoppingBag,
    },
    {
      title: "Add Product",
      href: "/dashboard/manager/add-product",
      icon: FaPlusCircle,
    },
    {
      title: "Profile",
      href: "/dashboard/manager/profile",
      icon: FaUser,
    },
  ],

  user: [
    {
      title: "Overview",
      href: "/dashboard/customer/overview",
      icon: FaChartPie,
    },
    {
      title: "My Cart",
      href: "/dashboard/customer/my-cart",
      icon: FaShoppingBag,
    },
     {
      title: "CheckOut",
      href: "/dashboard/customer/checkout",
      icon: FaShoppingBag,
    },
    {
      title: "My Orders",
      href: "/dashboard/customer/my-orders",
      icon: FaClipboardList,
    },
    {
      title: "Profile",
      href: "/dashboard/customer/profile",
      icon: FaUser,
    },
  ],

  admin: [
    {
      title: "Overview",
      href: "/dashboard/admin/overview",
      icon: FaChartPie,
    },
    {
      title: "Manage Managers",
      href: "/dashboard/admin/managers",
      icon: FaUsers,
    },
    {
      title: "Manage Stores",
      href: "/dashboard/admin/stores",
      icon: FaStore,
    },
    {
      title: "Manage Products",
      href: "/dashboard/admin/products",
      icon: FaBox,
    },
    {
      title: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: FaReceipt,
    },
    {
      title: "Profile",
      href: "/dashboard/admin/profile",
      icon: FaUser,
    },
  ],
};

const DashboardNavbar = ({ user }: { user: User }) => {
  const pathname = usePathname();

  const { data: session } = authClient.useSession();

  const currentUser = session?.user || user;

  const role = currentUser.role as TUser;

  const sidebarItems = roleMenus[role] || [];

  return (
    <div className="sticky top-0 z-40 w-full border-b border-[#E5EDE5] bg-white shadow-sm dark:border-gray-700 dark:bg-[#17251B]">

      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Navbar Header */}
        <div className="flex items-center justify-between gap-4 py-4">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#237A45] text-white shadow-sm">
              <FaShoppingBasket size={21} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold leading-none text-[#174D2D] dark:text-green-300">
                GreenBasket
              </h2>

              <p className="mt-1 text-[8px] font-semibold tracking-[2px] text-[#829184]">
                FRESH & HEALTHY
              </p>
            </div>

          </Link>

          {/* User Profile */}
          <div className="hidden sm:flex items-center gap-3 rounded-xl border border-green-100 bg-green-50/70 px-3 py-2 dark:border-gray-700 dark:bg-gray-800">

            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-green-700 text-white font-bold uppercase">
 <img
  src={currentUser.image || "/default-profile.png"}
  alt="User"
  className="h-full w-full rounded-full object-cover"
/>

  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500 dark:border-gray-800" />
</div>

            <div className="flex flex-col">
              <span className="max-w-[130px] truncate text-sm font-semibold text-[#123D32] dark:text-white">
                {currentUser.name || "User"}
              </span>

              <span className="text-xs font-medium capitalize text-gray-500 dark:text-gray-400">
                {currentUser.role || "Customer"}
              </span>
            </div>

          </div>

        </div>

        {/* Role Based Navigation */}
        <nav className="border-t border-[#F0F3EF] py-3 dark:border-gray-700">

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">

            {sidebarItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 md:text-sm ${
                    isActive
                      ? "bg-[#237A45] text-white shadow-sm"
                      : "bg-transparent text-[#536456] hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-300 dark:hover:bg-[#2B4231] dark:hover:text-green-300"
                  }`}
                >
                  <Icon size={14} />
                  <span>{item.title}</span>
                </Link>
              );
            })}

          </div>

        </nav>

      </div>

    </div>
  );
};

export default DashboardNavbar;

"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  LayoutDashboard,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  ChevronRight,
  Leaf,
} from "lucide-react";

const UserInfoPage = ({
  onNavigate,
}: {
  onNavigate?: () => void;
}) => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const handleSignOutBtn = async () => {
    await authClient.signOut();

    onNavigate?.();

    router.replace("/");
    router.refresh();
  };

  const role = user?.role || "user";

  const roleStyle =
    role === "admin"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300"
      : role === "manager"
        ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
        : "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300";

  if (isPending) {
    return (
      <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />
    );
  }

  return (
    <div className="flex items-center justify-center">
      {user ? (
        <Popover>
          <PopoverTrigger
            render={
              <button
                type="button"
                aria-label="Open user profile"
                className="rounded-full outline-none transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-[#237A45] focus:ring-offset-2"
              >
                <Avatar className="h-11 w-11 border-[3px] border-[#237A45] shadow-md">
                  <AvatarImage
                    src={user.image || ""}
                    alt={user.name || "User"}
                  />
                  <AvatarFallback className="bg-[#E5F1E7] font-bold text-[#237A45] dark:bg-[#2B4231] dark:text-green-300">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </button>
            }
          />

          <PopoverContent
            align="end"
            sideOffset={12}
            className="w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white p-0 shadow-2xl dark:border-gray-700 dark:bg-[#17251B]"
          >
            {/* Profile Header */}
            <PopoverHeader className="relative border-none bg-gradient-to-br from-[#174D2D] to-[#237A45] px-5 pb-6 pt-6">
              <div className="absolute right-4 top-4 opacity-20">
                <Leaf size={65} className="text-white" />
              </div>

              <div className="relative z-10 flex items-center gap-4">
                <Avatar className="h-16 w-16 border-[3px] border-white shadow-lg">
                  <AvatarImage
                    src={user.image || ""}
                    alt={user.name || "User"}
                  />
                  <AvatarFallback className="bg-[#E5F1E7] text-xl font-bold text-[#237A45]">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <PopoverTitle className="truncate text-lg font-bold text-white">
                    {user.name || "User"}
                  </PopoverTitle>

                  <p className="mt-1 text-xs text-green-100">
                    Welcome to GreenBasket
                  </p>

                  <span
                    className={`mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold capitalize ${roleStyle}`}
                  >
                    <ShieldCheck size={12} />
                    {role}
                  </span>
                </div>
              </div>
            </PopoverHeader>

            {/* Account Information */}
            <div className="space-y-3 p-4">
              <p className="px-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                Account Information
              </p>

              <div className="flex items-center gap-3 rounded-xl bg-[#F5F8F5] p-3 dark:bg-[#24352A]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] text-[#237A45] dark:bg-[#314B37] dark:text-green-300">
                  <UserRound size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Full Name
                  </p>
                  <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {user.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#F5F8F5] p-3 dark:bg-[#24352A]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] text-[#237A45] dark:bg-[#314B37] dark:text-green-300">
                  <Mail size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Email Address
                  </p>
                  <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Dashboard */}
              <Link
                href="/dashboard"
                onClick={onNavigate}
                className="group flex items-center justify-between rounded-xl border border-[#DCEBDD] bg-[#F0F7F1] p-3 transition-all duration-300 hover:border-[#237A45] hover:bg-[#E5F1E7] dark:border-[#354D3B] dark:bg-[#24352A] dark:hover:bg-[#2B4231]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#237A45] text-white shadow-sm">
                    <LayoutDashboard size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#174D2D] dark:text-green-300">
                      My Dashboard
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Manage your account
                    </p>
                  </div>
                </div>

                <ChevronRight
                  size={18}
                  className="text-[#237A45] transition-transform group-hover:translate-x-1 dark:text-green-300"
                />
              </Link>

              {/* Sign Out */}
              <button
                type="button"
                onClick={handleSignOutBtn}
                className="group flex w-full items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-3 text-left transition-all duration-300 hover:border-red-200 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/20 dark:hover:bg-red-950/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600 transition-all group-hover:bg-red-600 group-hover:text-white dark:bg-red-900/40 dark:text-red-400">
                  <LogOut size={18} />
                </div>

                <div>
                  <p className="text-sm font-bold text-red-600 dark:text-red-400">
                    Sign Out
                  </p>
                  <p className="text-xs text-red-400 dark:text-red-300">
                    Logout from your account
                  </p>
                </div>
              </button>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 text-center dark:border-gray-700 dark:bg-[#1C2D21]">
              <p className="text-[11px] font-medium text-gray-400">
                GreenBasket • Freshness at your doorstep
              </p>
            </div>
          </PopoverContent>
        </Popover>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/login"
            onClick={onNavigate}
            className="rounded-full border border-[#237A45] px-5 py-2.5 text-center text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] dark:border-green-400 dark:text-green-300 dark:hover:bg-[#2B4231]"
          >
            Login
          </Link>

          <Link
            href="/register"
            onClick={onNavigate}
            className="rounded-full bg-[#237A45] px-6 py-2.5 text-center text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserInfoPage;
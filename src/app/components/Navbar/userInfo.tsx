
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

const UserInfoPage = ({
  onNavigate,
}: {
  onNavigate?: () => void;
}) => {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const user = session?.user;

  const handleSignOutBtn = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };


  return (
    <div>
      {user ? (
        <Popover>
          {/* Profile Avatar */}
          <PopoverTrigger
            render={
              <button className="rounded-full outline-none transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-[#237A45] focus:ring-offset-2">
                <Avatar className="h-10 w-10 border-2 border-[#237A45] shadow-md">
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

          {/* Profile Dropdown */}
          <PopoverContent
            align="end"
            className="w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white p-0 shadow-xl dark:border-gray-700 dark:bg-[#17251B]"
          >
            {/* User Information */}
            <PopoverHeader className="bg-[#E5F1E7] p-5 dark:bg-[#243B2B]">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                  <AvatarImage
                    src={user.image || ""}
                    alt={user.name || "User"}
                  />
                  <AvatarFallback className="bg-[#237A45] text-lg font-bold text-white">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <PopoverTitle className="truncate text-base font-bold text-[#174D2D] dark:text-green-300">
                    {user.name}
                  </PopoverTitle>

                  <PopoverDescription className="truncate text-xs text-gray-600 dark:text-gray-300">
                    {user.email}
                  </PopoverDescription>
                </div>
              </div>
            </PopoverHeader>

            {/* Sign Out */}
            <div className="p-3">
              <button
                onClick={handleSignOutBtn}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-red-600 transition-all duration-300 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/50">
                  <LogOut size={18} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Sign Out
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Logout from your account
                  </p>
                </div>
              </button>
            </div>
          </PopoverContent>
        </Popover>
      ) : (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
          {/* Login */}
          <Link
            href="/login"
            onClick={onNavigate}
            className="w-full rounded-full border border-[#237A45] px-5 py-3 text-center text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] dark:border-green-400 dark:text-green-300 dark:hover:bg-[#2B4231] lg:w-auto lg:py-2.5"
          >
            Login
          </Link>

          {/* Register */}
          <Link
            href="/register"
            onClick={onNavigate}
            className="w-full rounded-full bg-[#237A45] px-6 py-3 text-center text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg lg:w-auto lg:py-2.5"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserInfoPage;

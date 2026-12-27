
"use client";

import { Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { IoClose, IoMenuSharp } from "react-icons/io5";
import { FaShoppingBasket, FaShoppingCart } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { usePathname } from "next/navigation";
import UserInfoPage from "./userInfo";


const NavbarPage = ({ cartCount }: {cartCount:number}) => {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  

  // Mobile Menu
  const handleMenuBtn = () => {
    setMenuOpen(!menuOpen);
  };

  // Theme Toggle
  const handleThemeToggle = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="w-full border-b border-[#E8EDE7] bg-white transition-colors duration-300 dark:border-[#344A39] dark:bg-[#17251B]">

      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="shrink-0 text-[#237A45] dark:text-white md:hidden"
          onClick={handleMenuBtn}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <IoClose className="text-2xl" />
          ) : (
            <IoMenuSharp className="text-2xl" />
          )}
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <div className="rounded-xl bg-[#237A45] p-3 text-white shadow-sm">
            <FaShoppingBasket size={22} />
          </div>

          <div>
            <h2 className="text-xl font-extrabold leading-none text-[#263D2F] dark:text-white">
              Green
            </h2>

            <h2 className="text-xl font-extrabold leading-none text-[#237A45]">
              Basket
            </h2>

            <p className="mt-1 text-[10px] tracking-[2px] text-[#829084] dark:text-gray-400">
              FRESH & ORGANIC
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">

          <Link
            href="/"
            className={`text-sm font-medium transition ${
              pathname === "/"
                ? "text-[#237A45] underline underline-offset-8"
                : "text-[#555F57] hover:text-[#237A45] dark:text-gray-200"
            }`}
          >
            Home
          </Link>

          <Link
            href="/shop"
            className={`text-sm font-medium transition ${
              pathname === "/shop"
                ? "text-[#237A45] underline underline-offset-8"
                : "text-[#555F57] hover:text-[#237A45] dark:text-gray-200"
            }`}
          >
            Shop
          </Link>

          {!isPending && user && (
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition ${
                pathname.startsWith("/dashboard")
                  ? "text-[#237A45] underline underline-offset-8"
                  : "text-[#555F57] hover:text-[#237A45] dark:text-gray-200"
              }`}
            >
              Dashboard
            </Link>
          )}

        </nav>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeToggle}
            className="text-[#237A45] transition hover:text-[#205D37] dark:text-yellow-400"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>

          {/* Cart */}
          <button
            className="relative text-[#237A45] transition hover:text-[#205D37] dark:text-green-300"
            aria-label="Shopping cart"
          >
            <FaShoppingCart size={20} />

            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E69B32] px-1 text-[10px] font-bold text-white">
              { cartCount}
            </span>
          </button>

          {/* User Information */}
          <div className="hidden sm:block">
            <UserInfoPage />
          </div>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="absolute left-4 right-4 top-full z-50 mt-2 flex flex-col items-start gap-3 rounded-xl border border-[#E8EDE7] bg-white p-5 shadow-lg dark:border-[#344A39] dark:bg-[#17251B] md:hidden">

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`w-full rounded-xl px-3 py-2 text-sm font-medium transition ${
                pathname === "/"
                  ? "bg-[#237A45] text-white"
                  : "text-[#555F57] hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className={`w-full rounded-xl px-3 py-2 text-sm font-medium transition ${
                pathname === "/shop"
                  ? "bg-[#237A45] text-white"
                  : "text-[#555F57] hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231]"
              }`}
            >
              Shop
            </Link>

            {!isPending && user && (
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className={`w-full rounded-xl px-3 py-2 text-sm font-medium transition ${
                  pathname.startsWith("/dashboard")
                    ? "bg-[#237A45] text-white"
                    : "text-[#555F57] hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231]"
                }`}
              >
                Dashboard
              </Link>
            )}

            {/* Mobile Cart */}
            <button
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#555F57] transition hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231]"
            >
              <FaShoppingCart size={17} />
              Shopping Cart ({ cartCount})
            </button>

            {/* Mobile User Information */}
            <div className="w-full border-t border-[#E8EDE7] pt-3 dark:border-[#344A39]">
              <UserInfoPage
                onNavigate={() => setMenuOpen(false)}
              />
            </div>

          </nav>
        )}

      </div>
    </header>
  );
};

export default NavbarPage;

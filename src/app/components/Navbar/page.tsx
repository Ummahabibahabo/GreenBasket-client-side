
"use client";

import Link from "next/link";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import UserInfoPage from "./userInfo";

const NavbarPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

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
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white transition-colors duration-300 dark:border-[#344A39] dark:bg-[#17251B]">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#237A45] text-white shadow-sm transition duration-300 hover:bg-[#205D37]">
            <FaShoppingCart size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Green<span className="text-[#E69B32]">Basket</span>
            </h1>

            <p className="text-[10px] font-bold tracking-widest text-gray-500 dark:text-gray-400">
              FRESHNESS AT YOUR DOORSTEP
            </p>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-700 transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231] dark:hover:text-green-300"
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 lg:flex">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
            className="rounded-full bg-[#F3F7F3] p-3 text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] dark:bg-[#2B4231] dark:text-yellow-300 dark:hover:bg-[#38563F]"
          >
            {theme === "light" ? (
              <FiMoon size={21} />
            ) : (
              <FiSun size={21} />
            )}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            className="relative rounded-full bg-[#F3F7F3] p-3 text-[#237A45] shadow-sm transition-all duration-300 hover:bg-[#237A45] hover:text-white dark:bg-[#2B4231] dark:text-green-300"
          >
            <FaShoppingCart size={21} />

            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E69B32] px-1 text-xs font-bold text-white">
              0
            </span>
          </button>

          {/* Login & Register */}
          <UserInfoPage />

        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
            className="rounded-lg bg-[#F3F7F3] p-2.5 text-[#237A45] transition-colors duration-300 dark:bg-[#2B4231] dark:text-yellow-300"
          >
            {theme === "light" ? (
              <FiMoon size={21} />
            ) : (
              <FiSun size={21} />
            )}
          </button>

          {/* Menu Toggle */}
          <button
            type="button"
            onClick={handleMenuBtn}
            className="rounded-lg bg-[#F3F7F3] p-2.5 text-[#237A45] transition-colors duration-300 dark:bg-[#2B4231] dark:text-white"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 shadow-lg transition-colors duration-300 dark:border-[#344A39] dark:bg-[#17251B] lg:hidden">

          <div className="flex flex-col gap-2">

            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#237A45] dark:text-gray-200 dark:hover:bg-[#2B4231] dark:hover:text-green-300"
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Cart */}
            <button
              type="button"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 hover:bg-[#E5F1E7] dark:text-gray-200 dark:hover:bg-[#2B4231]"
            >
              <FaShoppingCart size={19} />
              Cart (0)
            </button>

            {/* Login & Register */}
            <div className="mt-4">
              <UserInfoPage
                onNavigate={() => setMenuOpen(false)}
              />
            </div>

          </div>
        </div>
      )}

    </header>
  );
};

export default NavbarPage;

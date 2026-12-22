
"use client";

import Link from "next/link";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";

const NavbarPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  const bgColor = darkMode ? "bg-[#17251B]" : "bg-[#F7F8F0]/95";
  const textColor = darkMode ? "text-gray-100" : "text-gray-600";
  const borderColor = darkMode ? "border-gray-700" : "border-green-100";
  const hoverColor = darkMode
    ? "hover:bg-[#2B4231] hover:text-white"
    : "hover:bg-[#E5F1E7] hover:text-[#237A45]";

  return (
    <header className={`sticky top-0 z-50 w-full border-b ${borderColor} ${bgColor} backdrop-blur-md`}>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#237A45] text-white shadow-sm transition duration-300 hover:bg-[#205D37]">
            <FaShoppingCart size={23} />
          </div>

          <div>
            <h1 className={`text-2xl font-extrabold tracking-tight ${darkMode ? "text-white" : "text-[#205D37]"}`}>
              Green<span className="text-[#E69B32]">Basket</span>
            </h1>
            <p className={`text-[10px] font-bold tracking-widest ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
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
              className={`rounded-full px-5 py-2.5 text-sm font-semibold ${textColor} transition-all duration-300 ${hoverColor}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 lg:flex">

          {/* Dark Mode Button */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className={`rounded-full p-3 shadow-sm transition-all duration-300 ${darkMode ? "bg-[#2B4231] text-yellow-300 hover:bg-[#38563F]" : "bg-white text-[#237A45] hover:bg-[#E5F1E7]"}`}
          >
            {darkMode ? <FiSun size={21} /> : <FiMoon size={21} />}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            className="relative rounded-full bg-white p-3 text-[#237A45] shadow-sm transition-all duration-300 hover:bg-[#237A45] hover:text-white hover:shadow-md"
          >
            <FaShoppingCart size={21} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E69B32] px-1 text-xs font-bold text-white">
              0
            </span>
          </button>

          {/* Login & Register */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={`rounded-full px-5 py-2.5 text-sm font-bold ${darkMode ? "text-green-300 hover:bg-[#2B4231]" : "text-[#237A45] hover:bg-[#E5F1E7]"} transition-all duration-300`}
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-full bg-[#237A45] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className={`rounded-lg p-2.5 shadow-sm ${darkMode ? "bg-[#2B4231] text-yellow-300" : "bg-white text-[#237A45]"}`}
          >
            {darkMode ? <FiSun size={21} /> : <FiMoon size={21} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`rounded-lg p-2.5 shadow-sm ${darkMode ? "bg-[#2B4231] text-white" : "bg-white text-[#237A45]"}`}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`border-t ${borderColor} px-5 py-5 shadow-lg lg:hidden ${darkMode ? "bg-[#17251B]" : "bg-white"}`}>

          <div className="flex flex-col gap-2">

            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-semibold ${textColor} transition-all duration-300 ${hoverColor}`}
              >
                {link.name}
              </Link>
            ))}

            <button
              type="button"
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold ${textColor} ${hoverColor}`}
            >
              <FaShoppingCart size={19} />
              Cart (0)
            </button>

            <div className="mt-4 flex flex-col gap-3">

              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className={`w-full rounded-full border border-[#237A45] py-3 text-center text-sm font-bold ${darkMode ? "text-green-300 hover:bg-[#2B4231]" : "text-[#237A45] hover:bg-[#E5F1E7]"}`}
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-full bg-[#237A45] py-3 text-center text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#174D2D]"
              >
                Register
              </Link>

            </div>
          </div>
        </div>
      )}

    </header>
  );
};

export default NavbarPage;

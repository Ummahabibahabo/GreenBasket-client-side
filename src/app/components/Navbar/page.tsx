
"use client";

import Link from "next/link";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

const NavbarPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-green-100 bg-[#F7F8F0]/95 backdrop-blur-md">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#237A45] text-white shadow-sm transition duration-300 hover:bg-[#205D37]">
            <FaShoppingCart size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#205D37]">
              Green<span className="text-[#E69B32]">Basket</span>
            </h1>

            <p className="text-[10px] font-bold tracking-widest text-gray-500">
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
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#237A45]"
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 lg:flex">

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

            {/* Login */}
            <Link
              href="/login"
              className="rounded-full px-5 py-2.5 text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#174D2D]"
            >
              Login
            </Link>

            {/* Register */}
            <Link
              href="/register"
              className="rounded-full bg-[#237A45] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg"
            >
              Register
            </Link>

          </div>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg bg-white p-2.5 text-[#237A45] shadow-sm transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#174D2D] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="border-t border-green-100 bg-white px-5 py-5 shadow-lg lg:hidden">

          <div className="flex flex-col gap-2">

            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-[#E5F1E7] hover:pl-6 hover:text-[#237A45]"
              >
                {link.name}
              </Link>
            ))}

            {/* Cart Button */}
            <button
              type="button"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-[#E5F1E7] hover:text-[#237A45]"
            >
              <FaShoppingCart size={19} />
              Cart (0)
            </button>

            {/* Login & Register */}
            <div className="mt-4 flex flex-col gap-3">

              {/* Login */}
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-full border border-[#237A45] py-3 text-center text-sm font-bold text-[#237A45] transition-all duration-300 hover:bg-[#E5F1E7] hover:border-[#174D2D] hover:text-[#174D2D]"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-full bg-[#237A45] py-3 text-center text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#174D2D] hover:shadow-md"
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

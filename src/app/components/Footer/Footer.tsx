"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaShoppingBasket, FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiClock, FiShield, FiArrowRight } from "react-icons/fi";
import { toast } from "react-toastify";

const Footer = () => {
  const pathname = usePathname();
  const [email, setEmail] = useState("");

  // Hide footer inside the private dashboard area
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  // Handle simple newsletter subscription
  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address!");
      return;
    }

    toast.success("Thank you for subscribing to GreenBasket deals!");
    setEmail("");
  };

  return (
    <footer className="w-full border-t border-[#2B4635] bg-[#172E20] text-[#E5F1E7]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

        {/* Top Newsletter Bar */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#2F533D] bg-[#203D2B] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#E69B32]">
              Stay Updated
            </p>
            <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              Get Fresh Deals & Weekly Offers
            </h3>
            <p className="mt-1 text-sm text-[#B8CCC0]">
              Subscribe to receive exclusive discounts directly in your inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-xl border border-[#3B6249] bg-[#172E20] px-4 py-3 text-sm text-white placeholder-[#8FA698] outline-none transition focus:border-[#E69B32] sm:w-72"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#237A45] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#E69B32]"
            >
              Subscribe
              <FiArrowRight />
            </button>
          </form>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="rounded-xl bg-[#237A45] p-3 text-white shadow-sm">
                <FaShoppingBasket size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold leading-none text-white">
                  Green
                </h2>
                <h2 className="text-xl font-extrabold leading-none text-[#7CD49B]">
                  Basket
                </h2>
                <p className="mt-1 text-[10px] tracking-[2px] text-[#9EB5A6]">
                  FRESH & ORGANIC
                </p>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7 text-[#B8CCC0]">
              Your trusted local online grocery marketplace. We connect you with
              fresh produce, daily essentials, and quality stores delivered fast
              to your doorstep.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3B6249] bg-[#203D2B] text-[#E5F1E7] transition hover:border-[#237A45] hover:bg-[#237A45] hover:text-white"
              >
                <FaFacebookF size={15} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3B6249] bg-[#203D2B] text-[#E5F1E7] transition hover:border-[#237A45] hover:bg-[#237A45] hover:text-white"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3B6249] bg-[#203D2B] text-[#E5F1E7] transition hover:border-[#237A45] hover:bg-[#237A45] hover:text-white"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3B6249] bg-[#203D2B] text-[#E5F1E7] transition hover:border-[#237A45] hover:bg-[#237A45] hover:text-white"
              >
                <FaYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#B8CCC0]">
              <li>
                <Link href="/" className="transition hover:text-[#7CD49B]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/#special-offers" className="transition hover:text-[#7CD49B]">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="transition hover:text-[#7CD49B]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition hover:text-[#7CD49B]">
                  My Dashboard
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-[#7CD49B]">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Popular Categories
            </h3>
            <ul className="space-y-3 text-sm text-[#B8CCC0]">
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Fresh Fruits
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Organic Vegetables
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Dairy & Eggs
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Meat & Fish
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Grains & Staples
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-[#7CD49B]">
                  Bakery & Beverages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-[#B8CCC0]">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-[#E69B32]" size={17} />
                <span>Chandpur Sadar, Chandpur - 3600, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-[#E69B32]" size={17} />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="shrink-0 text-[#E69B32]" size={17} />
                <span>support@greenbasket.com</span>
              </li>
              <li className="flex items-center gap-3">
                <FiClock className="shrink-0 text-[#E69B32]" size={17} />
                <span>Daily: 8:00 AM - 10:00 PM</span>
              </li>
            </ul>

            {/* Safe Payment Badge */}
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-[#2F533D] bg-[#203D2B] px-4 py-2.5 text-xs font-semibold text-[#E5F1E7]">
              <FiShield className="shrink-0 text-[#7CD49B]" size={16} />
              <span>100% Secure Payment via SSLCommerz</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2B4635] pt-6 text-center text-xs text-[#9EB5A6] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} GreenBasket. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/shop" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/shop" className="transition hover:text-white">
              Terms of Service
            </Link>
            <Link href="/shop" className="transition hover:text-white">
              Delivery Info
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

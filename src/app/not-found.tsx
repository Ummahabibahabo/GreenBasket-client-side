import type { Metadata } from "next";
import Link from "next/link";
import { FaShoppingBasket } from "react-icons/fa";
import {
  FiArrowRight,
  FiCompass,
  FiHome,
  FiLogIn,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { Leaf, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found | GreenBasket",
  description:
    "The page you are looking for could not be found on GreenBasket.",
};

const quickLinks = [
  {
    href: "/",
    label: "Home Page",
    description: "Featured deals & categories",
    icon: FiHome,
  },
  {
    href: "/shop",
    label: "Fresh Shop",
    description: "Browse all organic groceries",
    icon: FiShoppingBag,
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Track your orders & cart",
    icon: FiUser,
  },
  {
    href: "/login",
    label: "Sign In",
    description: "Access your account",
    icon: FiLogIn,
  },
];

export default function NotFound() {
  return (
    <section className="flex min-h-[76vh] w-full items-center justify-center py-6 sm:py-10">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E8EDE7] bg-white shadow-xl shadow-[#237A45]/5 dark:border-[#2B4635] dark:bg-[#17251B] dark:shadow-black/30">
        {/* Top Illustrated Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#E5F1E7] via-[#F4F9F3] to-[#FAF9F2] px-6 pt-12 pb-10 text-center dark:from-[#172E20] dark:via-[#1B3022] dark:to-[#1E2A21] sm:px-12 sm:pt-14 sm:pb-12">
          {/* Decorative Ambient Orbs & Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-[#237A45]/10 blur-3xl dark:bg-[#7CD49B]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-[#E69B32]/15 blur-3xl dark:bg-[#E69B32]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#237A45_1px,transparent_1px)] opacity-[0.045] [background-size:22px_22px] dark:bg-[radial-gradient(#7CD49B_1px,transparent_1px)] dark:opacity-[0.06]"
          />

          {/* Status Pill */}
          <div className="relative z-10 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBE2D0] bg-white/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[1.8px] text-[#237A45] shadow-sm backdrop-blur-sm dark:border-[#34543F] dark:bg-[#203526]/90 dark:text-[#7CD49B]">
              <FiCompass size={14} />
              Error 404 &bull; Aisle Not Found
            </span>
          </div>

          {/* Stylized 4 [Basket] 4 Emblem */}
          <div className="relative z-10 mx-auto mt-8 flex items-center justify-center gap-3 sm:gap-6">
            <span
              aria-hidden="true"
              className="select-none bg-gradient-to-b from-[#237A45] to-[#174D2D] bg-clip-text text-7xl font-black leading-none tracking-tight text-transparent drop-shadow-sm dark:from-[#9AE3B3] dark:to-[#4AA86E] sm:text-8xl md:text-9xl"
            >
              4
            </span>

            <div className="relative flex h-24 w-24 items-center justify-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              {/* Outer subtle dashed ring */}
              <div
                aria-hidden="true"
                className="gb-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#237A45]/30 dark:border-[#7CD49B]/30"
              />

              {/* Inner glowing circle */}
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-full bg-white shadow-inner ring-1 ring-[#D8EBDD] dark:bg-[#203526] dark:ring-[#34543F]"
              />

              {/* Floating basket icon */}
              <div className="gb-float relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#237A45] to-[#174D2D] text-white shadow-lg shadow-[#237A45]/30 sm:h-16 sm:w-16 md:h-20 md:w-20">
                <FaShoppingBasket className="text-3xl sm:text-4xl md:text-[42px]" />
              </div>

              {/* Tilted question badge */}
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 flex h-8 w-8 rotate-12 items-center justify-center rounded-full bg-[#E69B32] text-sm font-black text-white shadow-md ring-4 ring-[#F4F9F3] dark:ring-[#1B3022] sm:h-9 sm:w-9 sm:text-base"
              >
                ?
              </span>

              {/* Floating leaf accent */}
              <span
                aria-hidden="true"
                className="gb-float-reverse absolute bottom-0 -left-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8EBDD] bg-white text-[#237A45] shadow-md dark:border-[#344A39] dark:bg-[#17251B] dark:text-[#7CD49B]"
              >
                <Leaf size={15} />
              </span>

              {/* Tiny sprout accent */}
              <span
                aria-hidden="true"
                className="hidden h-7 w-7 items-center justify-center rounded-full border border-[#D8EBDD] bg-[#F5FAF5] text-[#4CA66E] shadow-sm dark:border-[#344A39] dark:bg-[#243B2B] dark:text-[#7CD49B] sm:absolute sm:top-2 sm:-left-3 sm:flex"
              >
                <Sprout size={14} />
              </span>
            </div>

            <span
              aria-hidden="true"
              className="select-none bg-gradient-to-b from-[#237A45] to-[#174D2D] bg-clip-text text-7xl font-black leading-none tracking-tight text-transparent drop-shadow-sm dark:from-[#9AE3B3] dark:to-[#4AA86E] sm:text-8xl md:text-9xl"
            >
              4
            </span>
          </div>

          <h1 className="sr-only">404 - Page Not Found</h1>

          {/* Headline & Copy */}
          <h2 className="relative z-10 mx-auto mt-7 max-w-xl text-2xl font-extrabold tracking-tight text-[#263D2F] dark:text-white sm:text-3xl md:text-4xl">
            Oops! This aisle seems to be empty.
          </h2>

          <p className="relative z-10 mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#555F57] dark:text-gray-300 sm:text-base">
            We couldn&apos;t find the page you&apos;re looking for. It may have
            been moved, renamed, or picked fresh off the shelf. Let&apos;s get
            you back to the good stuff!
          </p>

          {/* Primary Actions */}
          <div className="relative z-10 mx-auto mt-8 flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#237A45] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#237A45]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg active:translate-y-0"
            >
              <FiHome size={17} />
              Back to Home
            </Link>

            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#237A45] bg-white px-6 py-3.5 text-sm font-bold text-[#237A45] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5F1E7] dark:border-[#7CD49B] dark:bg-[#17251B] dark:text-[#7CD49B] dark:hover:bg-[#23392A]"
            >
              <FiShoppingBag size={17} />
              Browse Fresh Shop
              <FiArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Helpful Quick Navigation Section */}
        <div className="px-6 py-8 sm:px-10 sm:py-9">
          <div className="mb-5 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-base font-bold text-[#263D2F] dark:text-white">
                Explore popular aisles instead
              </h3>
              <p className="text-xs text-[#829084] dark:text-gray-400">
                Quick shortcuts to help you find what you need
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E3] px-3 py-1 text-xs font-semibold text-[#B87213] dark:bg-[#3A2D18] dark:text-[#F4B860]">
              <Leaf size={13} />
              100% Fresh Marketplace
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#E8EDE7] bg-[#FAF9F2]/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#237A45]/60 hover:bg-[#F5FAF5] hover:shadow-md dark:border-[#2B4635] dark:bg-[#1D2E22] dark:hover:border-[#7CD49B]/60 dark:hover:bg-[#23392A]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E7] text-[#237A45] transition-colors duration-300 group-hover:bg-[#237A45] group-hover:text-white dark:bg-[#2B4231] dark:text-[#7CD49B] dark:group-hover:bg-[#7CD49B] dark:group-hover:text-[#111C14]">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#263D2F] transition-colors group-hover:text-[#237A45] dark:text-white dark:group-hover:text-[#7CD49B]">
                      {item.label}
                    </p>
                    <p className="truncate text-xs text-[#829084] dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Subtle Footer Brand Note */}
          <div className="mt-7 flex items-center justify-center gap-2 border-t border-[#E8EDE7] pt-5 text-xs text-[#829084] dark:border-[#2B4635] dark:text-gray-400">
            <FaShoppingBasket className="text-[#237A45] dark:text-[#7CD49B]" />
            <span>
              <strong className="font-bold text-[#263D2F] dark:text-white">
                GreenBasket
              </strong>{" "}
              &mdash; Fresh &amp; organic groceries delivered to your doorstep.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

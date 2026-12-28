"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiShoppingBag } from "react-icons/fi";
import { Leaf } from "lucide-react";

const CtaBanner = () => {
  return (
    <section className="my-10 md:my-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#174D2D] via-[#237A45] to-[#1E663A] px-6 py-12 text-center text-white shadow-xl sm:px-12 md:py-16"
      >
        {/* Subtle decorative leaves */}
        <Leaf
          size={140}
          className="pointer-events-none absolute -left-8 -top-8 rotate-12 text-white/10"
        />
        <Leaf
          size={140}
          className="pointer-events-none absolute -bottom-8 -right-8 -rotate-12 text-white/10"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#FFE2B3]">
            Freshness Delivered Daily
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            Ready to Fill Your Basket With Fresh Groceries?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#E5F1E7] sm:text-base">
            Join GreenBasket today to explore local stores, grab daily special
            offers, and enjoy fast home delivery with secure online payment.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#E69B32] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#d48924]"
              >
                <FiShoppingBag size={17} />
                Start Shopping Now
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-8 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#174D2D]"
              >
                Create Free Account
                <FiArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaBanner;

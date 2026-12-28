"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GiAppleCore,
  GiCarrot,
  GiMilkCarton,
  GiMeat,
  GiWheat,
  GiSodaCan,
  GiCupcake,
  GiCookingPot,
} from "react-icons/gi";

const categories = [
  { name: "Fruits", subtitle: "Sweet & juicy", icon: GiAppleCore },
  { name: "Vegetables", subtitle: "Farm fresh", icon: GiCarrot },
  { name: "Dairy", subtitle: "Milk & eggs", icon: GiMilkCarton },
  { name: "Meat & Fish", subtitle: "Daily cut", icon: GiMeat },
  { name: "Grains", subtitle: "Rice & lentils", icon: GiWheat },
  { name: "Beverages", subtitle: "Tea & juices", icon: GiSodaCan },
  { name: "Bakery", subtitle: "Warm breads", icon: GiCupcake },
  { name: "Cooking Essentials", subtitle: "Oil & spices", icon: GiCookingPot },
];

const CategoriesSection = () => {
  return (
    <section className="py-12 md:py-16">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-10 max-w-2xl text-center"
      >
        <span className="inline-block rounded-full bg-[#E5F1E7] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]">
          Quick Browse
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
          Shop by Category
        </h2>

        <p className="mt-3 text-sm text-[#555F57] dark:text-gray-300 md:text-base">
          Find everything your kitchen needs organized neatly into fresh daily
          categories.
        </p>
      </motion.div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {categories.map((cat, index) => {
          const Icon = cat.icon;

          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Link
                href="/shop"
                className="group flex flex-col items-center rounded-2xl border border-[#E8EDE7] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:border-[#237A45] hover:bg-[#E5F1E7]/50 hover:shadow-md dark:border-[#344A39] dark:bg-[#17251B] dark:hover:border-[#7CD49B] dark:hover:bg-[#203526]"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F1E7] text-[#237A45] transition-colors group-hover:bg-[#237A45] group-hover:text-white dark:bg-[#2B4231] dark:text-[#7CD49B]">
                  <Icon size={28} />
                </div>

                <h3 className="text-sm font-bold text-[#263D2F] dark:text-white sm:text-base">
                  {cat.name}
                </h3>

                <p className="mt-1 text-xs text-[#829084] dark:text-gray-400">
                  {cat.subtitle}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default CategoriesSection;

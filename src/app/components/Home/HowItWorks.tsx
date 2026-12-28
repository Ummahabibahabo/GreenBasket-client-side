"use client";

import { motion } from "framer-motion";
import { FiSearch, FiShoppingCart, FiShield, FiTruck } from "react-icons/fi";

const steps = [
  {
    id: "01",
    title: "Browse Local Stores",
    description:
      "Explore fresh vegetables, fruits, dairy, and daily essentials from trusted neighborhood grocery stores.",
    icon: FiSearch,
  },
  {
    id: "02",
    title: "Add to Basket",
    description:
      "Pick your favorite items, check prices and discounts, choose your quantity, and add them to your cart.",
    icon: FiShoppingCart,
  },
  {
    id: "03",
    title: "Secure Payment",
    description:
      "Complete your checkout safely and quickly using our trusted SSLCommerz online payment gateway.",
    icon: FiShield,
  },
  {
    id: "04",
    title: "Fast Home Delivery",
    description:
      "Sit back while our local stores pack your order fresh and deliver it right to your doorstep.",
    icon: FiTruck,
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-12 md:py-16">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <span className="inline-block rounded-full bg-[#E5F1E7] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]">
          Welcome to GreenBasket
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
          How GreenBasket Works
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#555F57] dark:text-gray-300 md:text-base">
          GreenBasket brings your favorite local grocery stores together in one
          simple online marketplace. Order fresh, quality groceries in just four
          easy steps.
        </p>
      </motion.div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl border border-[#E8EDE7] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-[#344A39] dark:bg-[#17251B]"
            >
              {/* Step Number */}
              <span className="absolute right-5 top-4 text-3xl font-extrabold text-[#E5F1E7] dark:text-[#2B4231]">
                {step.id}
              </span>

              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F1E7] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]">
                <Icon size={26} />
              </div>

              <h3 className="text-lg font-bold text-[#263D2F] dark:text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#555F57] dark:text-gray-300">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default HowItWorks;

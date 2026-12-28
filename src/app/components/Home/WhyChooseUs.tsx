"use client";

import { motion } from "framer-motion";
import { FiCheckCircle, FiDollarSign, FiTruck, FiShield } from "react-icons/fi";

const benefits = [
  {
    title: "Fresh and Quality Products",
    description:
      "Every item is sourced daily from trusted local stores and checked for freshness before it reaches your basket.",
    icon: FiCheckCircle,
    iconBg: "bg-[#E5F1E7] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]",
  },
  {
    title: "Affordable Prices",
    description:
      "Enjoy fair market prices, regular discounts, and special weekly deals so your family saves more every shop.",
    icon: FiDollarSign,
    iconBg: "bg-[#FFF4E3] text-[#E69B32] dark:bg-[#3A2D18] dark:text-[#F4B860]",
  },
  {
    title: "Fast Home Delivery",
    description:
      "Get your groceries packed with care and delivered swiftly straight to your doorstep when you need them.",
    icon: FiTruck,
    iconBg: "bg-[#E5F1E7] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]",
  },
  {
    title: "Secure Payment System",
    description:
      "Pay with complete confidence using encrypted checkout powered by SSLCommerz for every single order.",
    icon: FiShield,
    iconBg: "bg-[#FFF4E3] text-[#E69B32] dark:bg-[#3A2D18] dark:text-[#F4B860]",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-16">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <span className="inline-block rounded-full bg-[#E5F1E7] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#237A45] dark:bg-[#2B4231] dark:text-[#7CD49B]">
          Our Promise
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
          Why Choose GreenBasket?
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#555F57] dark:text-gray-300 md:text-base">
          We make everyday grocery shopping simpler, fresher, and more reliable
          for every household.
        </p>
      </motion.div>

      {/* Benefit Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-[#E8EDE7] bg-white p-6 text-center shadow-sm transition-shadow duration-300 hover:border-[#237A45]/40 hover:shadow-lg dark:border-[#344A39] dark:bg-[#17251B]"
            >
              <div
                className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${item.iconBg}`}
              >
                <Icon size={28} />
              </div>

              <h3 className="text-lg font-bold text-[#263D2F] dark:text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#555F57] dark:text-gray-300">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUs;

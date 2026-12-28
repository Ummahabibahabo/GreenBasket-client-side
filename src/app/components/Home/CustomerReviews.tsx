"use client";

import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Nusrat Jahan",
    role: "Regular Customer, Chandpur",
    rating: 5,
    comment:
      "The vegetables always arrive super fresh and clean. Ordering takes less than two minutes and delivery is right on time.",
  },
  {
    name: "Tanvir Ahmed",
    role: "Verified Buyer",
    rating: 5,
    comment:
      "I love comparing discounts across local stores in one place. Paying with SSLCommerz feels fast, smooth, and completely safe.",
  },
  {
    name: "Farhana Rahman",
    role: "Home Chef & Mom",
    rating: 5,
    comment:
      "GreenBasket saved me so many trips to the crowded market. Great prices, helpful packaging, and wonderful daily essentials!",
  },
];

const CustomerReviews = () => {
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
        <span className="inline-block rounded-full bg-[#FFF4E3] px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#B87213] dark:bg-[#3A2D18] dark:text-[#F4B860]">
          Testimonials
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-[#263D2F] dark:text-white md:text-4xl">
          What Our Customers Say
        </h2>

        <p className="mt-3 text-sm text-[#555F57] dark:text-gray-300 md:text-base">
          Hundreds of families trust GreenBasket for their weekly groceries and
          fresh kitchen essentials.
        </p>
      </motion.div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E8EDE7] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-[#344A39] dark:bg-[#17251B]"
          >
            <div>
              {/* Stars */}
              <div className="mb-4 flex items-center gap-1 text-[#E69B32]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} size={15} />
                ))}
              </div>

              <p className="text-sm leading-7 text-[#555F57] dark:text-gray-300">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>

            {/* Reviewer Info */}
            <div className="mt-6 flex items-center gap-3 border-t border-[#E8EDE7] pt-4 dark:border-[#344A39]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#237A45] text-sm font-bold text-white">
                {review.name.charAt(0)}
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#263D2F] dark:text-white">
                  {review.name}
                </h4>
                <p className="text-xs text-[#829084] dark:text-gray-400">
                  {review.role}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;

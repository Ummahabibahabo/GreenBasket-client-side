import { FaShoppingBasket } from "react-icons/fa";
import { Leaf, Sparkles } from "lucide-react";

const Loading = () => {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex min-h-[72vh] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#E8EDE7] bg-gradient-to-br from-[#F4F9F3] via-white to-[#FAF9F2] px-6 py-16 shadow-sm dark:border-[#2B4635] dark:from-[#142318] dark:via-[#17251B] dark:to-[#111C14]"
    >
      {/* Ambient decorative background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#237A45]/10 blur-3xl dark:bg-[#7CD49B]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#E69B32]/15 blur-3xl dark:bg-[#E69B32]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#237A45_1px,transparent_1px)] opacity-[0.04] [background-size:24px_24px] dark:bg-[radial-gradient(#7CD49B_1px,transparent_1px)] dark:opacity-[0.06]"
      />

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Animated Orbital Basket Emblem */}
        <div className="relative mb-8 flex h-32 w-32 items-center justify-center">
          {/* Outer slow dashed ring */}
          <div
            aria-hidden="true"
            className="gb-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#237A45]/30 dark:border-[#7CD49B]/30"
          />

          {/* Smooth spinning gradient ring */}
          <div
            aria-hidden="true"
            className="absolute inset-2.5 animate-spin rounded-full border-[3px] border-transparent border-t-[#237A45] border-r-[#7CD49B] border-b-[#E69B32]/70"
            style={{ animationDuration: "1.4s" }}
          />

          {/* Soft pulsing inner halo */}
          <div
            aria-hidden="true"
            className="absolute inset-5 animate-pulse rounded-full bg-[#E5F1E7] dark:bg-[#203526]"
          />

          {/* Center GreenBasket badge */}
          <div className="gb-float relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#237A45] to-[#174D2D] text-white shadow-lg shadow-[#237A45]/25 ring-4 ring-white dark:from-[#2C9154] dark:to-[#1E6338] dark:ring-[#17251B]">
            <FaShoppingBasket size={28} />
          </div>

          {/* Floating botanical accents */}
          <span
            aria-hidden="true"
            className="gb-float-reverse absolute -top-1 right-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8EBDD] bg-white text-[#237A45] shadow-md dark:border-[#344A39] dark:bg-[#203025] dark:text-[#7CD49B]"
          >
            <Leaf size={15} />
          </span>
          <span
            aria-hidden="true"
            className="gb-float absolute bottom-1 -left-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#F5DFB8] bg-[#FFF8EC] text-[#E69B32] shadow-md dark:border-[#594420] dark:bg-[#3A2D18] dark:text-[#F4B860]"
          >
            <Sparkles size={13} />
          </span>
        </div>

        {/* Brand Wordmark */}
        <div className="flex items-center gap-1 text-2xl font-extrabold tracking-tight">
          <span className="text-[#263D2F] dark:text-white">Green</span>
          <span className="text-[#237A45] dark:text-[#7CD49B]">Basket</span>
        </div>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[3px] text-[#829084] dark:text-[#9EB5A6]">
          Fresh &amp; Organic
        </p>

        {/* Loading Message */}
        <h2 className="mt-6 text-lg font-bold text-[#263D2F] dark:text-white sm:text-xl">
          Picking fresh items for you...
        </h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#555F57] dark:text-gray-300">
          Please wait a moment while we load your fresh groceries and daily
          essentials.
        </p>

        {/* Indeterminate Progress Bar */}
        <div className="relative mt-7 h-2 w-full max-w-[260px] overflow-hidden rounded-full bg-[#E5F1E7] dark:bg-[#203526]">
          <div className="gb-progress-bar h-full w-3/5 rounded-full bg-gradient-to-r from-[#237A45] via-[#7CD49B] to-[#E69B32]" />
        </div>

        {/* Bouncing Status Dots */}
        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-[#237A45] dark:bg-[#7CD49B]"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-[#4CA66E] dark:bg-[#5FBE84]"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-[#E69B32] dark:bg-[#F4B860]"
            style={{ animationDelay: "300ms" }}
          />
        </div>

        <span className="sr-only">Loading content, please wait...</span>
      </div>

      {/* Subtle Skeleton Preview Cards */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-12 grid w-full max-w-3xl grid-cols-1 gap-4 opacity-80 sm:grid-cols-3"
      >
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-[#E8EDE7] bg-white/80 p-3.5 backdrop-blur-sm dark:border-[#2B4635] dark:bg-[#1B2B20]/80"
          >
            <div className="gb-shimmer h-20 w-full rounded-xl bg-[#EAF2EB] dark:bg-[#24392A]" />
            <div className="mt-3 space-y-2">
              <div className="gb-shimmer h-3 w-3/4 rounded-full bg-[#E5F1E7] dark:bg-[#2A4231]" />
              <div className="flex items-center justify-between pt-1">
                <div className="gb-shimmer h-2.5 w-1/3 rounded-full bg-[#EEF4EE] dark:bg-[#233729]" />
                <div className="gb-shimmer h-6 w-12 rounded-lg bg-[#E5F1E7] dark:bg-[#2A4231]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Loading;

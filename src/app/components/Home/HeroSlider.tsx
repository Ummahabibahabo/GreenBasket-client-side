"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
  FiShield,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";
import { Leaf, Sparkles, Clock } from "lucide-react";

const AUTOPLAY_DURATION = 6000;

const slides = [
  {
    id: 1,
    number: "01",
    shortTitle: "Fresh Veggies",
    shortSubtitle: "Farm-picked organic greens",
    badge: "Fresh & Organic",
    titleTop: "Farm-Fresh Vegetables",
    titleAccent: "Straight to Your Kitchen",
    description:
      "Handpicked every morning from trusted local farms. Enjoy crisp, chemical-free greens and vibrant produce delivered right to your door.",
    buttonText: "Shop Now",
    href: "/shop",
    image: "/hero-1.jpg",
    imageAlt: "Woven basket filled with fresh broccoli, avocado, peppers, tomatoes, and herbs",
    overlayClass:
      "bg-gradient-to-r from-[#0B1F14]/95 via-[#0F2A1B]/80 to-[#0F2A1B]/10",
    mobileOverlayClass:
      "bg-gradient-to-t from-[#0B1F14]/95 via-[#0B1F14]/70 to-[#0B1F14]/25",
    accentText: "text-[#8CE0A7]",
    badgeClass: "bg-[#237A45]/90 border-[#7CD49B]/35 text-[#F2FBF5]",
    pillTitle: "100% Certified Organic",
    pillSub: "Harvested fresh daily",
    pillIcon: Leaf,
  },
  {
    id: 2,
    number: "02",
    shortTitle: "Seasonal Fruits",
    shortSubtitle: "Sweet picks & daily deals",
    badge: "Seasonal Harvest",
    titleTop: "Juicy Seasonal Fruits",
    titleAccent: "at Everyday Low Prices",
    description:
      "Savor sun-ripened mangoes, crisp green apples, citrus, grapes, and berries packed with natural sweetness and exclusive weekly savings.",
    buttonText: "Shop Now",
    href: "/shop",
    image: "/hero-2.jpg",
    imageAlt: "Assortment of fresh mangoes, green apples, oranges, grapes, bananas, and strawberries",
    overlayClass:
      "bg-gradient-to-r from-[#101C1D]/95 via-[#162728]/80 to-[#162728]/10",
    mobileOverlayClass:
      "bg-gradient-to-t from-[#101C1D]/95 via-[#101C1D]/70 to-[#101C1D]/25",
    accentText: "text-[#F7C16B]",
    badgeClass: "bg-[#E69B32]/90 border-[#F7D79E]/40 text-white",
    pillTitle: "Save Up to 25%",
    pillSub: "Fresh orchard arrivals",
    pillIcon: Sparkles,
  },
  {
    id: 3,
    number: "03",
    shortTitle: "Daily Essentials",
    shortSubtitle: "Bakery, dairy & pantry",
    badge: "Fast Doorstep Delivery",
    titleTop: "Your Daily Groceries",
    titleAccent: "Delivered Fast & Safe",
    description:
      "Skip the crowded market lines. Stock up on warm bakery loaves, farm dairy, and pantry staples with fast delivery and secure checkout.",
    buttonText: "Shop Now",
    href: "/shop",
    image: "/hero-3.jpg",
    imageAlt: "Paper grocery bag filled with fresh baguette, carrots, kale, tomatoes, and a bottle of milk",
    overlayClass:
      "bg-gradient-to-r from-[#17211B]/95 via-[#223027]/78 to-[#223027]/12",
    mobileOverlayClass:
      "bg-gradient-to-t from-[#17211B]/95 via-[#17211B]/72 to-[#17211B]/25",
    accentText: "text-[#A7E3B8]",
    badgeClass: "bg-[#237A45]/90 border-[#A7E3B8]/35 text-[#F2FBF5]",
    pillTitle: "Express Delivery",
    pillSub: "At your door in 30–60 min",
    pillIcon: Clock,
  },
];

const imageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 1.07,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      x: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      scale: { duration: 6.2, ease: "easeOut" as const },
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    scale: 1.02,
    transition: {
      duration: 0.45,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

const contentContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const contentItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const HeroSlider = () => {
  const [[currentSlide, direction], setSlideState] = useState<[number, number]>([
    0, 1,
  ]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const goToSlide = useCallback(
    (nextIndex: number, explicitDirection?: number) => {
      setSlideState(([prev]) => {
        const normalized = (nextIndex + slides.length) % slides.length;
        if (normalized === prev) return [prev, explicitDirection ?? 1];
        const dir =
          explicitDirection !== undefined
            ? explicitDirection
            : normalized > prev
            ? 1
            : -1;
        return [normalized, dir];
      });
    },
    []
  );

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1, 1);
  }, [currentSlide, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentSlide - 1, -1);
  }, [currentSlide, goToSlide]);

  // Auto-advance timer (pauses on hover or manual pause)
  useEffect(() => {
    if (isPaused || isHovered) return;

    const timer = setTimeout(() => {
      goToSlide(currentSlide + 1, 1);
    }, AUTOPLAY_DURATION);

    return () => clearTimeout(timer);
  }, [currentSlide, isPaused, isHovered, goToSlide]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -60 || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 400) {
      handlePrev();
    }
  };

  const activeSlide = slides[currentSlide];
  const PillIcon = activeSlide.pillIcon;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured grocery offers"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }}
      tabIndex={0}
      className="mb-10 focus:outline-none"
    >
      {/* Main Hero Stage */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[#DDE7DE] bg-[#102218] shadow-[0_24px_60px_-24px_rgba(16,42,26,0.45)] dark:border-[#2E4635] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
          className="relative min-h-[470px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:min-h-[510px] lg:h-[540px]"
        >
          {/* Background Image Layer */}
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={activeSlide.id}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center sm:object-right"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Ambient Glow + Mood-Matched Overlays */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-colors duration-700 sm:hidden ${activeSlide.mobileOverlayClass}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 hidden transition-colors duration-700 sm:block ${activeSlide.overlayClass}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#237A45]/20 blur-3xl"
          />

          {/* Foreground Content Grid */}
          <div className="relative z-10 flex h-full min-h-[470px] flex-col justify-between p-6 sm:min-h-[510px] sm:p-10 lg:min-h-0 lg:p-14">
            {/* Top Row: Slide Badge & Floating Highlight Pill (Desktop) */}
            <div className="flex items-start justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`badge-${activeSlide.id}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] shadow-sm backdrop-blur-md ${activeSlide.badgeClass}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {activeSlide.badge}
                </motion.div>
              </AnimatePresence>

              {/* Floating Glass Feature Badge */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`pill-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/12 px-4 py-2.5 text-white shadow-lg backdrop-blur-md md:flex"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E69B32] text-white shadow-inner">
                    <PillIcon size={18} />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold tracking-wide text-white">
                      {activeSlide.pillTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/75">
                      {activeSlide.pillSub}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Middle Row: Hero Copy */}
            <div className="my-auto max-w-xl py-8 sm:py-10 lg:py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${activeSlide.id}`}
                  variants={contentContainer}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <motion.h1
                    variants={contentItem}
                    className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.35rem]"
                  >
                    <span className="block">{activeSlide.titleTop}</span>
                    <span className={`mt-1 block ${activeSlide.accentText}`}>
                      {activeSlide.titleAccent}
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={contentItem}
                    className="mt-5 max-w-md text-sm leading-7 text-[#E4EFE6]/90 sm:text-[15.5px]"
                  >
                    {activeSlide.description}
                  </motion.p>

                  {/* Buttons */}
                  <motion.div
                    variants={contentItem}
                    className="mt-8 flex flex-wrap items-center gap-3.5"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href={activeSlide.href}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-[#237A45] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(35,122,69,0.85)] transition-colors duration-300 hover:bg-[#E69B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B32]"
                      >
                        <FiShoppingBag size={17} />
                        {activeSlide.buttonText}
                        <FiArrowRight
                          size={17}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </motion.div>

                    <Link
                      href="#special-offers"
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-[#173D25]"
                    >
                      Explore Deals
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Row: Subtle Trust Strip + Slide Controls */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/12 pt-4">
              <div className="hidden items-center gap-5 text-xs font-medium text-white/80 sm:flex">
                <span className="inline-flex items-center gap-2">
                  <FiTruck className="text-[#8CE0A7]" size={15} />
                  Same-day delivery
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiShield className="text-[#F7C16B]" size={15} />
                  Secure SSLCommerz checkout
                </span>
              </div>

              {/* Controls: Counter + Play/Pause + Prev/Next */}
              <div className="ml-auto flex items-center gap-2.5">
                <span className="mr-1 font-mono text-xs font-semibold tracking-wider text-white/85">
                  <span className="text-base font-bold text-white">
                    {activeSlide.number}
                  </span>
                  <span className="mx-1 text-white/40">/</span>
                  <span className="text-white/60">0{slides.length}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:border-white/50 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isPaused ? <FiPlay size={15} /> : <FiPause size={15} />}
                </button>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#E69B32] hover:bg-[#E69B32] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B32]"
                >
                  <FiChevronLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#E69B32] hover:bg-[#E69B32] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B32]"
                >
                  <FiChevronRight size={19} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Click-to-Switch Slide Selector Cards */}
      <div
        role="tablist"
        aria-label="Choose a hero slide"
        className="relative z-20 mx-auto mt-4 grid max-w-5xl grid-cols-3 gap-2.5 sm:gap-4"
      >
        {slides.map((slide, index) => {
          const isActive = currentSlide === index;

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => goToSlide(index)}
              className={`group relative overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#237A45] sm:p-3 ${
                isActive
                  ? "border-[#237A45] bg-white shadow-[0_14px_30px_-14px_rgba(35,122,69,0.38)] dark:border-[#6ECB90] dark:bg-[#192A1E]"
                  : "border-[#E3EBE4] bg-white/75 hover:-translate-y-0.5 hover:border-[#237A45]/45 hover:bg-white hover:shadow-md dark:border-[#2B4031] dark:bg-[#152219]/80 dark:hover:border-[#6ECB90]/40 dark:hover:bg-[#192A1E]"
              }`}
            >
              {/* Animated Auto-Advance Progress Line */}
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-transparent">
                {isActive && (
                  <motion.div
                    key={`progress-${slide.id}-${isPaused}-${isHovered}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused || isHovered ? 0 : 1 }}
                    transition={
                      isPaused || isHovered
                        ? { duration: 0.2 }
                        : {
                            duration: AUTOPLAY_DURATION / 1000,
                            ease: "linear",
                          }
                    }
                    className="h-full origin-left bg-gradient-to-r from-[#237A45] to-[#E69B32]"
                  />
                )}
              </div>

              <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
                {/* Thumbnail Preview */}
                <div
                  className={`relative h-11 w-full overflow-hidden rounded-xl sm:h-14 sm:w-16 sm:shrink-0 ${
                    isActive
                      ? "ring-2 ring-[#237A45]/30 dark:ring-[#7CD49B]/30"
                      : "opacity-85 transition-opacity group-hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.shortTitle}
                    fill
                    sizes="96px"
                    className="object-cover object-right transition-transform duration-500 group-hover:scale-110"
                  />
                  <span
                    className={`absolute left-1.5 top-1.5 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none ${
                      isActive
                        ? "bg-[#E69B32] text-white"
                        : "bg-black/55 text-white/90"
                    }`}
                  >
                    {slide.number}
                  </span>
                </div>

                {/* Label */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`truncate text-xs font-bold sm:text-sm ${
                        isActive
                          ? "text-[#174D2D] dark:text-[#8CE0A7]"
                          : "text-[#263D2F] group-hover:text-[#237A45] dark:text-gray-200 dark:group-hover:text-[#8CE0A7]"
                      }`}
                    >
                      {slide.shortTitle}
                    </p>
                    <span
                      className={`hidden h-2 w-2 shrink-0 rounded-full transition-colors sm:inline-block ${
                        isActive
                          ? "bg-[#E69B32]"
                          : "bg-[#D5E0D7] group-hover:bg-[#237A45]/50 dark:bg-[#2E4635]"
                      }`}
                    />
                  </div>
                  <p className="mt-0.5 hidden truncate text-[11.5px] text-[#667368] dark:text-gray-400 sm:block">
                    {slide.shortSubtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default HeroSlider;

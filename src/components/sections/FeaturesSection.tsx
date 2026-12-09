"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  HiOutlineCog,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineRefresh,
} from "react-icons/hi";
import { PANEL_FEATURES } from "@/data/landingData";
import type { FeatureItem } from "@/types/landing";

const FEATURE_ICON_MAP: Record<
  FeatureItem["iconName"],
  {
    Icon: React.FC<{ className?: string }>;
    badgeBg: string;
    iconColor: string;
  }
> = {
  api: {
    Icon: HiOutlineCog,
    badgeBg: "from-[#1E3A5F] to-[#13253D] border-[#38BDF8]/35",
    iconColor: "text-[#38BDF8]",
  },
  massOrder: {
    Icon: HiOutlineClipboardList,
    badgeBg: "from-[#1E3B2C] to-[#11241B] border-[#34D399]/35",
    iconColor: "text-[#34D399]",
  },
  dripFeed: {
    Icon: HiOutlineClock,
    badgeBg: "from-[#4A210B] to-[#271005] border-[#FF7A2F]/45",
    iconColor: "text-[#FF7A2F]",
  },
  instant: {
    Icon: HiOutlineLightningBolt,
    badgeBg: "from-[#4A210B] to-[#271005] border-[#FF7A2F]/45",
    iconColor: "text-[#FF7A2F]",
  },
  refill: {
    Icon: HiOutlineRefresh,
    badgeBg: "from-[#1E3A5F] to-[#13253D] border-[#38BDF8]/35",
    iconColor: "text-[#38BDF8]",
  },
  support: {
    Icon: HiOutlineShieldCheck,
    badgeBg: "from-[#1E3B2C] to-[#11241B] border-[#34D399]/35",
    iconColor: "text-[#34D399]",
  },
};

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

const CARDS_PER_PAGE = 3;

export const FeaturesSection: React.FC = () => {
  const totalPages = Math.max(1, Math.ceil(PANEL_FEATURES.length / CARDS_PER_PAGE));
  const [activePage, setActivePage] = useState(0);

  const visibleFeatures = PANEL_FEATURES.slice(
    activePage * CARDS_PER_PAGE,
    activePage * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const handlePrev = () => {
    setActivePage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setActivePage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section
      id="features"
      aria-label="Key Features of Our SMM Panel"
      className="relative overflow-hidden bg-[#070504] py-16 sm:py-24"
    >
      {/* Side & Center Ambient Warm Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-28 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[#C2410C]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-28 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[#C2410C]/25 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkles + Badge + Title + Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div
            aria-hidden="true"
            className="mb-3 flex items-center justify-center gap-2.5"
          >
            {TOP_SPARKLES.map((star, idx) => (
              <motion.svg
                key={idx}
                viewBox="0 0 24 24"
                fill="#D96B27"
                animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: star.delay,
                  ease: "easeInOut",
                }}
                className={star.size}
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </motion.svg>
            ))}
          </div>

          <span className="inline-block rounded-md border border-white/10 bg-[#181310] px-3 py-1 text-[11px] font-medium text-zinc-300">
            Key Features
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]">
            Key Features of{" "}
            <span className="text-[#FF6B1A]">Our SMM Panel</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
            From API integration to drip-feed control, every feature in our SMM
            panel is built to give resellers, creators, and agencies full
            control over how their orders run.
          </p>
        </motion.div>

        {/* 3 Feature Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {visibleFeatures.map((feature, index) => {
              const iconConfig = FEATURE_ICON_MAP[feature.iconName];
              const IconComponent = iconConfig.Icon;
              const isFirstCard = index === 0;

              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className={`group relative flex min-h-[290px] flex-col rounded-2xl bg-[#14100E]/95 p-6 sm:p-7 transition-all duration-300 ${
                    isFirstCard
                      ? "border border-[#FF6B1A]/75 shadow-[0_0_24px_rgba(255,107,26,0.14)]"
                      : "border border-white/[0.08] hover:border-[#FF6B1A]/50"
                  }`}
                >
                  {/* Top-Left Icon Badge */}
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${iconConfig.badgeBg} shadow-inner transition-transform duration-300 group-hover:scale-105`}
                  >
                    <IconComponent className={`h-6 w-6 ${iconConfig.iconColor}`} />
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-base font-bold tracking-tight text-[#FF6B1A]">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="mt-2.5 text-xs leading-[1.68] text-zinc-300">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Carousel Controls: <  [Active Orange Pill]  > */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous features"
            className="flex h-6 w-6 items-center justify-center rounded text-zinc-400 transition-colors hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, pageIdx) => {
              const isCurrent = pageIdx === activePage;
              return (
                <button
                  key={pageIdx}
                  type="button"
                  onClick={() => setActivePage(pageIdx)}
                  aria-label={`Feature page ${pageIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-5 bg-[#FF6B1A]"
                      : "w-2 bg-zinc-600 hover:bg-zinc-400"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next features"
            className="flex h-6 w-6 items-center justify-center rounded text-zinc-400 transition-colors hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  FcSettings,
  FcList,
  FcClock,
  FcFlashOn,
  FcRefresh,
  FcApproval,
} from "react-icons/fc";
import { PANEL_FEATURES } from "@/data/landingData";
import type { FeatureItem } from "@/types/landing";

type FeatureIconKey = NonNullable<FeatureItem["iconName"]>;

const FEATURE_ICON_MAP: Record<
  FeatureIconKey,
  {
    Icon: React.FC<{ className?: string }>;
    darkTileClass: string;
    lightTileClass: string;
  }
> = {
  api: {
    Icon: FcSettings,
    darkTileClass: "border-[#8A481E]/60 bg-[#231914]",
    lightTileClass: "border-[#E6C9B3] bg-[#FAF6F1]",
  },
  massOrder: {
    Icon: FcList,
    darkTileClass: "border-white/15 bg-[#2A2624]",
    lightTileClass: "border-[#E6C9B3] bg-[#F5EDE4]",
  },
  dripFeed: {
    Icon: FcClock,
    darkTileClass: "border-[#8A481E]/55 bg-[#241B15]",
    lightTileClass: "border-[#E6C9B3] bg-[#FAF6F1]",
  },
  instant: {
    Icon: FcFlashOn,
    darkTileClass: "border-[#8A481E]/60 bg-[#231914]",
    lightTileClass: "border-[#E6C9B3] bg-[#FAF6F1]",
  },
  refill: {
    Icon: FcRefresh,
    darkTileClass: "border-white/15 bg-[#2A2624]",
    lightTileClass: "border-[#E6C9B3] bg-[#F5EDE4]",
  },
  support: {
    Icon: FcApproval,
    darkTileClass: "border-[#8A481E]/55 bg-[#241B15]",
    lightTileClass: "border-[#E6C9B3] bg-[#FAF6F1]",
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
  const totalPages = Math.max(
    1,
    Math.ceil(PANEL_FEATURES.length / CARDS_PER_PAGE)
  );
  const [activePage, setActivePage] = useState(0);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(
        document.documentElement.getAttribute("data-theme") === "light"
      );
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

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
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Warm Ambient Side Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -left-24 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#B45309]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-24 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#B45309]/25 blur-[130px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/10 blur-[125px]"
        />
      )}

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
                fill={isLight ? "#EA580C" : "#D96B27"}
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

          <span
            className={`inline-block rounded-md border px-3 py-1 text-[11px] font-medium ${
              isLight
                ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                : "border-white/10 bg-[#181310] text-zinc-300"
            }`}
          >
            Key Features
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Key Features of{" "}
            <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
              Our SMM Panel
            </span>
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl text-xs leading-relaxed sm:text-[13px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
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
              const iconConfig =
                (feature.iconName
                  ? FEATURE_ICON_MAP[feature.iconName]
                  : undefined) ?? FEATURE_ICON_MAP.api;
              const IconComponent = iconConfig.Icon;
              const isHighlighted = index === 0;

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
                  className={`group relative flex min-h-[295px] flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                    isLight
                      ? isHighlighted
                        ? "border border-[#FF6B1A]/75 bg-white shadow-[0_14px_30px_rgba(234,88,12,0.11)]"
                        : "border border-[#E6C9B3] bg-white shadow-[0_10px_24px_rgba(24,19,16,0.05)] hover:border-[#FF6B1A]/65"
                      : isHighlighted
                        ? "border border-[#9A4E22] bg-[#181412] shadow-[0_0_24px_rgba(217,107,39,0.12)]"
                        : "border border-white/[0.08] bg-[#181412] hover:border-[#9A4E22]/70"
                  }`}
                >
                  {/* Top-Left Icon Tile */}
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isLight ? iconConfig.lightTileClass : iconConfig.darkTileClass
                    }`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Feature Title */}
                  <h3
                    className={`text-base font-bold tracking-tight ${
                      isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p
                    className={`mt-2.5 text-xs leading-[1.68] ${
                      isLight ? "text-[#4A3F37]" : "text-zinc-300"
                    }`}
                  >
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
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors cursor-pointer ${
              isLight
                ? "text-[#6B5D52] hover:text-[#181310]"
                : "text-zinc-400 hover:text-white"
            }`}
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
                  aria-current={isCurrent ? "page" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-5 bg-[#FF6B1A]"
                      : isLight
                        ? "w-2 bg-[#D6BEAA] hover:bg-[#A68E7B]"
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
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors cursor-pointer ${
              isLight
                ? "text-[#6B5D52] hover:text-[#181310]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
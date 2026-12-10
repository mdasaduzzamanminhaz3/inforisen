"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PLATFORM_TABS } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";

const MotionImage = motion.create(Image);

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.3 },
  { size: "h-4 w-4", delay: 0.6 },
  { size: "h-2.5 w-2.5", delay: 0.9 },
  { size: "h-2 w-2", delay: 1.2 },
];

export const ServicesSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(PLATFORM_TABS[0].id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeTab =
    PLATFORM_TABS.find((tab) => tab.id === selectedId) ?? PLATFORM_TABS[0];

  const handleImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="services"
      aria-label="SMM Panel Services"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] py-16 sm:py-24"
    >
      {/* Top & Side Warm Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[#C2410C]/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkle Row + Badge + Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          {/* Decorative Orange Stars Row */}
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
            SMM Panel Services
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]">
            Our Affordable SMM Panel Services for Your Brand Success
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-[13.5px]">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and drive
            conversions without overspending on social media marketing.
          </p>
        </motion.div>

        {/* Platform Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {PLATFORM_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedId(tab.id)}
                className={`group inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "btn-orange-glow scale-[1.02] text-white"
                    : "border border-white/[0.08] bg-[#15110E] text-zinc-200 hover:border-[#FF6B1A]/45 hover:bg-[#1E1611] hover:text-white"
                }`}
              >
                <span
                  style={{ backgroundColor: tab.brandColor }}
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold ${
                    tab.brandColor === "#FFFFFF" ? "text-black" : "text-white"
                  }`}
                >
                  {tab.badgeText}
                </span>
                <span>{tab.name}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Main Showcase Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 overflow-hidden rounded-2xl border border-[#FF6B1A]/20 bg-[#120E0B]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:p-10"
        >
          {/* Subtle Warm Inner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-96 rounded-full bg-[#EA580C]/20 blur-3xl"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Visual Collage Using User's Downloaded Images */}
              <div className="relative mx-auto flex h-[310px] w-full max-w-[440px] items-center justify-center sm:h-[340px] lg:col-span-6">
                {/* Warm Orange Podium / Glow Under Woman */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-[34%] h-32 w-44 rounded-t-2xl bg-gradient-to-t from-[#EA580C]/60 to-[#F97316]/25 blur-[2px]"
                />

                {/* Top-Left: love */}
                {!imgErrors.love && (
                  <MotionImage
                    src="/images/love.png"
                    alt="Engagement love icon"
                    width={80}
                    height={80}
                    sizes="(max-width: 640px) 64px, 80px"
                    onError={() => handleImgError("love")}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute top-4 left-6 z-20 h-16 w-16 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] sm:left-10 sm:h-20 sm:w-20"
                  />
                )}

                {/* Bottom-Left: arrow (Target & Arrow) */}
                {!imgErrors.arrow && (
                  <MotionImage
                    src="/images/arrow.png"
                    alt="Targeted reach arrow"
                    width={128}
                    height={128}
                    sizes="(max-width: 640px) 112px, 128px"
                    onError={() => handleImgError("arrow")}
                    animate={{ y: [0, 5, 0] }}
                    transition={{
                      duration: 3.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute bottom-1 left-2 z-20 h-28 w-28 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] sm:left-4 sm:h-32 sm:w-32"
                  />
                )}

                {/* Top/Right Back: facebook-1 */}
                {!imgErrors["facebook-1"] && (
                  <MotionImage
                    src="/images/facebook-1.png"
                    alt={`${activeTab.name} social emblem`}
                    width={112}
                    height={112}
                    sizes="(max-width: 640px) 96px, 112px"
                    onError={() => handleImgError("facebook-1")}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute top-3 right-6 z-10 h-24 w-24 object-contain opacity-95 drop-shadow-[0_16px_28px_rgba(0,0,0,0.7)] sm:right-10 sm:h-28 sm:w-28"
                  />
                )}

                {/* Bottom-Right: roket */}
                {!imgErrors.roket && (
                  <MotionImage
                    src="/images/roket.png"
                    alt="Fast growth rocket"
                    width={112}
                    height={112}
                    sizes="(max-width: 640px) 96px, 112px"
                    onError={() => handleImgError("roket")}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute right-6 bottom-2 z-20 h-24 w-24 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] sm:right-10 sm:h-28 sm:w-28"
                  />
                )}

                {/* Center Foreground: services-women */}
                {!imgErrors["services-women"] ? (
                  <Image
                    src="/images/services-women.png"
                    alt="SMM specialist with laptop"
                    width={230}
                    height={340}
                    sizes="230px"
                    onError={() => handleImgError("services-women")}
                    className="relative z-10 h-full w-auto max-w-[230px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
                  />
                ) : (
                  <div className="relative z-10 flex h-60 w-52 flex-col items-center justify-center rounded-2xl border border-dashed border-[#FF6B1A]/35 bg-[#19120E] p-4 text-center text-xs text-zinc-400">
                    Place{" "}
                    <code className="text-zinc-200">
                      public/images/services-women.png
                    </code>
                  </div>
                )}
              </div>

              {/* Right Content Block */}
              <div className="text-left lg:col-span-6">
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {activeTab.title}
                </h3>

                <p className="mt-3.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {activeTab.description}
                </p>

                <div className="mt-6">
                  <GlowButton
                    variant="primary"
                    href="#how-it-works"
                    className="rounded-lg px-4 py-2.5 text-xs font-semibold"
                  >
                    <span>{activeTab.ctaText}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </GlowButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex justify-center"
        >
          <GlowButton
            variant="primary"
            href="#features"
            className="rounded-lg px-5 py-2.5 text-xs font-semibold"
          >
            <span>View More Services &amp; Prices</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
};
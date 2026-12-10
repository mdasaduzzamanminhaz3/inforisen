"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PLATFORM_TABS } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";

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

  const activeTab =
    PLATFORM_TABS.find((tab) => tab.id === selectedId) ?? PLATFORM_TABS[0];

  const handleImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="services"
      aria-label="SMM Panel Services"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top & Side Warm Glows */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-28 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full blur-[120px] ${
          isLight ? "bg-[#FF6B1A]/12" : "bg-[#C2410C]/20"
        }`}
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
            SMM Panel Services
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Our Affordable SMM Panel Services for Your Brand Success
          </h2>

          <p
            className={`mt-3 text-xs leading-relaxed sm:text-[13.5px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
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
                    : isLight
                      ? "border border-[#E6C9B3] bg-white text-[#2C241E] hover:border-[#FF6B1A]/60 hover:bg-[#F5EDE4] hover:text-[#181310] shadow-2xs"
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
          className={`relative mt-8 overflow-hidden rounded-2xl border p-6 sm:p-10 transition-colors duration-300 ${
            isLight
              ? "border-[#E6C9B3] bg-[#FFFDFB]/95 shadow-[0_18px_45px_rgba(24,19,16,0.07)]"
              : "border-[#FF6B1A]/20 bg-[#120E0B]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
          }`}
        >
          {/* Subtle Warm Inner Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-24 left-1/3 h-64 w-96 rounded-full blur-3xl ${
              isLight ? "bg-[#FF6B1A]/12" : "bg-[#EA580C]/20"
            }`}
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
              {/* Left Visual Collage Positioned to Match Reference */}
              <div className="relative mx-auto flex h-[300px] w-full max-w-[420px] items-end justify-center sm:h-[330px] lg:col-span-6">
                {/* Warm Orange Panel Behind Woman */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 h-44 w-52 -translate-x-[45%] rounded-2xl bg-gradient-to-b from-[#FF7A1A] via-[#EA580C] to-[#C2410C] sm:h-52 sm:w-60"
                />

                {/* Top-Left: love */}
                {!imgErrors.love && (
                  <Image
                    src="/images/love.png"
                    alt="Engagement love icon"
                    width={96}
                    height={96}
                    sizes="(max-width: 640px) 76px, 96px"
                    onError={() => handleImgError("love")}
                    className="pointer-events-none absolute top-10 left-5 z-20 h-20 w-20 -rotate-12 object-contain sm:top-9 sm:left-8 sm:h-24 sm:w-24"
                  />
                )}

                {/* Top-Right: facebook */}
                {!imgErrors["facebook-1"] && (
                  <Image
                    src="/images/facebook-1.png"
                    alt={`${activeTab.name} social emblem`}
                    width={136}
                    height={136}
                    sizes="(max-width: 640px) 108px, 136px"
                    onError={() => handleImgError("facebook-1")}
                    className="pointer-events-none absolute top-0 right-3 z-10 h-28 w-28 object-contain sm:top-0 sm:right-5 sm:h-34 sm:w-34"
                  />
                )}

                {/* Bottom-Left: arrow */}
                {!imgErrors.arrow && (
                  <Image
                    src="/images/arrow.png"
                    alt="Targeted reach arrow"
                    width={148}
                    height={148}
                    sizes="(max-width: 640px) 118px, 148px"
                    onError={() => handleImgError("arrow")}
                    className="pointer-events-none absolute bottom-0 left-1 z-20 h-30 w-30 object-contain sm:bottom-0 sm:left-2 sm:h-36 sm:w-36"
                  />
                )}

                {/* Bottom-Right: roket */}
                {!imgErrors.roket && (
                  <Image
                    src="/images/roket.png"
                    alt="Fast growth rocket"
                    width={116}
                    height={116}
                    sizes="(max-width: 640px) 92px, 116px"
                    onError={() => handleImgError("roket")}
                    className="pointer-events-none absolute right-4 bottom-0 z-20 h-24 w-24 object-contain sm:right-6 sm:h-30 sm:w-30"
                  />
                )}

                {/* Center Foreground: services-women */}
                {!imgErrors["services-women"] ? (
                  <Image
                    src="/images/services-women.png"
                    alt="SMM specialist with laptop"
                    width={250}
                    height={330}
                    sizes="(max-width: 640px) 215px, 250px"
                    onError={() => handleImgError("services-women")}
                    className="relative z-10 h-full w-auto max-w-[215px] object-contain object-bottom sm:max-w-[250px]"
                  />
                ) : (
                  <div
                    className={`relative z-10 mb-6 flex h-60 w-52 flex-col items-center justify-center rounded-2xl border border-dashed p-4 text-center text-xs ${
                      isLight
                        ? "border-[#E05309]/40 bg-white text-[#4A3F37]"
                        : "border-[#FF6B1A]/35 bg-[#19120E] text-zinc-400"
                    }`}
                  >
                    Place{" "}
                    <code
                      className={isLight ? "text-[#181310]" : "text-zinc-200"}
                    >
                      public/images/services-women.png
                    </code>
                  </div>
                )}
              </div>

              {/* Right Content Block */}
              <div className="text-left lg:col-span-6">
                <h3
                  className={`text-xl font-bold tracking-tight sm:text-2xl ${
                    isLight ? "text-[#181310]" : "text-white"
                  }`}
                >
                  {activeTab.title}
                </h3>

                <p
                  className={`mt-3.5 text-xs leading-relaxed sm:text-sm ${
                    isLight ? "text-[#4A3F37]" : "text-zinc-300"
                  }`}
                >
                  {activeTab.description}
                </p>

                <div className="mt-6">
                  <GlowButton
                    variant="primary"
                    href="#how-it-works"
                    className="rounded-lg px-4 py-2.5 text-xs font-semibold text-white"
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
            className="rounded-lg px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>View More Services &amp; Prices</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
};
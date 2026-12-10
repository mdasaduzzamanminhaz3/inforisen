"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

const HEADER_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const StorySection: React.FC = () => {
  const [coinError, setCoinError] = useState(false);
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

  return (
    <section
      id="about-story"
      aria-label="The Story Behind Inforisen"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top-Right & Left Ambient Warm Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-[8%] h-[360px] w-[360px] rounded-full bg-[#C2410C]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 -left-24 h-[280px] w-[280px] rounded-full bg-[#9A3412]/20 blur-[120px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-[10%] h-[320px] w-[340px] rounded-full bg-[#FF6B1A]/12 blur-[125px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Sparkles, Badge, Story Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-left lg:col-span-6"
          >
            {/* Top Sparkles Row */}
            <div aria-hidden="true" className="mb-3 flex items-center gap-2">
              {HEADER_SPARKLES.map((star, idx) => (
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

            {/* Eyebrow Pill */}
            <span
              className={`inline-block rounded-md border px-3 py-1 text-[11px] font-medium ${
                isLight
                  ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                  : "border-white/10 bg-[#181310] text-zinc-300"
              }`}
            >
              SMM Panel Services Provider
            </span>

            {/* Headline */}
            <h2
              className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
                isLight ? "text-[#181310]" : "text-white"
              }`}
            >
              The Story Behind{" "}
              <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
                Inforisen
              </span>
            </h2>

            {/* Story Paragraphs */}
            <div
              className={`mt-4 max-w-lg space-y-3.5 text-xs leading-[1.7] sm:text-[13px] ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-6">
              <GlowButton
                variant="primary"
                href="#home"
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                <Lock className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                <span>Sign Up for Free</span>
              </GlowButton>
            </div>
          </motion.div>

          {/* Right Column: Concentric Orange Rings, Grid & bitCoin Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center py-6 lg:col-span-6"
          >
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[410px] sm:w-[410px]">
              {/* Subtle Architectural Grid Under Rings */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-6 [background-size:28px_28px] [mask-image:radial-gradient(circle,black_45%,transparent_75%)] ${
                  isLight
                    ? "bg-[linear-gradient(to_right,rgba(24,19,16,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,19,16,0.12)_1px,transparent_1px)] opacity-25"
                    : "bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] opacity-15"
                }`}
              />

              {/* Concentric Orange Rings */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute h-[310px] w-[310px] rounded-full border sm:h-[430px] sm:w-[430px] ${
                  isLight ? "border-[#EA580C]/25" : "border-[#EA580C]/20"
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute h-[250px] w-[250px] rounded-full border sm:h-[355px] sm:w-[355px] ${
                  isLight ? "border-[#EA580C]/35" : "border-[#EA580C]/30"
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute h-[195px] w-[195px] rounded-full border sm:h-[275px] sm:w-[275px] ${
                  isLight ? "border-[#EA580C]/45" : "border-[#EA580C]/40"
                }`}
              />

              {/* Top-Right Decorative Curved Arrow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 70"
                fill="none"
                className={`pointer-events-none absolute -top-2 right-4 h-12 w-14 ${
                  isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
                }`}
              >
                <path
                  d="M72 10C54 8 38 18 32 34C28 45 20 50 10 47"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M16 42L9 47.5L15.5 54"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Bottom-Left Decorative Curved Arrow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 90 65"
                fill="none"
                className={`pointer-events-none absolute bottom-1 left-2 h-11 w-16 ${
                  isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
                }`}
              >
                <path
                  d="M10 52C22 60 36 56 42 42C47 30 58 24 76 26"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M70 20L77 26.2L69.5 32.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Center bitCoin Image */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 flex h-44 w-44 items-center justify-center rounded-full sm:h-52 sm:w-52"
              >
                {!coinError ? (
                  <Image
                    src="/images/bitCoin1.png"
                    alt="Inforisen coin emblem"
                    width={208}
                    height={208}
                    sizes="(max-width: 640px) 176px, 208px"
                    onError={() => setCoinError(true)}
                    className={`h-full w-full rounded-full object-contain ${
                      isLight
                        ? "drop-shadow-[0_14px_26px_rgba(234,88,12,0.28)]"
                        : "drop-shadow-[0_0_32px_rgba(255,107,26,0.45)]"
                    }`}
                  />
                ) : (
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#FF6B1A] text-6xl font-extrabold text-white shadow-[0_0_30px_rgba(255,107,26,0.45)]">
                    ₿
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
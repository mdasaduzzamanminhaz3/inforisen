"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  FcRating,
  FcComboChart,
  FcFlashOn,
  FcCurrencyExchange,
  FcPaid,
  FcAlarmClock,
  FcPhoneAndroid,
  FcDonate,
  FcGlobe,
} from "react-icons/fc";
import { ADVANTAGES_DATA } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";
import type { AdvantageItem } from "@/types/landing";

type AdvantageIconKey = NonNullable<AdvantageItem["iconKey"]>;

const ADVANTAGE_ICON_MAP: Record<
  AdvantageIconKey,
  React.FC<{ className?: string }>
> = {
  star: FcRating,
  chart: FcComboChart,
  rocket: FcFlashOn,
  moneyBag: FcCurrencyExchange,
  wallet: FcPaid,
  clock: FcAlarmClock,
  phone: FcPhoneAndroid,
  coin: FcDonate,
  globe: FcGlobe,
};

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const AdvantagesSection: React.FC = () => {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(document.documentElement.getAttribute("data-theme") === "light");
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
      id="advantages"
      aria-label="Advantages of Using Our Top SMM Panels Services"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Warm Ambient Side & Center Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -left-24 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#B45309]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-24 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#B45309]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 left-1/2 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-[#C2410C]/15 blur-[140px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-28 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/10 blur-[120px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkles + Badge + Heading + Subtext */}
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
            The key Power
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Advantages of Using{" "}
            <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
              Our Top SMM Panels
            </span>{" "}
            Services
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl text-xs leading-relaxed sm:text-[13px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            Every order you place on our premium SMM panel comes backed by
            quality delivery, competitive pricing, and support that keeps your
            campaigns running without interruption.
          </p>
        </motion.div>

        {/* Warm Bronze Framed Outer Container + 3x3 Grid */}
        <div
          className={`mt-11 rounded-3xl border p-4 sm:p-7 ${
            isLight
              ? "border-[#E8CCB7] bg-[#F4ECE3]/85 shadow-[0_14px_40px_rgba(24,19,16,0.05)]"
              : "border-[#8A461C]/50 bg-gradient-to-b from-[#2B1609]/55 via-[#1C0E06]/45 to-[#120904]/55 shadow-[0_0_60px_rgba(180,83,9,0.12)]"
          }`}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {ADVANTAGES_DATA.map((item, index) => {
              const IconComponent =
                (item.iconKey ? ADVANTAGE_ICON_MAP[item.iconKey] : undefined) ??
                FcRating;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className={`group relative flex min-h-[275px] flex-col rounded-2xl border p-6 transition-all duration-300 ${
                    isLight
                      ? "border-[#EAD3C2] bg-white hover:border-[#FF6B1A]/60 hover:shadow-[0_14px_28px_rgba(24,19,16,0.08)]"
                      : "border-[#8A461C]/40 bg-gradient-to-b from-[#17110D] via-[#110C09] to-[#0B0705] hover:border-[#FF6B1A]/70 hover:shadow-[0_12px_30px_rgba(255,107,26,0.08)]"
                  }`}
                >
                  {/* Top-Left Icon Tile */}
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isLight
                        ? "border-[#EAD3C2] bg-[#FAF6F1] group-hover:border-[#FF6B1A]/40"
                        : "border-white/10 bg-[#1F1813] shadow-inner group-hover:border-[#FF6B1A]/30"
                    }`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Card Title */}
                  <h3
                    className={`text-[15px] font-bold leading-snug tracking-tight ${
                      isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    className={`mt-2.5 text-[11.5px] leading-[1.68] sm:text-xs ${
                      isLight ? "text-[#4A3F37]" : "text-zinc-300"
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex justify-center"
        >
          <GlowButton
            variant="primary"
            href="#hero"
            className="rounded-lg px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>Buy Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
};
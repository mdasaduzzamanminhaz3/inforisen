"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  HiOutlineUserGroup,
  HiOutlineCog,
  HiOutlineUsers,
  HiOutlineClipboardCheck,
  HiOutlineCube,
  HiOutlineTicket,
} from "react-icons/hi";
import { STATS_DATA } from "@/data/landingData";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GlowButton } from "@/components/ui/GlowButton";
import type { StatItem } from "@/types/landing";

type StatIconKey = NonNullable<StatItem["iconName"]>;

const ICON_MAP: Record<StatIconKey, React.FC<{ className?: string }>> = {
  users: HiOutlineUserGroup,
  settings: HiOutlineCog,
  userCheck: HiOutlineUsers,
  clipboard: HiOutlineClipboardCheck,
  package: HiOutlineCube,
  ticket: HiOutlineTicket,
};

const SPARKLES = [
  { className: "top-14 left-[13%] h-3.5 w-3.5 opacity-60", delay: 0 },
  { className: "top-4 left-[52%] h-2.5 w-2.5 opacity-65", delay: 0.4 },
  { className: "top-28 left-[24%] h-7 w-7 opacity-85", delay: 0.8 },
  { className: "top-16 left-[38%] h-4 w-4 opacity-55", delay: 1.1 },
  { className: "top-8 right-[6%] h-3 w-3 opacity-60", delay: 0.6 },
  { className: "top-14 right-[25%] h-2.5 w-2.5 opacity-55", delay: 1.4 },
  { className: "top-20 left-[59%] h-3.5 w-3.5 opacity-65", delay: 0.3 },
];

export const StatsSection: React.FC = () => {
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

  const topFourStats = STATS_DATA.slice(0, 4);
  const bottomTwoStats = STATS_DATA.slice(4, 6);

  const renderStatCard = (stat: StatItem, index: number) => {
    const IconComponent =
      (stat.iconName ? ICON_MAP[stat.iconName] : undefined) ??
      HiOutlineUserGroup;

    return (
      <motion.div
        key={stat.id}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.45,
          delay: index * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -3 }}
        className={`group relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border px-5 py-6 text-center transition-all duration-300 ${
          isLight
            ? "border-[#E6C9B3] bg-white shadow-[0_12px_28px_rgba(24,19,16,0.06)] hover:border-[#FF6B1A]/65"
            : "border-white/[0.08] bg-[#14100E] hover:border-[#FF6B1A]/45"
        }`}
      >
        {/* Bottom-Left & Bottom-Right Orange Corner Glows */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-8 -left-8 h-24 w-28 rounded-full blur-xl transition-opacity duration-300 group-hover:opacity-90 ${
            isLight ? "bg-[#FF6B1A]/15" : "bg-[#EA580C]/45"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-8 -right-8 h-24 w-28 rounded-full blur-xl transition-opacity duration-300 group-hover:opacity-90 ${
            isLight ? "bg-[#FF6B1A]/15" : "bg-[#EA580C]/45"
          }`}
        />

        {/* Top Centered React Icon */}
        <div
          className={`relative z-10 mb-2.5 flex h-9 w-9 items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
            isLight ? "text-[#E05309]" : "text-[#FF7A2F]"
          }`}
        >
          <IconComponent className="h-7 w-7" aria-hidden="true" />
        </div>

        {/* Stat Label */}
        <span
          className={`relative z-10 text-[12px] font-medium ${
            isLight ? "text-[#2C241E]" : "text-zinc-200"
          }`}
        >
          {stat.label}
        </span>

        {/* Stat Number */}
        <div
          className={`relative z-10 mt-1 text-[23px] font-extrabold tracking-tight sm:text-[25px] ${
            isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
          }`}
        >
          <AnimatedCounter value={stat.value} format={stat.format} />
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="story"
      aria-label="Global Growth Platform & Statistics"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Left & Right Side Warm Ambient Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] -left-24 h-[360px] w-[360px] rounded-full bg-[#C2410C]/35 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] -right-24 h-[360px] w-[360px] rounded-full bg-[#C2410C]/35 blur-[110px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-32 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/10 blur-[125px]"
        />
      )}

      {/* Decorative 4-Point Orange Sparkle Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SPARKLES.map((star, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            fill={isLight ? "#EA580C" : "#C2410C"}
            animate={{ opacity: [0.35, 0.85, 0.35], scale: [0.95, 1.08, 0.95] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
            className={`absolute ${star.className}`}
          >
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
          </motion.svg>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Headline + Right Description & CTA */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span
              className={`inline-block rounded-md border px-3 py-1 text-[11px] font-medium ${
                isLight
                  ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                  : "border-white/10 bg-[#17120F] text-zinc-300"
              }`}
            >
              Global Leader in SMM
            </span>

            <p
              className={`mt-4 text-sm font-semibold sm:text-[15px] ${
                isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
              }`}
            >
              #1 Global Growth Platform
            </p>

            <h2
              className={`mt-2 max-w-lg text-2xl font-bold leading-[1.24] tracking-tight sm:text-3xl lg:text-[32px] ${
                isLight ? "text-[#181310]" : "text-white"
              }`}
            >
              Join us today, and let&apos;s take your social media expertise to
              the next level!
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p
              className={`max-w-md text-[13px] leading-relaxed sm:text-sm ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>

            <div className="mt-5">
              <GlowButton
                variant="primary"
                href="#faq"
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </GlowButton>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards Grid: 4 Top + 2 Centered Bottom */}
        <div className="mt-14 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topFourStats.map((stat, idx) => renderStatCard(stat, idx))}
          </div>

          <div className="mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-[calc(50%-0.5rem)]">
            {bottomTwoStats.map((stat, idx) => renderStatCard(stat, idx + 4))}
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
            href="#services"
            className="rounded-lg px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>Starting Prices</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
};
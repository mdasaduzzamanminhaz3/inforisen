"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { COUNTRY_PANELS_DATA } from "@/data/landingData";
import type { CountryPanelItem } from "@/types/landing";

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

const SUMMARY_FLAGS: Array<{
  key: NonNullable<CountryPanelItem["countryKey"]>;
  label: string;
  src: string;
}> = [
  { key: "usa", label: "United States", src: "/images/usa.png" },
  { key: "india", label: "India", src: "/images/india.png" },
  { key: "bangladesh", label: "Bangladesh", src: "/images/bangladesh.png" },
  { key: "england", label: "United Kingdom", src: "/images/england.png" },
];

export const CountryPanelsSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [flagErrors, setFlagErrors] = useState<Record<string, boolean>>({});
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

  const usaItem = COUNTRY_PANELS_DATA.find((d) => d.countryKey === "usa");
  const indiaItem = COUNTRY_PANELS_DATA.find((d) => d.countryKey === "india");
  const bdItem = COUNTRY_PANELS_DATA.find((d) => d.countryKey === "bangladesh");
  const ukItem = COUNTRY_PANELS_DATA.find((d) => d.countryKey === "england");

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    restDelta: 0.001,
  });

  const handleFlagError = (key: string) => {
    setFlagErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="country-panels"
      aria-label="Best SMM Panel Provider By Countries"
      className={`relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top & Side Warm Ambient Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[760px] -translate-x-1/2 rounded-full bg-[#B45309]/18 blur-[135px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-44 -left-24 h-[380px] w-[380px] rounded-full bg-[#B45309]/22 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-32 -right-24 h-[320px] w-[320px] rounded-full bg-[#C2410C]/14 blur-[130px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[300px] w-[680px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/10 blur-[125px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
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
            SMM Panel Provider
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Best SMM Panel Provider{" "}
            <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
              By Countries
            </span>
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl text-xs leading-relaxed sm:text-[13px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            The best SMM panel provider by country varies based on specific
            needs and preferences, but several stand out in key regions
          </p>
        </motion.div>

        {/* Staggered Timeline Diagram */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-16">
          {/* Desktop Vertical Center Line with Scroll Fill */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-[92px] bottom-[84px] left-1/2 hidden w-[1.5px] -translate-x-1/2 md:block ${
              isLight ? "bg-[#E2C2AA]" : "bg-[#7C3A12]/45"
            }`}
          >
            <motion.div
              style={{ scaleY: smoothLineProgress, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-[#FF6B1A] via-[#EA580C] to-[#F97316]"
            />
          </div>

          {/* Desktop 2-Column Staggered Layout */}
          <div className="hidden md:grid md:grid-cols-12 md:gap-x-6">
            {/* Left Column: USA (top) & Bangladesh (lower) */}
            <div className="space-y-12 md:col-span-6 md:pr-11">
              {usaItem && (
                <CountryBranchCard
                  item={usaItem}
                  side="left"
                  dotTopClass="top-[88px]"
                  delay={0.04}
                  isLight={isLight}
                />
              )}

              {bdItem && (
                <CountryBranchCard
                  item={bdItem}
                  side="left"
                  dotTopClass="top-[82px]"
                  delay={0.14}
                  isLight={isLight}
                />
              )}
            </div>

            {/* Right Column: Offset downward for India & UK */}
            <div className="space-y-10 pt-24 md:col-span-6 md:pl-11">
              {indiaItem && (
                <CountryBranchCard
                  item={indiaItem}
                  side="right"
                  dotTopClass="top-[80px]"
                  delay={0.09}
                  isLight={isLight}
                />
              )}

              {ukItem && (
                <CountryBranchCard
                  item={ukItem}
                  side="right"
                  dotTopClass="top-[78px]"
                  delay={0.18}
                  isLight={isLight}
                />
              )}
            </div>
          </div>

          {/* Mobile Stacked Layout */}
          <div className="space-y-6 md:hidden">
            {[usaItem, indiaItem, bdItem, ukItem]
              .filter((item): item is CountryPanelItem => Boolean(item))
              .map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`rounded-2xl border p-5 ${
                    isLight
                      ? "border-[#E6C9B3] bg-white shadow-[0_10px_24px_rgba(24,19,16,0.06)]"
                      : "border-[#8A461C]/50 bg-[#120D0A]"
                  }`}
                >
                  <h3
                    className={`text-base font-bold tracking-tight ${
                      isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-[1.68] ${
                      isLight ? "text-[#4A3F37]" : "text-zinc-300"
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              ))}
          </div>
        </div>

        {/* Bottom Summary Box with Country Flags */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto mt-14 max-w-4xl rounded-xl border px-5 py-6 text-center sm:mt-16 sm:px-8 ${
            isLight
              ? "border-[#E6C9B3] bg-white shadow-[0_10px_26px_rgba(24,19,16,0.05)]"
              : "border-white/[0.08] bg-gradient-to-b from-[#17120F]/90 to-[#0C0907]/95"
          }`}
        >
          <p
            className={`mx-auto max-w-3xl text-[11.5px] leading-relaxed sm:text-xs ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the UK, USA, India, and Bangladesh.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {SUMMARY_FLAGS.map((flag, idx) => {
              const hasError = flagErrors[flag.key];

              return (
                <motion.div
                  key={flag.key}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className={`relative flex h-9 w-14 items-center justify-center overflow-hidden rounded-[3px] border shadow sm:h-11 sm:w-[68px] ${
                    isLight
                      ? "border-[#E2C2AA] bg-[#FAF6F1]"
                      : "border-white/15 bg-[#191412]"
                  }`}
                >
                  {!hasError ? (
                    <Image
                      src={flag.src}
                      alt={flag.label}
                      fill
                      sizes="68px"
                      onError={() => handleFlagError(flag.key)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span
                      className={`text-[11px] font-bold uppercase ${
                        isLight ? "text-[#181310]" : "text-white"
                      }`}
                    >
                      {flag.key}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface CountryBranchCardProps {
  item: CountryPanelItem;
  side: "left" | "right";
  dotTopClass: string;
  delay: number;
  isLight: boolean;
}

const CountryBranchCard: React.FC<CountryBranchCardProps> = ({
  item,
  side,
  dotTopClass,
  delay,
  isLight,
}) => {
  const isLeft = side === "left";

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -22 : 22, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className="relative"
    >
      {/* Curved Orange Glow Bracket on Outer Edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 -bottom-2 w-[38px] rounded-[24px] ${
          isLight
            ? "border-[#EA580C]/55 shadow-[0_0_14px_rgba(234,88,12,0.14)]"
            : "border-[#D96B27]/75 shadow-[0_0_18px_rgba(217,107,39,0.28)]"
        } ${
          isLeft
            ? "-right-3 rounded-l-none border-t-[1.5px] border-r-[2px] border-b-[1.5px]"
            : "-left-3 rounded-r-none border-t-[1.5px] border-b-[1.5px] border-l-[2px]"
        }`}
      />

      {/* Horizontal Branch Line & Orange Node Connecting to Center Spine */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${dotTopClass} z-10 flex items-center ${
          isLeft ? "-right-11 w-11 justify-start" : "-left-11 w-11 justify-end"
        }`}
      >
        <div
          className={`h-[1.5px] w-full ${
            isLight ? "bg-[#EA580C]/55" : "bg-[#C2591B]/70"
          } ${isLeft ? "pr-2" : "pl-2"}`}
        />
        <motion.span
          initial={{ scale: 0.7 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, delay: delay + 0.1 }}
          className={`absolute h-3 w-3 rounded-full bg-[#FF6B1A] ${
            isLight
              ? "shadow-[0_0_10px_rgba(255,107,26,0.55)]"
              : "shadow-[0_0_12px_rgba(255,107,26,0.9)]"
          } ${isLeft ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"}`}
        />
      </div>

      {/* Main Card */}
      <div
        className={`relative rounded-2xl border p-6 transition-colors duration-300 ${
          isLight
            ? "border-[#E6C9B3] bg-white shadow-[0_12px_28px_rgba(24,19,16,0.06)] hover:border-[#FF6B1A]/70"
            : "border-[#8A461C]/40 bg-gradient-to-b from-[#17120F] via-[#100C0A] to-[#0B0807] hover:border-[#FF6B1A]/70"
        }`}
      >
        <h3
          className={`text-base font-bold tracking-tight ${
            isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`mt-2.5 text-xs leading-[1.68] ${
            isLight ? "text-[#4A3F37]" : "text-zinc-300"
          }`}
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};
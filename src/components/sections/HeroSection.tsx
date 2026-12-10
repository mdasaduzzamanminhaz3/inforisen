"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

const MotionImage = motion.create(Image);

const SOCIAL_DOCK_ITEMS = [
  {
    id: "facebook",
    label: "Facebook",
    src: "/images/h-facebook.png",
    delay: 0,
  },
  {
    id: "instagram",
    label: "Instagram",
    src: "/images/h-instagram.png",
    delay: 0.2,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    src: "/images/h-linkedin.png",
    delay: 0.4,
  },
  {
    id: "spotify",
    label: "Spotify",
    src: "/images/h-sp.png",
    delay: 0.6,
  },
  {
    id: "telegram",
    label: "Telegram",
    src: "/images/h-telegram.png",
    delay: 0.8,
  },
  {
    id: "tiktok",
    label: "TikTok",
    src: "/images/h-tiktok.png",
    delay: 1.0,
  },
];

export const HeroSection: React.FC = () => {
  const [bgImgError, setBgImgError] = useState(false);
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

  const handleImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="home"
      aria-label="Inforisen Hero Section"
      className={`relative scroll-mt-24 overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {!bgImgError && (
          <Image
            src="/images/g-h1.png"
            alt=""
            fill
            priority
            sizes="100vw"
            onError={() => setBgImgError(true)}
            className={`object-cover object-center ${
              isLight ? "opacity-15" : "opacity-35"
            }`}
          />
        )}

        <div
          className={`absolute -top-24 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full border blur-2xl ${
            isLight
              ? "border-[#FF6B1A]/15 bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.12)_0%,rgba(234,88,12,0.04)_48%,transparent_75%)]"
              : "border-[#FF6B1A]/20 bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.16)_0%,rgba(234,88,12,0.05)_48%,transparent_75%)]"
          }`}
        />

        {isLight ? (
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F1]/75 via-[#FAF6F1]/45 to-[#FAF6F1]" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#070504]/70 via-[#070504]/45 to-[#070504]" />
        )}

        <div className="ambient-glow absolute top-10 right-[12%] h-[420px] w-[420px] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ================================= */}
          {/* LEFT CONTENT */}
          {/* ================================= */}

          <div className="text-left lg:col-span-6">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`mb-5 inline-flex items-center rounded-md border px-3 py-1 text-[11px] font-medium tracking-wide ${
                isLight
                  ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                  : "border-white/10 bg-[#1B1613]/90 text-zinc-300"
              }`}
            >
              World&apos;s #1 SMM PANEL
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[54px] ${
                isLight ? "text-[#181310]" : "text-white"
              }`}
            >
              World&apos;s Best and{" "}
              <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
                Cheapest SMM Panel
              </span>{" "}
              Services Provider
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`mt-5 max-w-xl text-sm leading-relaxed sm:text-[15px] ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at $0.01/1K. Orders begin in 1 minute.
            </motion.p>

            {/* Special Offer */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`mt-3 text-sm font-medium ${
                isLight ? "text-[#2C241E]" : "text-zinc-200"
              }`}
            >
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <GlowButton
                variant="primary"
                href="#services"
                className="text-white"
              >
                <Lock
                  className="h-3.5 w-3.5 text-white"
                  aria-hidden="true"
                />
                <span>Sign In</span>
              </GlowButton>

              <GlowButton variant="secondary" href="#how-it-works">
                <span>Create An Account</span>
              </GlowButton>
            </motion.div>
          </div>

          {/* ================================= */}
          {/* RIGHT HERO VISUAL */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[540px] lg:col-span-6"
          >
            <div className="relative aspect-[353/316] w-full">
              {/* 1. Globe Background */}
              {!imgErrors["h-globe"] && (
                <div className="pointer-events-none absolute inset-0 z-0">
                  <Image
                    src="/images/h-globe.png"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 540px"
                    onError={() => handleImgError("h-globe")}
                    className={`object-contain object-center ${
                      isLight ? "opacity-85" : "opacity-100"
                    }`}
                  />
                </div>
              )}

              {/* Orange Ambient Glow */}
              <div
                className={`pointer-events-none absolute right-[12%] top-[15%] z-0 h-[55%] w-[55%] rounded-full blur-[85px] ${
                  isLight ? "bg-[#FF6B1A]/15" : "bg-[#FF6B1A]/20"
                }`}
              />

              {/* 2. Whiteboard - Behind Woman */}
              {!imgErrors["h-white-board"] && (
                <motion.div
                  initial={{ opacity: 0, x: -20, rotate: -8 }}
                  animate={{ opacity: 1, x: 0, rotate: -5 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute bottom-[24%] left-[0%] z-10 w-[43%]"
                >
                  <Image
                    src="/images/h-white-board.png"
                    alt="Social media analytics dashboard"
                    width={220}
                    height={165}
                    sizes="(max-width: 640px) 130px, 220px"
                    onError={() => handleImgError("h-white-board")}
                    className={`h-auto w-full object-contain ${
                      isLight
                        ? "drop-shadow-[0_12px_20px_rgba(24,19,16,0.18)]"
                        : "drop-shadow-[0_15px_25px_rgba(0,0,0,0.5)]"
                    }`}
                  />
                </motion.div>
              )}

              {/* 3. Woman - In Front of Whiteboard */}
              {!imgErrors["h-women"] ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute bottom-[13%] left-[23%] z-20 h-[87%] w-[57%]"
                >
                  <Image
                    src="/images/h-women.png"
                    alt="Inforisen growth specialist"
                    fill
                    priority
                    sizes="(max-width: 640px) 200px, 310px"
                    onError={() => handleImgError("h-women")}
                    className={`object-contain object-bottom ${
                      isLight
                        ? "drop-shadow-[0_14px_24px_rgba(24,19,16,0.22)]"
                        : "drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
                    }`}
                  />
                </motion.div>
              ) : (
                <div
                  className={`absolute bottom-[13%] left-[23%] z-20 flex h-[87%] w-[57%] items-center justify-center rounded-xl border border-dashed p-3 text-center text-xs ${
                    isLight
                      ? "border-[#E05309]/40 bg-white/90 text-[#4A3F37]"
                      : "border-[#FF6B1A]/35 bg-[#120D0A]/80 text-zinc-400"
                  }`}
                >
                  Missing h-women.png
                </div>
              )}

              {/* 4. Bar Graph - Front Right */}
              {!imgErrors["h-bar-graph"] && (
                <motion.div
                  initial={{ opacity: 0, x: 20, y: 15 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute right-[0%] bottom-[13%] z-30 w-[46%]"
                >
                  <Image
                    src="/images/h-bar-graph.png"
                    alt="Social media growth statistics"
                    width={230}
                    height={210}
                    sizes="(max-width: 640px) 145px, 230px"
                    onError={() => handleImgError("h-bar-graph")}
                    className={`h-auto w-full object-contain ${
                      isLight
                        ? "drop-shadow-[0_12px_20px_rgba(24,19,16,0.16)]"
                        : "drop-shadow-[0_15px_25px_rgba(255,107,26,0.18)]"
                    }`}
                  />
                </motion.div>
              )}

              {/* 5. Inforisen Glass Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.75,
                }}
                className={`absolute bottom-[12%] left-1/2 z-40 -translate-x-1/2 rounded-xl border px-7 py-2.5 backdrop-blur-xl ${
                  isLight
                    ? "border-[#E6C9B3] bg-white/85 shadow-[0_8px_24px_rgba(24,19,16,0.1)]"
                    : "border-white/20 bg-white/[0.10] shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                }`}
              >
                <span
                  className={`text-sm font-bold tracking-wide sm:text-base ${
                    isLight ? "text-[#181310]" : "text-white drop-shadow-md"
                  }`}
                >
                  Inforisen
                </span>
              </motion.div>

              {/* 6. Social Icons Glass Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.85,
                }}
                className={`absolute bottom-[0%] left-1/2 z-40 flex w-fit max-w-[96%] -translate-x-1/2 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 backdrop-blur-2xl sm:gap-3 sm:px-5 sm:py-3 ${
                  isLight
                    ? "border-[#E6C9B3] bg-white/85 shadow-[0_10px_26px_rgba(24,19,16,0.12)]"
                    : "border-white/15 bg-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                }`}
              >
                {SOCIAL_DOCK_ITEMS.map((item) => {
                  const hasError = imgErrors[item.id];

                  return (
                    <motion.div
                      key={item.id}
                      title={item.label}
                      animate={{
                        y: [0, -4, 0],
                        scale: [1, 1.04, 1],
                      }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut",
                      }}
                      whileHover={{
                        scale: 1.16,
                        y: -6,
                      }}
                      whileTap={{
                        scale: 0.96,
                      }}
                      className="relative flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg transition-transform sm:h-9 sm:w-9"
                    >
                      {!hasError ? (
                        <MotionImage
                          src={item.src}
                          alt={item.label}
                          width={36}
                          height={36}
                          sizes="(max-width: 640px) 28px, 36px"
                          onError={() => handleImgError(item.id)}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span
                          className={`flex h-full w-full items-center justify-center rounded-lg text-xs font-bold ${
                            isLight
                              ? "bg-[#FAF6F1] text-[#D94E07]"
                              : "bg-[#241B15] text-[#FF6B1A]"
                          }`}
                        >
                          {item.label[0]}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
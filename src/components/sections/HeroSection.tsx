"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

export const HeroSection: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [bgImgError, setBgImgError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Inforisen Hero Section"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Background Image Layer + Smooth Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {!bgImgError && (
          <Image
            src="/images/bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            onError={() => setBgImgError(true)}
            className="object-cover object-center opacity-45"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070504]/75 via-[#070504]/45 to-[#070504]" />
        <div className="ambient-glow absolute top-10 right-[12%] h-[420px] w-[420px] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Copy, Offer & CTAs */}
          <div className="text-left lg:col-span-6">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center rounded-md border border-white/10 bg-[#1B1613]/90 px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-300"
            >
              World&apos;s #1 SMM PANEL
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              World&apos;s Best and{" "}
              <span className="text-[#FF6B1A]">Cheapest SMM Panel</span>{" "}
              Services Provider
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-[15px]"
            >
              4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting
              at $0.01/1K. Orders begin in 1 minute.
            </motion.p>

            {/* Special Offer Line */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-sm font-medium text-zinc-200"
            >
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <GlowButton variant="primary" href="#services">
                <Lock className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                <span>Sign In</span>
              </GlowButton>

              <GlowButton variant="secondary" href="#how-it-works">
                <span>Create An Account</span>
              </GlowButton>
            </motion.div>
          </div>

          {/* Right Column: Downloaded Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            {!heroImgError ? (
              <div className="relative w-full max-w-[490px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/Hero-Image.png"
                  alt="Inforisen SMM panel showcase"
                  width={490}
                  height={490}
                  priority
                  sizes="(max-width: 640px) 100vw, 490px"
                  onError={() => setHeroImgError(true)}
                  className="h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
                />
              </div>
            ) : (
              <div className="flex h-[320px] w-full max-w-[460px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#FF6B1A]/35 bg-[#120D0A]/80 p-6 text-center">
                <p className="text-sm font-semibold text-[#FF8A3D]">
                  Hero Visual Missing
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Check file path:{" "}
                  <code className="text-zinc-200">
                    public/images/Hero-Image.png
                  </code>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
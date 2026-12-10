"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";

const HEADER_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const HowItWorksSection: React.FC = () => {
  const [globeError, setGlobeError] = useState(false);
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
      id="how-it-works"
      aria-label="How does SMM Panel Work"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Background Globe Image + Subtle Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {!globeError && (
          <Image
            src="/images/Group.png"
            alt=""
            width={720}
            height={720}
            sizes="(max-width: 640px) 580px, 720px"
            onError={() => setGlobeError(true)}
            className={`h-[580px] w-[580px] max-w-none object-contain sm:h-[720px] sm:w-[720px] ${
              isLight ? "opacity-15" : "opacity-30"
            }`}
          />
        )}
        {isLight ? (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.07)_0%,rgba(250,246,241,0.92)_72%)]" />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,36,0.08)_0%,rgba(7,5,4,0.88)_72%)]" />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkles + Badge + Heading */}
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

          <span
            className={`inline-block rounded-md border px-3 py-1 text-[11px] font-medium ${
              isLight
                ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                : "border-white/10 bg-[#181310] text-zinc-300"
            }`}
          >
            How does SMM Panel Work?
          </span>

          <h2
            className={`mt-4 text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Want To Start Placing Orders On Our Panel?
            <span
              className={`mt-1 block ${
                isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
              }`}
            >
              Follow These Easy Steps.
            </span>
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <motion.div
              key={`${step.title}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
                isLight
                  ? "border-[#E6C9B3] bg-white/95 shadow-[0_12px_28px_rgba(24,19,16,0.06)] hover:border-[#FF6B1A]/65"
                  : "border-white/[0.08] bg-[#130F0C]/90 hover:border-[#FF6B1A]/40"
              }`}
            >
              {/* Subtle Pattern Overlay */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 [background-position:0_0,9px_9px] [background-size:18px_18px] ${
                  isLight
                    ? "bg-[radial-gradient(#d96b27_0.75px,transparent_0.75px)] opacity-15"
                    : "bg-[radial-gradient(#ffffff_0.8px,transparent_0.8px),radial-gradient(#ffffff_0.8px,#130F0C_0.8px)] opacity-20"
                }`}
              />

              <div className="relative z-10 flex items-start gap-4">
                {/* Roman Numeral Badge */}
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#E85D0C] text-xs font-extrabold text-white shadow-[0_0_14px_rgba(232,93,12,0.45)]">
                  {step.roman}
                </div>

                <div className="flex-1 text-left">
                  <h3
                    className={`text-lg font-bold tracking-tight ${
                      isLight ? "text-[#181310]" : "text-white"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
                      isLight ? "text-[#4A3F37]" : "text-zinc-300"
                    }`}
                  >
                    {step.description}
                  </p>

                  <div className="mt-5">
                    {step.isPrimary ? (
                      <GlowButton
                        variant="primary"
                        href="#hero"
                        className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Lock
                          className="h-3.5 w-3.5 text-white"
                          aria-hidden="true"
                        />
                        <span>{step.ctaText}</span>
                      </GlowButton>
                    ) : (
                      <a
                        href="#services"
                        className={`inline-flex items-center justify-center rounded-lg border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                          isLight
                            ? "border-[#E2C2AA] bg-[#FAF6F1] text-[#2C241E] hover:border-[#FF6B1A]/60 hover:bg-[#F3EAE0] hover:text-[#181310]"
                            : "border-white/10 bg-[#1B1511]/90 text-zinc-200 hover:border-[#FF6B1A]/45 hover:bg-[#241B15] hover:text-white"
                        }`}
                      >
                        {step.ctaText}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center"
        >
          <GlowButton
            variant="primary"
            href="#features"
            className="rounded-lg px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
};
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

const MotionImage = motion.create(Image);

const HEADER_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const AffiliateSection: React.FC = () => {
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
      id="affiliate-panel"
      aria-label="Affiliate and Child Panel Program"
      className={`relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top-Right Warm Ambient Light Wash */}
      {!isLight ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[3%] h-[420px] w-[660px] rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(194,65,12,0.28)_0%,rgba(124,45,18,0.09)_50%,transparent_76%)] blur-2xl"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[5%] h-[380px] w-[600px] rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.14)_0%,rgba(234,88,12,0.04)_55%,transparent_76%)] blur-2xl"
        />
      )}

      {/* Center Subtle Grid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-14 bottom-14 left-[36%] right-[29%] hidden lg:block [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)] ${
          isLight
            ? "opacity-45 bg-[linear-gradient(to_right,rgba(24,19,16,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,19,16,0.08)_1px,transparent_1px)]"
            : "opacity-30 bg-[linear-gradient(to_right,rgba(255,255,255,0.11)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.11)_1px,transparent_1px)]"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Sparkles, Badge, Heading, Copy & CTA */}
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
              Affiliate &amp; Child Panel
            </span>

            {/* Headline */}
            <h2
              className={`mt-4 max-w-lg text-2xl font-bold leading-[1.22] tracking-tight sm:text-3xl lg:text-[34px] ${
                isLight ? "text-[#181310]" : "text-white"
              }`}
            >
              Want To Earn Money With{" "}
              <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
                Affiliate
              </span>
              <span
                className={`block ${
                  isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
                }`}
              >
                &amp; Child Panel In Bangladesh?
              </span>
            </h2>

            {/* Description & Limited Offer Line */}
            <p
              className={`mt-4 max-w-md text-xs leading-[1.68] sm:text-[13px] ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              If you&apos;re interested in partnering with us and starting to
              earn through our Affiliate or Child Panel program, this is the
              perfect opportunity for you. We provide high profit margins, a
              private child panel setup, and a super easy earning system — even
              if you have no technical skills.
            </p>

            <p
              className={`mt-3 text-xs font-medium ${
                isLight ? "text-[#2C241E]" : "text-zinc-300"
              }`}
            >
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>

            {/* Primary CTA */}
            <div className="mt-6">
              <GlowButton
                variant="primary"
                href="#hero"
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                <Lock className="h-3.5 w-3.5 text-white" />
                <span>Sign Up for Free</span>
              </GlowButton>
            </div>
          </motion.div>

          {/* Right Column: Visual Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div className="relative flex h-[340px] w-full max-w-[430px] items-end justify-center sm:h-[370px]">
              {/* Orange Rounded Rectangle Backdrop */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-[54px] left-1/2 h-[255px] w-[235px] -translate-x-[42%] rounded-[24px] bg-gradient-to-b from-[#F58216] via-[#EA650C] to-[#C84B08] sm:top-[58px] sm:h-[270px] sm:w-[250px] ${
                  isLight
                    ? "shadow-[0_18px_40px_rgba(234,101,12,0.28)]"
                    : "shadow-[0_16px_45px_rgba(234,101,12,0.22)]"
                }`}
              />

              {/* Center Foreground: affiliate-women */}
              {!imgErrors["affiliate-women"] ? (
                <Image
                  src="/images/affiliate-women.png"
                  alt="Affiliate partner giving thumbs up"
                  width={275}
                  height={370}
                  sizes="(max-width: 640px) 240px, 275px"
                  onError={() => handleImgError("affiliate-women")}
                  className={`relative z-10 h-full w-auto max-w-[275px] translate-x-2 object-contain object-bottom ${
                    isLight
                      ? "drop-shadow-[0_14px_22px_rgba(24,19,16,0.28)]"
                      : "drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)]"
                  }`}
                />
              ) : (
                <div
                  className={`relative z-10 mb-8 flex h-64 w-52 items-center justify-center rounded-2xl border border-dashed p-4 text-center text-xs ${
                    isLight
                      ? "border-[#E05309]/40 bg-white text-[#4A3F37]"
                      : "border-white/30 bg-[#19120E] text-zinc-300"
                  }`}
                >
                  Place{" "}
                  <code className={isLight ? "text-[#181310]" : "text-white"}>
                    public/images/affiliate-women.png
                  </code>
                </div>
              )}

              {/* Top-Right Floating Badge: network-connection */}
              {!imgErrors["network-connection"] && (
                <MotionImage
                  src="/images/network-connection.png"
                  alt="Affiliate network connection"
                  width={108}
                  height={108}
                  sizes="(max-width: 640px) 88px, 108px"
                  onError={() => handleImgError("network-connection")}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`pointer-events-none absolute top-[20px] right-[12px] z-20 h-[88px] w-[88px] object-contain sm:top-[24px] sm:right-[26px] sm:h-[108px] sm:w-[108px] ${
                    isLight
                      ? "drop-shadow-[0_10px_18px_rgba(24,19,16,0.22)]"
                      : "drop-shadow-[0_12px_20px_rgba(0,0,0,0.75)]"
                  }`}
                />
              )}

              {/* Bottom-Left Overlapping Control Console: operating-device */}
              {!imgErrors["operating-device"] && (
                <MotionImage
                  src="/images/operating-device.png"
                  alt="Child panel control console"
                  width={118}
                  height={118}
                  sizes="(max-width: 640px) 96px, 118px"
                  onError={() => handleImgError("operating-device")}
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`pointer-events-none absolute bottom-[6px] left-[16px] z-20 h-[96px] w-[96px] object-contain sm:bottom-[8px] sm:left-[52px] sm:h-[118px] sm:w-[118px] ${
                    isLight
                      ? "drop-shadow-[0_12px_20px_rgba(24,19,16,0.24)]"
                      : "drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
                  }`}
                />
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
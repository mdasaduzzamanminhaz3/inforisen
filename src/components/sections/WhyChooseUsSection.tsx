"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface ReviewPlatformCard {
  id: string;
  name: string;
  src: string;
  rating: number;
  width: number;
  height: number;
  sizes: string;
  logoClass: string;
}

const REVIEW_PLATFORMS: ReviewPlatformCard[] = [
  {
    id: "google",
    name: "Google",
    src: "/images/google.png",
    rating: 5,
    width: 175,
    height: 44,
    sizes: "175px",
    logoClass: "h-10 sm:h-11 w-auto max-w-[175px] object-contain",
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    src: "/images/trustpilot.png",
    rating: 5,
    width: 210,
    height: 40,
    sizes: "210px",
    logoClass: "h-9 sm:h-10 w-auto max-w-[210px] object-contain",
  },
  {
    id: "facebook",
    name: "Facebook",
    src: "/images/facebook.png",
    rating: 5,
    width: 190,
    height: 44,
    sizes: "190px",
    logoClass: "h-10 sm:h-11 w-auto max-w-[190px] object-contain",
  },
];

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

const SUNBURST_RAYS = [
  { angle: "-34deg", width: "w-14", opacity: "opacity-25" },
  { angle: "-18deg", width: "w-20", opacity: "opacity-35" },
  { angle: "-4deg", width: "w-12", opacity: "opacity-20" },
  { angle: "10deg", width: "w-24", opacity: "opacity-30" },
  { angle: "26deg", width: "w-16", opacity: "opacity-25" },
  { angle: "40deg", width: "w-20", opacity: "opacity-20" },
];

export const WhyChooseUsSection: React.FC = () => {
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

  const handleImgError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="why-choose-us"
      aria-label="Why Users Choose Us"
      className={`relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Warm Sunburst / Radial Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full blur-2xl ${
            isLight
              ? "bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.16)_0%,rgba(234,88,12,0.06)_48%,transparent_75%)]"
              : "bg-[radial-gradient(ellipse_at_center,rgba(217,107,39,0.28)_0%,rgba(146,64,14,0.12)_48%,transparent_75%)]"
          }`}
        />

        {SUNBURST_RAYS.map((ray, idx) => (
          <div
            key={idx}
            style={{ transform: `translateX(-50%) rotate(${ray.angle})` }}
            className={`absolute -top-28 left-1/2 h-[640px] origin-top ${ray.width} ${
              isLight ? "opacity-15" : ray.opacity
            } bg-gradient-to-b from-[#F59E0B]/30 via-[#EA580C]/15 to-transparent blur-xl`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkles + Badge + Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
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
                ? "border-[#E6C9B3] bg-white/95 text-[#4A3F37] shadow-2xs"
                : "border-white/10 bg-[#181310]/90 text-zinc-300"
            }`}
          >
            Why Choose Us
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Why Users Choose Us?
          </h2>
        </motion.div>

        {/* 3 Platform Rating Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {REVIEW_PLATFORMS.map((platform, index) => {
            const hasError = imgErrors[platform.id];
            const starCount = Math.min(5, Math.max(0, platform.rating));

            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className={`group relative flex min-h-[168px] flex-col items-center justify-center rounded-xl border px-6 py-8 backdrop-blur-sm transition-all duration-300 sm:min-h-[185px] ${
                  isLight
                    ? "border-[#E6C9B3] bg-white/95 shadow-[0_12px_30px_rgba(24,19,16,0.06)] hover:border-[#FF6B1A]"
                    : "border-white/[0.14] bg-gradient-to-b from-[#17120F]/80 via-[#100C0A]/75 to-[#0B0807]/85 hover:border-[#FF6B1A]/55"
                }`}
              >
                {/* Platform Logo Image */}
                <div className="flex min-h-[44px] items-center justify-center">
                  {!hasError ? (
                    <Image
                      src={platform.src}
                      alt={`${platform.name} rating`}
                      width={platform.width}
                      height={platform.height}
                      sizes={platform.sizes}
                      onError={() => handleImgError(platform.id)}
                      className={`${platform.logoClass} ${
                        isLight && platform.id !== "google"
                          ? "brightness-0 opacity-85"
                          : ""
                      }`}
                    />
                  ) : (
                    <span
                      className={`text-2xl font-bold tracking-tight ${
                        isLight ? "text-[#181310]" : "text-white"
                      }`}
                    >
                      {platform.name}
                    </span>
                  )}
                </div>

                {/* 5 Orange Stars Row */}
                <div
                  aria-label={`${starCount} out of 5 stars on ${platform.name}`}
                  className="mt-4 flex items-center justify-center gap-1.5"
                >
                  {Array.from({ length: starCount }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${
                        isLight
                          ? "fill-[#E05309] text-[#E05309]"
                          : "fill-[#F97316] text-[#F97316]"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
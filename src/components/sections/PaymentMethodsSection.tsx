"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

interface PaymentOrbitItem {
  id: string;
  label: string;
  src: string;
  positionClass: string;
  floatDelay: number;
}

const PAYMENT_ORBIT_ITEMS: PaymentOrbitItem[] = [
  {
    id: "american-express",
    label: "American Express",
    src: "/images/american-express.png",
    positionClass: "top-[19%] left-[30.5%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 0,
  },
  {
    id: "mastercard",
    label: "Mastercard",
    src: "/images/mastercard.png",
    positionClass: "top-[19%] left-[75.8%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 0.4,
  },
  {
    id: "nexus-pay",
    label: "Nexus Pay",
    src: "/images/nexus-pay.png",
    positionClass: "top-[36%] left-[52.4%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 0.8,
  },
  {
    id: "bkash",
    label: "bKash",
    src: "/images/bkash.png",
    positionClass: "top-[58%] left-[39.3%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 1.2,
  },
  {
    id: "nagad",
    label: "Nagad",
    src: "/images/nagad.png",
    positionClass: "top-[58%] left-[66.1%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 1.6,
  },
  {
    id: "visa",
    label: "Visa",
    src: "/images/visa.png",
    positionClass: "top-[71.5%] left-[21.1%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 0.6,
  },
  {
    id: "unionpay",
    label: "UnionPay",
    src: "/images/unionpay.png",
    positionClass: "top-[83.5%] left-[52.4%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 1.0,
  },
  {
    id: "upay",
    label: "Upay",
    src: "/images/upay.png",
    positionClass: "top-[71%] left-[86%] -translate-x-1/2 -translate-y-1/2",
    floatDelay: 1.4,
  },
];

const ORBIT_DOTS = [
  "top-[26%] left-[33.9%] -translate-x-1/2 -translate-y-1/2",
  "top-[33%] left-[57.6%] -translate-x-1/2 -translate-y-1/2",
  "top-[42.5%] left-[21.6%] -translate-x-1/2 -translate-y-1/2",
  "top-[51.5%] left-[74.5%] -translate-x-1/2 -translate-y-1/2",
  "top-[59.5%] left-[52.4%] -translate-x-1/2 -translate-y-1/2",
  "top-[79.5%] left-[33.5%] -translate-x-1/2 -translate-y-1/2",
  "top-[82.5%] left-[61.6%] -translate-x-1/2 -translate-y-1/2",
];

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const PaymentMethodsSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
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
      id="payment-methods"
      aria-label="Payment Methods"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Sparkles + Header Copy + CTA */}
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
            Payment Methods
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
            }`}
          >
            10+ Payment Methods Available
          </h2>

          <p
            className={`mt-1.5 text-lg font-bold tracking-tight sm:text-2xl ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            For International User and Local Users
          </p>

          <p
            className={`mx-auto mt-3 max-w-xl text-[11.5px] leading-relaxed sm:text-xs ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted.
          </p>

          <p
            className={`mt-2 text-[11px] font-medium ${
              isLight ? "text-[#6B5D52]" : "text-zinc-400"
            }`}
          >
            Every transaction is verified through Pay Station and EPS gateways.
          </p>

          <div className="mt-5 flex justify-center">
            <GlowButton
              variant="primary"
              href="#home"
              className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            >
              <span>Create An Account</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </GlowButton>
          </div>
        </motion.div>

        {/* Orbital Payment Badges Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-6 aspect-[4/3] w-full max-w-[920px] sm:aspect-[16/6] md:aspect-[16/5]"
        >
          {/* Clean payment-bg-image Layer */}
          {!bgError && (
            <Image
              src="/images/payment-bg-image.png"
              alt="Payment methods orbit background"
              fill
              sizes="(max-width: 920px) 100vw, 920px"
              onError={() => setBgError(true)}
              className={`pointer-events-none object-contain object-center ${
                isLight ? "opacity-45 invert" : "opacity-100"
              }`}
            />
          )}

          {/* Orbit Connector Dots */}
          {ORBIT_DOTS.map((dotClass, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${
                isLight
                  ? "bg-[#E05309] shadow-[0_0_6px_rgba(224,83,9,0.5)]"
                  : "bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
              } ${dotClass}`}
            />
          ))}

          {/* Full-Round Badges */}
          {PAYMENT_ORBIT_ITEMS.map((item) => {
            const hasError = imgErrors[item.id];
            return (
              <motion.div
                key={item.id}
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  delay: item.floatDelay,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.06 }}
                title={item.label}
                className={`group absolute z-20 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full p-1.5 sm:h-12 sm:w-12 sm:p-2 md:h-14 md:w-14 ${
                  isLight
                    ? "border border-[#E6C9B3] bg-gradient-to-b from-[#FFFFFF] via-[#FAF6F1] to-[#F3EAE0] shadow-[0_6px_18px_rgba(24,19,16,0.12)]"
                    : "bg-gradient-to-b from-[#FFFFFF] via-[#F3F4F6] to-[#E5E7EB] shadow-[0_0_16px_rgba(255,255,255,0.35),0_6px_16px_rgba(0,0,0,0.75)]"
                } ${item.positionClass}`}
              >
                {!hasError ? (
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="56px"
                    onError={() => handleImgError(item.id)}
                    className="rounded-full object-contain p-1 sm:p-1.5"
                  />
                ) : (
                  <span className="text-center text-[8px] font-extrabold leading-tight text-zinc-800">
                    {item.label}
                  </span>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
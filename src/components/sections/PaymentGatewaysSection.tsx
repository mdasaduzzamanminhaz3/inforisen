"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const USE_COMBINED_GATEWAY_IMAGES = false;

type PaymentGatewayMethod =
  | "visa"
  | "mastercard"
  | "amex"
  | "unionpay"
  | "bkash"
  | "nagad"
  | "rocket"
  | "upay"
  | "okwallet"
  | "tap"
  | "islamicwallet"
  | "cellfin"
  | "mtb"
  | "citytouch"
  | "dmoney"
  | "mcash"
  | "nexus"
  | "meghnapay";

const PAY_STATION_GATEWAYS: PaymentGatewayMethod[] = [
  "visa",
  "mastercard",
  "amex",
  "unionpay",
  "bkash",
  "nagad",
  "rocket",
  "upay",
  "okwallet",
  "tap",
  "islamicwallet",
  "cellfin",
  "mtb",
  "citytouch",
  "dmoney",
  "mcash",
];

const EPS_GATEWAYS: PaymentGatewayMethod[] = [
  "visa",
  "mastercard",
  "amex",
  "nexus",
  "unionpay",
  "rocket",
  "okwallet",
  "bkash",
  "tap",
  "meghnapay",
  "nagad",
  "mcash",
  "upay",
  "cellfin",
];

const renderGatewayEmblem = (
  method: PaymentGatewayMethod,
  isLight: boolean
) => {
  switch (method) {
    case "visa":
      return (
        <span className="select-none font-serif text-[19px] font-black italic tracking-tight text-[#2563EB] sm:text-[20px]">
          VISA
        </span>
      );
    case "mastercard":
      return (
        <span className="relative flex items-center" aria-label="Mastercard">
          <span className="h-6 w-6 rounded-full bg-[#EB001B]" />
          <span className="-ml-2.5 h-6 w-6 rounded-full bg-[#F79E1B]/95" />
        </span>
      );
    case "amex":
      return (
        <div
          className={`flex select-none flex-col items-center font-extrabold leading-[0.98] tracking-tight ${
            isLight ? "text-[#0284C7]" : "text-[#38BDF8]"
          }`}
        >
          <span className="text-[7.5px]">AMERICAN</span>
          <span className="text-[9px]">EXPRESS</span>
        </div>
      );
    case "unionpay":
      return (
        <div className="inline-flex h-6 select-none overflow-hidden rounded-[4px] text-[8.5px] font-bold text-white shadow-sm">
          <span className="flex items-center bg-[#DC2626] px-1.5">Union</span>
          <span className="flex items-center bg-[#1D4ED8] px-1.5">Pay</span>
        </div>
      );
    case "bkash":
      return (
        <div className="flex select-none items-center gap-0.5 text-[#E2136E]">
          <span className="text-[14px] font-bold tracking-tight sm:text-[15px]">
            বিকাশ
          </span>
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M2 14L11 4L9 11L18 8L7 17L9 11L2 14Z" />
          </svg>
        </div>
      );
    case "nagad":
      return (
        <div className="flex select-none items-center gap-1">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-tr from-[#ED1C24] to-[#F7941D] text-[8.5px] font-black text-white">
            ন
          </span>
          <span
            className={`text-[13px] font-extrabold tracking-tight sm:text-[14px] ${
              isLight ? "text-[#D95B06]" : "text-[#F7941D]"
            }`}
          >
            নগদ
          </span>
        </div>
      );
    case "rocket":
      return (
        <div className="flex select-none flex-col items-center leading-tight">
          <span className="text-[6.5px] font-bold tracking-wider text-[#9333EA]">
            ROCKET
          </span>
          <span
            className={`text-[11.5px] font-extrabold ${
              isLight ? "text-[#7E22CE]" : "text-[#C084FC]"
            }`}
          >
            রকেট
          </span>
        </div>
      );
    case "upay":
      return (
        <div
          className={`flex select-none flex-col items-center rounded px-2 py-0.5 leading-tight ${
            isLight
              ? "border border-[#E6C9B3] bg-[#FAF6F1]"
              : "bg-white/95"
          }`}
        >
          <span className="text-[10px] font-black text-[#F59E0B]">
            u<span className="text-[#1E3A8A]">pay</span>
          </span>
          <span className="text-[6px] font-bold text-[#1E3A8A]">উপায়</span>
        </div>
      );
    case "okwallet":
      return (
        <div className="flex select-none items-center gap-1">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FACC15] text-[8.5px] font-black text-[#18181B]">
            ☺
          </span>
          <span
            className={`text-[13px] font-black tracking-tight sm:text-[14px] ${
              isLight ? "text-[#CA8A04]" : "text-[#FACC15]"
            }`}
          >
            ok
          </span>
        </div>
      );
    case "tap":
      return (
        <div className="flex h-6 w-8 select-none items-center justify-center rounded-[5px] bg-gradient-to-br from-[#EF4444] via-[#EC4899] to-[#22C55E] text-[10.5px] font-black text-white shadow">
          tap
        </div>
      );
    case "islamicwallet":
      return (
        <div
          className={`flex select-none flex-col items-center rounded px-2 py-0.5 leading-tight ${
            isLight
              ? "border border-[#E6C9B3] bg-[#FAF6F1]"
              : "bg-white/95"
          }`}
        >
          <span className="text-[8.5px] font-extrabold text-[#15803D]">
            Islamic
          </span>
          <span className="text-[6.5px] font-semibold text-[#166534]">
            Wallet
          </span>
        </div>
      );
    case "cellfin":
      return (
        <div
          className={`flex select-none flex-col items-center rounded px-2 py-0.5 leading-tight ${
            isLight
              ? "border border-[#E6C9B3] bg-[#FAF6F1]"
              : "bg-white/95"
          }`}
        >
          <span className="text-[10.5px] font-black tracking-tight text-[#16A34A]">
            CellFin
          </span>
          <span className="text-[5.5px] font-medium text-zinc-600">
            Banking and beyond
          </span>
        </div>
      );
    case "mtb":
      return (
        <span className="select-none text-[13px] font-black tracking-wider text-[#EF4444] sm:text-[14px]">
          MTB
        </span>
      );
    case "citytouch":
      return (
        <div className="flex select-none flex-col items-center leading-tight">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#DC2626] text-[8.5px] font-bold text-white">
            c
          </span>
          <span
            className={`mt-0.5 text-[7.5px] font-bold ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            citytouch
          </span>
        </div>
      );
    case "dmoney":
      return (
        <div className="flex select-none items-center gap-1">
          <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#F97316] to-[#FACC15]" />
          <span
            className={`text-[11.5px] font-bold ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Dmoney
          </span>
        </div>
      );
    case "mcash":
      return (
        <span
          className={`select-none text-[12.5px] font-black italic tracking-tight sm:text-[13px] ${
            isLight ? "text-[#15803D]" : "text-[#4ADE80]"
          }`}
        >
          MCa$h
        </span>
      );
    case "nexus":
      return (
        <div className="flex h-5 w-8 select-none items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] via-[#22C55E] to-[#EF4444] text-[7.5px] font-black text-white">
          NEXUS
        </div>
      );
    case "meghnapay":
      return (
        <div className="flex select-none flex-col items-center leading-tight">
          <span
            className={`text-[9.5px] font-black ${
              isLight ? "text-[#0284C7]" : "text-[#38BDF8]"
            }`}
          >
            meghna
          </span>
          <span
            className={`text-[9.5px] font-extrabold ${
              isLight ? "text-[#CA8A04]" : "text-[#FACC15]"
            }`}
          >
            pay
          </span>
        </div>
      );
  }
};

export const PaymentGatewaysSection: React.FC = () => {
  const [combinedImgErrors, setCombinedImgErrors] = useState<
    Record<string, boolean>
  >({});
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

  const labelBgClass = isLight ? "bg-[#FAF6F1]" : "bg-[#070504]";
  const frameClass = `rounded-[22px] border p-4 pt-6 sm:p-6 sm:pt-7 transition-colors duration-300 ${
    isLight
      ? "border-[#E6C9B3] bg-white/95 shadow-[0_12px_30px_rgba(24,19,16,0.06)]"
      : "border-[#D96B27]/75 bg-gradient-to-b from-[#130E0A]/90 to-[#0B0806]/95 shadow-[0_0_28px_rgba(217,107,39,0.08)]"
  }`;
  const tileClass = `group relative flex h-14 items-center justify-center overflow-hidden rounded-[10px] border px-2.5 transition-colors duration-200 sm:h-16 ${
    isLight
      ? "border-[#E6C9B3] bg-[#FFFDFB] hover:border-[#FF6B1A] shadow-2xs"
      : "border-[#7C3A12]/55 bg-[#120D0A] hover:border-[#FF6B1A]"
  }`;

  return (
    <section
      id="payment-gateways"
      aria-label="Verified Payment Gateways"
      className={`relative scroll-mt-24 overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/4 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full blur-[135px] ${
          isLight ? "bg-[#FF6B1A]/10" : "bg-[#B45309]/14"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Group 1: Verified by Pay station */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            className={`relative z-20 -mb-3 ml-4 inline-flex flex-col px-3 pb-1 sm:ml-6 ${labelBgClass}`}
          >
            <span
              className={`text-[9.5px] font-semibold ${
                isLight ? "text-[#4A3F37]" : "text-white"
              }`}
            >
              Verified by
            </span>
            <div className="mt-0.5 flex items-end gap-1.5 leading-none">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#6366F1] to-[#3B0764] text-[10px] font-black text-white shadow">
                P
              </span>
              <span className="text-xl font-black tracking-tight text-[#4F46E5] sm:text-2xl">
                Pay
              </span>
              <span className="mb-0.5 text-[8.5px] font-semibold text-[#6366F1]">
                station
              </span>
            </div>
          </div>

          <div className={frameClass}>
            {USE_COMBINED_GATEWAY_IMAGES && !combinedImgErrors["pay-1"] ? (
              <Image
                src="/images/pay-1.png"
                alt="Verified by Pay station payment gateways"
                width={960}
                height={180}
                sizes="(max-width: 768px) 100vw, 960px"
                onError={() =>
                  setCombinedImgErrors((prev) => ({ ...prev, "pay-1": true }))
                }
                className="h-auto w-full rounded-xl object-contain"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
                {PAY_STATION_GATEWAYS.map((method, idx) => (
                  <motion.div
                    key={`paystation-${method}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.35,
                      delay: (idx % 8) * 0.03,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className={tileClass}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${
                        isLight
                          ? "bg-[radial-gradient(ellipse_at_top_left,rgba(255,107,26,0.08),transparent_65%)] opacity-70"
                          : "bg-[radial-gradient(ellipse_at_top_left,rgba(217,107,39,0.22),transparent_65%),repeating-linear-gradient(135deg,rgba(255,107,26,0.06)_0px,rgba(255,107,26,0.06)_6px,transparent_6px,transparent_14px)] opacity-55"
                      }`}
                    />
                    <div className="relative z-10 flex items-center justify-center">
                      {renderGatewayEmblem(method, isLight)}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Group 2: Pay With EPS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            className={`relative z-20 -mb-3 ml-4 inline-flex items-baseline gap-2 px-3 pb-1 sm:ml-6 ${labelBgClass}`}
          >
            <span
              className={`text-sm font-bold tracking-tight sm:text-base ${
                isLight ? "text-[#15803D]" : "text-[#22C55E]"
              }`}
            >
              Pay With
            </span>
            <span className="inline-flex items-center gap-1 text-xl font-black italic tracking-tighter text-[#E11D48] sm:text-2xl">
              <span className="flex flex-col gap-[2px]" aria-hidden="true">
                <span className="h-[2.5px] w-3 bg-[#15803D]" />
                <span className="h-[2.5px] w-3 bg-[#15803D]" />
                <span className="h-[2.5px] w-3 bg-[#15803D]" />
              </span>
              EPS
            </span>
          </div>

          <div className={frameClass}>
            {USE_COMBINED_GATEWAY_IMAGES && !combinedImgErrors["pay-2"] ? (
              <Image
                src="/images/pay-2.png"
                alt="Pay With EPS payment gateways"
                width={960}
                height={180}
                sizes="(max-width: 768px) 100vw, 960px"
                onError={() =>
                  setCombinedImgErrors((prev) => ({ ...prev, "pay-2": true }))
                }
                className="h-auto w-full rounded-xl object-contain"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
                {EPS_GATEWAYS.map((method, idx) => (
                  <motion.div
                    key={`epsgateway-${method}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.35,
                      delay: (idx % 7) * 0.03,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className={tileClass}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${
                        isLight
                          ? "bg-[radial-gradient(ellipse_at_top_left,rgba(255,107,26,0.08),transparent_65%)] opacity-70"
                          : "bg-[radial-gradient(ellipse_at_top_left,rgba(217,107,39,0.22),transparent_65%),repeating-linear-gradient(135deg,rgba(255,107,26,0.06)_0px,rgba(255,107,26,0.06)_6px,transparent_6px,transparent_14px)] opacity-55"
                      }`}
                    />
                    <div className="relative z-10 flex items-center justify-center">
                      {renderGatewayEmblem(method, isLight)}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
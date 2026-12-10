"use client";

import React, { useState } from "react";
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

const renderGatewayEmblem = (method: PaymentGatewayMethod) => {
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
        <div className="flex select-none flex-col items-center font-extrabold leading-[0.98] tracking-tight text-[#38BDF8]">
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
          <span className="text-[13px] font-extrabold tracking-tight text-[#F7941D] sm:text-[14px]">
            নগদ
          </span>
        </div>
      );
    case "rocket":
      return (
        <div className="flex select-none flex-col items-center leading-tight">
          <span className="text-[6.5px] font-bold tracking-wider text-[#A855F7]">
            ROCKET
          </span>
          <span className="text-[11.5px] font-extrabold text-[#C084FC]">
            রকেট
          </span>
        </div>
      );
    case "upay":
      return (
        <div className="flex select-none flex-col items-center rounded bg-white/95 px-2 py-0.5 leading-tight">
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
          <span className="text-[13px] font-black tracking-tight text-[#FACC15] sm:text-[14px]">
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
        <div className="flex select-none flex-col items-center rounded bg-white/95 px-2 py-0.5 leading-tight">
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
        <div className="flex select-none flex-col items-center rounded bg-white/95 px-2 py-0.5 leading-tight">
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
          <span className="mt-0.5 text-[7.5px] font-bold text-white">
            citytouch
          </span>
        </div>
      );
    case "dmoney":
      return (
        <div className="flex select-none items-center gap-1">
          <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#F97316] to-[#FACC15]" />
          <span className="text-[11.5px] font-bold text-white">Dmoney</span>
        </div>
      );
    case "mcash":
      return (
        <span className="select-none text-[12.5px] font-black italic tracking-tight text-[#4ADE80] sm:text-[13px]">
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
          <span className="text-[9.5px] font-black text-[#38BDF8]">meghna</span>
          <span className="text-[9.5px] font-extrabold text-[#FACC15]">pay</span>
        </div>
      );
  }
};

export const PaymentGatewaysSection: React.FC = () => {
  const [combinedImgErrors, setCombinedImgErrors] = useState<
    Record<string, boolean>
  >({});

  return (
    <section
      id="payment-gateways"
      aria-label="Verified Payment Gateways"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] py-16 sm:py-24"
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[#B45309]/14 blur-[135px]"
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
          <div className="relative z-20 -mb-3 ml-4 inline-flex flex-col bg-[#070504] px-3 pb-1 sm:ml-6">
            <span className="text-[9.5px] font-semibold text-white">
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

          <div className="rounded-[22px] border border-[#D96B27]/75 bg-gradient-to-b from-[#130E0A]/90 to-[#0B0806]/95 p-4 pt-6 shadow-[0_0_28px_rgba(217,107,39,0.08)] sm:p-6 sm:pt-7">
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
                    className="group relative flex h-14 items-center justify-center overflow-hidden rounded-[10px] border border-[#7C3A12]/55 bg-[#120D0A] px-2.5 transition-colors duration-200 hover:border-[#FF6B1A] sm:h-16"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(217,107,39,0.22),transparent_65%),repeating-linear-gradient(135deg,rgba(255,107,26,0.06)_0px,rgba(255,107,26,0.06)_6px,transparent_6px,transparent_14px)] opacity-55"
                    />
                    <div className="relative z-10 flex items-center justify-center">
                      {renderGatewayEmblem(method)}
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
          <div className="relative z-20 -mb-3 ml-4 inline-flex items-baseline gap-2 bg-[#070504] px-3 pb-1 sm:ml-6">
            <span className="text-sm font-bold tracking-tight text-[#22C55E] sm:text-base">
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

          <div className="rounded-[22px] border border-[#D96B27]/75 bg-gradient-to-b from-[#130E0A]/90 to-[#0B0806]/95 p-4 pt-6 shadow-[0_0_28px_rgba(217,107,39,0.08)] sm:p-6 sm:pt-7">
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
                    className="group relative flex h-14 items-center justify-center overflow-hidden rounded-[10px] border border-[#7C3A12]/55 bg-[#120D0A] px-2.5 transition-colors duration-200 hover:border-[#FF6B1A] sm:h-16"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(217,107,39,0.22),transparent_65%),repeating-linear-gradient(135deg,rgba(255,107,26,0.06)_0px,rgba(255,107,26,0.06)_6px,transparent_6px,transparent_14px)] opacity-55"
                    />
                    <div className="relative z-10 flex items-center justify-center">
                      {renderGatewayEmblem(method)}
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
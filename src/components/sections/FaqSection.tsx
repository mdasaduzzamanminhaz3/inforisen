"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );
  const [bgError, setBgError] = useState(false);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Most Asked Questions On Our SMM Panel"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] py-20 sm:py-28"
    >
      {/* Background Image: most-ask-bg */}
      {!bgError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src="/images/most-ask-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            onError={() => setBgError(true)}
            className="object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070504]/80 via-[#070504]/45 to-[#070504]/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070504]/65 via-transparent to-[#070504]/75" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sparkles, Badge, Heading, Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-left lg:col-span-5"
          >
            <div aria-hidden="true" className="mb-3 flex items-center gap-2">
              {TOP_SPARKLES.map((star, idx) => (
                <motion.svg
                  key={idx}
                  viewBox="0 0 24 24"
                  fill="#D96B27"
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

            <span className="inline-block rounded-md border border-white/10 bg-[#181310]/90 px-3 py-1 text-[11px] font-medium text-zinc-300">
              Frequently Asked Question
            </span>

            <h2 className="mt-4 text-2xl font-bold leading-[1.22] tracking-tight text-white sm:text-3xl lg:text-[34px]">
              <span className="text-[#FF6B1A]">Most Asked Questions</span>
              <span className="block">On Our SMM Panel</span>
            </h2>

            <p className="mt-3.5 max-w-xs text-xs leading-[1.68] text-zinc-300 sm:text-[13px]">
              See our replies to some of the most asked questions about SMM
              panels.
            </p>

            <div className="mt-6">
              <GlowButton
                variant="primary"
                href="#hero"
                className="rounded-lg px-4 py-2 text-xs font-semibold"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </GlowButton>
            </div>
          </motion.div>

          {/* Right Column: Accordion Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5 lg:col-span-7"
          >
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "rounded-xl bg-[#D95B16] text-white shadow-[0_14px_34px_rgba(217,91,22,0.3)]"
                      : "border-b border-white/[0.09] bg-transparent hover:border-[#FF6B1A]/35"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`flex w-full items-center justify-between gap-4 text-left cursor-pointer ${
                      isOpen ? "px-5 pt-5 pb-2 sm:px-6" : "px-2 py-3.5"
                    }`}
                  >
                    <span
                      className={`text-sm font-bold tracking-tight sm:text-[15px] ${
                        isOpen ? "text-white" : "text-white/95"
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] transition-colors ${
                        isOpen
                          ? "bg-white text-[#D95B16]"
                          : "bg-[#E85D0C] text-white hover:bg-[#FF6B1A]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 stroke-[2.75]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 stroke-[2.75]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-content"
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pt-1 pb-5 pr-6 text-xs leading-[1.65] text-white/95 sm:px-6 sm:pr-12 sm:text-[13px]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
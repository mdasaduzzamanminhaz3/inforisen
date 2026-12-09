"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/landingData";

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [avatarErrors, setAvatarErrors] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const totalItems = TESTIMONIALS_DATA.length;

  const orderedItems = useMemo(() => {
    if (totalItems === 0) return [];
    const displayCount = Math.min(4, totalItems);
    return Array.from({ length: displayCount }, (_, offset) => {
      const dataIdx = (activeIndex + offset) % totalItems;
      return {
        item: TESTIMONIALS_DATA[dataIdx],
        slotIndex: offset,
      };
    });
  }, [activeIndex, totalItems]);

  const progressRatio =
    totalItems > 1 ? activeIndex / (totalItems - 1) : 0.45;
  const progressPercent = Math.min(
    100,
    Math.max(12, Math.round(28 + progressRatio * 58))
  );

  const handleAvatarError = (id: string) => {
    setAvatarErrors((prev) => ({ ...prev, [id]: true }));
  };

  const updateIndexFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el || totalItems <= 1) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextIdx = Math.round(ratio * (totalItems - 1));
    setActiveIndex(nextIdx);
  };

  return (
    <section
      id="testimonials"
      aria-label="Client Feedback and Testimonials"
      className="relative overflow-hidden bg-[#070504] py-20 sm:py-28"
    >
      {/* Top & Center Warm Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[#B45309]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl px-4 text-center"
        >
          <div
            aria-hidden="true"
            className="mb-3 flex items-center justify-center gap-2.5"
          >
            {TOP_SPARKLES.map((star, idx) => (
              <motion.svg
                key={idx}
                viewBox="0 0 24 24"
                fill="#D96B27"
                animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.55, 1, 0.55] }}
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

          <span className="inline-block rounded-md border border-white/10 bg-[#181310] px-3 py-1 text-[11px] font-medium text-zinc-300">
            Testimonial
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]">
            Client feedback on our
          </h2>

          <p className="mt-1 text-xl font-bold tracking-tight text-[#FF6B1A] sm:text-2xl lg:text-[28px]">
            Cheap SMM Panel Services
          </p>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
            Nothing speaks louder than the voices of satisfied customers. At
            inforisen, we pride ourselves on the positive impacts we&apos;ve
            made on our clients.
          </p>
        </motion.div>

        {/* Horizontal Cards Row (2 Center Highlighted + 2 Edge Dimmed Cards) */}
        <div className="mt-12 flex items-start justify-center gap-4 overflow-hidden px-2 sm:gap-6 lg:gap-7">
          {orderedItems.map(({ item, slotIndex }) => {
            const isEdgeCard = slotIndex === 0 || slotIndex === 3;
            const hasAvatarError = avatarErrors[item.id];
            const imageUrl = item.avatarSrc || item.avatar || "";
            const initials = item.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{
                  opacity: isEdgeCard ? 0.34 : 1,
                  scale: isEdgeCard ? 0.985 : 1,
                }}
                transition={{
                  layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.35, ease: "easeOut" },
                  scale: { duration: 0.35, ease: "easeOut" },
                }}
                onClick={() => {
                  if (slotIndex === 3) {
                    setActiveIndex((prev) => (prev + 1) % totalItems);
                  } else if (slotIndex === 0) {
                    setActiveIndex(
                      (prev) => (prev - 1 + totalItems) % totalItems
                    );
                  }
                }}
                className={`flex shrink-0 flex-col ${
                  isEdgeCard
                    ? "hidden w-[250px] cursor-pointer sm:block md:w-[300px] xl:w-[340px]"
                    : "w-[310px] sm:w-[360px] md:w-[390px] xl:w-[420px]"
                }`}
              >
                {/* Quote Card Box + Speech Bubble Pointer */}
                <div className="relative">
                  <div
                    className={`rounded-2xl border bg-gradient-to-b from-[#16100C] via-[#0C0907] to-[#080605] p-6 sm:p-7 transition-colors duration-300 ${
                      isEdgeCard
                        ? "border-white/[0.08]"
                        : "border-[#9C5221]/75 shadow-[0_0_32px_rgba(217,107,39,0.08)]"
                    }`}
                  >
                    {/* 5 White Stars Pill */}
                    <div className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#1B1715] px-2.5 py-1.5">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-white text-white"
                        />
                      ))}
                    </div>

                    {/* Testimonial Quote */}
                    <p className="mt-4 min-h-[108px] text-[12px] leading-[1.65] text-zinc-200 sm:text-[12.5px]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Downward Speech Triangle Pointer */}
                  <div
                    aria-hidden="true"
                    className="ml-6 h-0 w-0 border-x-[9px] border-t-[10px] border-x-transparent border-t-[#191513]"
                  />
                </div>

                {/* Author Row Below Pointer */}
                <div className="mt-2.5 flex items-center gap-3 px-1">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition-colors duration-300 ${
                      isEdgeCard
                        ? "border-zinc-600/50 bg-zinc-800"
                        : "border-[#F97316] bg-zinc-800"
                    }`}
                  >
                    {!hasAvatarError && imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() => handleAvatarError(item.id)}
                        className="h-full w-full object-cover grayscale"
                      />
                    ) : (
                      <span className="text-xs font-bold text-white">
                        {initials}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3
                      className={`truncate text-sm font-bold tracking-tight transition-colors duration-300 ${
                        isEdgeCard ? "text-[#C86D38]" : "text-[#FF6B1A]"
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p className="truncate text-[11px] text-zinc-400">
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Scrubber / Progress Track */}
        <div className="mx-auto mt-12 max-w-4xl px-6 sm:px-10">
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Testimonial slider progress"
            aria-valuemin={1}
            aria-valuemax={totalItems}
            aria-valuenow={activeIndex + 1}
            onClick={(e) => updateIndexFromClientX(e.clientX)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                setActiveIndex((prev) => (prev + 1) % totalItems);
              } else if (e.key === "ArrowLeft") {
                setActiveIndex(
                  (prev) => (prev - 1 + totalItems) % totalItems
                );
              }
            }}
            className="relative flex h-5 cursor-pointer items-center select-none"
          >
            <div className="relative h-[3px] w-full rounded-full bg-zinc-800">
              <div className="grid h-full grid-cols-4">
                <span className="border-r border-zinc-500/50" />
                <span className="border-r border-zinc-500/50" />
                <span className="border-r border-zinc-500/50" />
                <span />
              </div>

              <div
                style={{ width: `${progressPercent}%` }}
                className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#F97316] to-[#FDE047] transition-all duration-300"
              />
            </div>

            <div
              style={{ left: `${progressPercent}%` }}
              className="pointer-events-none absolute -translate-x-1/2 transition-all duration-300"
            >
              <div className="h-3.5 w-3.5 rounded-full border-2 border-[#7C3AED] bg-[#070504] shadow-[0_0_10px_rgba(124,58,237,0.65)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
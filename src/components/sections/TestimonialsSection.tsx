"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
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
  const [isDragging, setIsDragging] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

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

  const totalItems = TESTIMONIALS_DATA.length;

  const currentMobileItem =
    totalItems > 0 ? TESTIMONIALS_DATA[activeIndex % totalItems] : null;

  const orderedDesktopItems = useMemo(() => {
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

  const handlePrev = () => {
    if (totalItems <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const handleNext = () => {
    if (totalItems <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalItems);
  };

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

  const renderAuthorAndCard = (
    item: (typeof TESTIMONIALS_DATA)[number],
    options: { isEdgeCard?: boolean; fullWidthMobile?: boolean }
  ) => {
    const { isEdgeCard = false, fullWidthMobile = false } = options;
    const hasAvatarError = avatarErrors[item.id];
    const imageUrl = item.avatarSrc || item.avatar || "";
    const ratingCount = Math.min(5, Math.max(0, Number(item.rating) || 0));
    const initials = item.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    return (
      <>
        <div className="relative">
          <div
            className={`rounded-2xl border p-5 sm:p-7 transition-colors duration-300 ${
              isLight
                ? isEdgeCard
                  ? "border-[#E6C9B3] bg-white"
                  : "border-[#FF6B1A]/55 bg-white shadow-[0_14px_34px_rgba(24,19,16,0.08)]"
                : isEdgeCard
                  ? "border-white/[0.08] bg-gradient-to-b from-[#16100C] via-[#0C0907] to-[#080605]"
                  : "border-[#9C5221]/75 bg-gradient-to-b from-[#16100C] via-[#0C0907] to-[#080605] shadow-[0_0_32px_rgba(217,107,39,0.08)]"
            }`}
          >
            <div
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 ${
                isLight
                  ? "border-[#FDBA74] bg-[#FFF7ED]"
                  : "border-white/10 bg-[#1B1715]"
              }`}
            >
              {Array.from({ length: ratingCount }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className={`h-3.5 w-3.5 ${
                    isLight
                      ? "fill-[#EA580C] text-[#EA580C]"
                      : "fill-white text-white"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <p
              className={`mt-4 text-[12.5px] leading-[1.68] ${
                isLight ? "text-[#2C241E]" : "text-zinc-200"
              } ${fullWidthMobile ? "min-h-0" : "min-h-[108px]"}`}
            >
              &ldquo;{item.quote}&rdquo;
            </p>
          </div>

          <div
            aria-hidden="true"
            className={`ml-6 h-0 w-0 border-x-[9px] border-t-[10px] border-x-transparent transition-colors duration-300 ${
              isLight ? "border-t-white" : "border-t-[#191513]"
            }`}
          />
        </div>

        <div className="mt-2.5 flex items-center gap-3 px-1">
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition-colors duration-300 ${
              isEdgeCard
                ? isLight
                  ? "border-[#D6C2B2] bg-[#EFE6DC]"
                  : "border-zinc-600/50 bg-zinc-800"
                : isLight
                  ? "border-[#EA580C] bg-[#EFE6DC]"
                  : "border-[#F97316] bg-zinc-800"
            }`}
          >
            {!hasAvatarError && imageUrl ? (
              <Image
                src={imageUrl}
                alt={item.name}
                fill
                sizes="44px"
                onError={() => handleAvatarError(item.id)}
                className="object-cover grayscale"
              />
            ) : (
              <span
                className={`text-xs font-bold ${
                  isLight ? "text-[#181310]" : "text-white"
                }`}
              >
                {initials}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h3
              className={`truncate text-sm font-bold tracking-tight transition-colors duration-300 ${
                isEdgeCard
                  ? isLight
                    ? "text-[#9A4E22]"
                    : "text-[#C86D38]"
                  : isLight
                    ? "text-[#D94E07]"
                    : "text-[#FF6B1A]"
              }`}
            >
              {item.name}
            </h3>
            <p
              className={`truncate text-[11px] ${
                isLight ? "text-[#6B5D52]" : "text-zinc-400"
              }`}
            >
              {item.role}
            </p>
          </div>
        </div>
      </>
    );
  };

  return (
    <section
      id="testimonials"
      aria-label="Client Feedback and Testimonials"
      className={`relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top & Center Warm Ambient Glows */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full blur-[130px] ${
          isLight ? "bg-[#FF6B1A]/12" : "bg-[#B45309]/20"
        }`}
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
                fill={isLight ? "#EA580C" : "#D96B27"}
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

          <span
            className={`inline-block rounded-md border px-3 py-1 text-[11px] font-medium ${
              isLight
                ? "border-[#E6C9B3] bg-white text-[#4A3F37] shadow-2xs"
                : "border-white/10 bg-[#181310] text-zinc-300"
            }`}
          >
            Testimonial
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Client feedback on our
          </h2>

          <p
            className={`mt-1 text-xl font-bold tracking-tight sm:text-2xl lg:text-[28px] ${
              isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
            }`}
          >
            Cheap SMM Panel Services
          </p>

          <p
            className={`mx-auto mt-3 max-w-lg text-xs leading-relaxed sm:text-[13px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            Nothing speaks louder than the voices of satisfied customers. At
            inforisen, we pride ourselves on the positive impacts we&apos;ve
            made on our clients.
          </p>
        </motion.div>

        {/* Mobile & Tablet (< lg): Single Full-Width Readable Card + Controls */}
        <div className="mt-10 px-4 lg:hidden">
          {currentMobileItem && (
            <motion.div
              key={currentMobileItem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-md"
            >
              {renderAuthorAndCard(currentMobileItem, {
                isEdgeCard: false,
                fullWidthMobile: true,
              })}
            </motion.div>
          )}

          {totalItems > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                  isLight
                    ? "border-[#E6C9B3] bg-white text-[#2C241E] hover:border-[#FF6B1A] hover:text-[#E05309]"
                    : "border-white/10 bg-[#16110E] text-zinc-200 hover:border-[#FF6B1A]/60 hover:text-white"
                }`}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5">
                {TESTIMONIALS_DATA.map((entry, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Testimonial ${idx + 1}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "w-5 bg-[#FF6B1A]"
                          : isLight
                            ? "w-2 bg-[#D6C2B2] hover:bg-[#B89F8B]"
                            : "w-2 bg-zinc-600 hover:bg-zinc-400"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                  isLight
                    ? "border-[#E6C9B3] bg-white text-[#2C241E] hover:border-[#FF6B1A] hover:text-[#E05309]"
                    : "border-white/10 bg-[#16110E] text-zinc-200 hover:border-[#FF6B1A]/60 hover:text-white"
                }`}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Desktop (lg+): Horizontal Cards Row (2 Center Highlighted + 2 Edge Dimmed Cards) */}
        <div className="mt-12 hidden items-start justify-center gap-6 overflow-hidden px-2 lg:flex xl:gap-7">
          {orderedDesktopItems.map(({ item, slotIndex }) => {
            const isEdgeCard = slotIndex === 0 || slotIndex === 3;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{
                  opacity: isEdgeCard ? (isLight ? 0.55 : 0.34) : 1,
                  scale: isEdgeCard ? 0.985 : 1,
                }}
                transition={{
                  layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.35, ease: "easeOut" },
                  scale: { duration: 0.35, ease: "easeOut" },
                }}
                onClick={() => {
                  if (slotIndex === 3) {
                    handleNext();
                  } else if (slotIndex === 0) {
                    handlePrev();
                  }
                }}
                className={`flex shrink-0 flex-col ${
                  isEdgeCard
                    ? "w-[300px] cursor-pointer xl:w-[340px]"
                    : "w-[390px] xl:w-[420px]"
                }`}
              >
                {renderAuthorAndCard(item, { isEdgeCard })}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Scrubber / Progress Track (Desktop) */}
        <div className="mx-auto mt-12 hidden max-w-4xl px-6 sm:px-10 lg:block">
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Testimonial slider progress"
            aria-valuemin={1}
            aria-valuemax={totalItems}
            aria-valuenow={activeIndex + 1}
            onPointerDown={(e) => {
              setIsDragging(true);
              updateIndexFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging) return;
              updateIndexFromClientX(e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            onClick={(e) => updateIndexFromClientX(e.clientX)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                handleNext();
              } else if (e.key === "ArrowLeft") {
                handlePrev();
              }
            }}
            className="relative flex h-5 cursor-pointer items-center select-none"
          >
            <div
              className={`relative h-[3px] w-full rounded-full ${
                isLight ? "bg-[#E6D6C8]" : "bg-zinc-800"
              }`}
            >
              <div className="grid h-full grid-cols-4">
                <span
                  className={`border-r ${
                    isLight ? "border-[#CBB5A3]/70" : "border-zinc-500/50"
                  }`}
                />
                <span
                  className={`border-r ${
                    isLight ? "border-[#CBB5A3]/70" : "border-zinc-500/50"
                  }`}
                />
                <span
                  className={`border-r ${
                    isLight ? "border-[#CBB5A3]/70" : "border-zinc-500/50"
                  }`}
                />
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
              <div
                className={`h-3.5 w-3.5 rounded-full border-2 border-[#7C3AED] shadow-[0_0_10px_rgba(124,58,237,0.65)] ${
                  isLight ? "bg-white" : "bg-[#070504]"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
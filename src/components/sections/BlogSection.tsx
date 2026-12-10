"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { BLOG_POSTS_DATA } from "@/data/landingData";
import { GlowButton } from "@/components/ui/GlowButton";
import type { BlogPostItem } from "@/types/landing";

const TOP_SPARKLES = [
  { size: "h-2 w-2", delay: 0 },
  { size: "h-3 w-3", delay: 0.35 },
  { size: "h-4 w-4", delay: 0.7 },
  { size: "h-2.5 w-2.5", delay: 1.05 },
  { size: "h-2 w-2", delay: 1.4 },
];

export const BlogSection: React.FC = () => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [selectedPost, setSelectedPost] = useState<BlogPostItem | null>(null);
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

  useEffect(() => {
    if (!selectedPost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPost(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPost]);

  return (
    <section
      id="blogs"
      aria-label="Recently Posted Blog"
      className={`relative scroll-mt-24 overflow-hidden py-20 sm:py-28 transition-colors duration-300 ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {/* Top & Side Warm Ambient Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[760px] -translate-x-1/2 rounded-full bg-[#B45309]/18 blur-[135px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -left-24 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[#B45309]/18 blur-[130px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[300px] w-[680px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/10 blur-[125px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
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
            Our Blogs
          </span>

          <h2
            className={`mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] ${
              isLight ? "text-[#181310]" : "text-white"
            }`}
          >
            Recently Posted{" "}
            <span className={isLight ? "text-[#E05309]" : "text-[#FF6B1A]"}>
              Blog
            </span>
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl text-xs leading-relaxed sm:text-[13px] ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </motion.div>

        {/* 3 Blog Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {BLOG_POSTS_DATA.map((post, index) => {
            const hasError = imgErrors[post.id];

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col text-left"
              >
                {/* Thumbnail Box + Bottom-Right Category Pill */}
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  aria-label={`Read ${post.title}`}
                  className={`relative aspect-[16/10.5] w-full cursor-pointer overflow-hidden rounded-2xl border text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                    isLight
                      ? "border-[#E6C9B3] bg-white shadow-[0_10px_24px_rgba(24,19,16,0.06)]"
                      : "border-white/[0.08] bg-[#161210]"
                  }`}
                >
                  {!hasError ? (
                    <Image
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      onError={() => handleImgError(post.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center text-xs font-semibold ${
                        isLight
                          ? "bg-gradient-to-br from-[#F6ECE3] via-[#EFE3D8] to-[#E6D6C8] text-[#4A3F37]"
                          : "bg-gradient-to-br from-[#2A1A12] via-[#171210] to-[#0D0A09] text-zinc-300"
                      }`}
                    >
                      {post.badge}
                    </div>
                  )}

                  {/* Bottom-Right Tag Badge */}
                  <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-md bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#18181B] shadow-md">
                    {post.badge}
                  </span>
                </button>

                {/* Date */}
                <p
                  className={`mt-4 text-[11px] font-medium ${
                    isLight ? "text-[#6B5D52]" : "text-zinc-400"
                  }`}
                >
                  {post.date}
                </p>

                {/* Orange Article Title */}
                <h3
                  className={`mt-1.5 text-[14.5px] font-bold leading-[1.4] tracking-tight transition-colors ${
                    isLight
                      ? "text-[#D94E07] group-hover:text-[#B83F04]"
                      : "text-[#FF6B1A] group-hover:text-[#FF8542]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="cursor-pointer text-left focus:outline-none focus-visible:underline"
                  >
                    {post.title}
                  </button>
                </h3>

                {/* Excerpt */}
                <p
                  className={`mt-2 line-clamp-3 text-[11.5px] leading-[1.65] ${
                    isLight ? "text-[#4A3F37]" : "text-zinc-300"
                  }`}
                >
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <div className="mt-auto pt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isLight
                        ? "text-[#181310] hover:text-[#E05309]"
                        : "text-white hover:text-[#FF6B1A]"
                    }`}
                  >
                    <span>Read More</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 ${
                        isLight ? "text-[#E05309]" : "text-[#FF6B1A]"
                      }`}
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Centered CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11 flex justify-center"
        >
          <GlowButton
            variant="primary"
            href="#blogs"
            className="rounded-lg px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>View Our All Blog Post</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </GlowButton>
        </motion.div>
      </div>

      {/* Blog Article Preview Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm ${
              isLight ? "bg-[#181310]/55" : "bg-black/80"
            }`}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-xl rounded-2xl border p-6 text-left shadow-2xl ${
                isLight
                  ? "border-[#E6C9B3] bg-[#FFFDFB] text-[#181310]"
                  : "border-[#8A461C]/60 bg-[#120D0A] text-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close blog preview"
                className={`absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  isLight
                    ? "border-[#E6C9B3] bg-[#FAF6F1] text-[#4A3F37] hover:text-[#181310]"
                    : "border-white/10 bg-[#1B1410] text-zinc-300 hover:text-white"
                }`}
              >
                <X className="h-4 w-4" />
              </button>

              <div
                className={`flex items-center gap-2.5 text-[11px] ${
                  isLight ? "text-[#6B5D52]" : "text-zinc-400"
                }`}
              >
                <span
                  className={`rounded px-2 py-0.5 font-semibold ${
                    isLight
                      ? "bg-[#FF6B1A]/12 text-[#D94E07]"
                      : "bg-[#FF6B1A]/15 text-[#FF6B1A]"
                  }`}
                >
                  {selectedPost.badge}
                </span>
                <span>{selectedPost.date}</span>
              </div>

              <h3
                id="blog-modal-title"
                className={`mt-3 pr-8 text-lg font-bold leading-snug ${
                  isLight ? "text-[#181310]" : "text-white"
                }`}
              >
                {selectedPost.title}
              </h3>

              <p
                className={`mt-3 text-xs leading-[1.75] sm:text-sm ${
                  isLight ? "text-[#4A3F37]" : "text-zinc-300"
                }`}
              >
                {selectedPost.content}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlowButtonProps } from "@/data/landingData";

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = "primary",
  href,
  className = "",
  onClick,
  type = "button",
  ...rest
}) => {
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

  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 select-none overflow-hidden cursor-pointer";

  const variantClasses =
    variant === "primary"
      ? "btn-orange-glow text-white"
      : isLight
        ? "border border-[#E6C9B3] bg-white/90 text-[#181310] shadow-2xs hover:border-[#FF6B1A] hover:bg-[#FFF8F2] hover:text-[#E05309]"
        : "btn-dark-glass text-zinc-200 hover:text-white";

  const content = (
    <>
      {/* Subtle Shimmer Sweep on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        className={`group ${baseClasses} ${variantClasses} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      className={`group ${baseClasses} ${variantClasses} ${className}`}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {content}
    </motion.button>
  );
};
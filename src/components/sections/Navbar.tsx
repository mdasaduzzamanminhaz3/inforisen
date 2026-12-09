"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/landingData";
import Link from "next/link";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDayMode, setIsDayMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "pt-3 px-3 sm:px-6 lg:px-8" : "pt-4 px-3 sm:px-6 lg:px-8"
      }`}
    >
      <div
        className={`relative mx-auto max-w-6xl overflow-hidden rounded-2xl md:rounded-full border transition-all duration-300 ${
          scrolled
            ? "border-[#FF6B1A]/25 bg-[#0C0907]/90 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.88),0_0_24px_rgba(243,88,10,0.12)]"
            : "border-white/[0.08] bg-[#0B0806]/80 backdrop-blur-md px-4 sm:px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        }`}
      >
        {/* Subtle Bottom Center Warm Amber Glow Contained Inside Curve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full overflow-hidden"
        >
          <div className="mx-auto h-20 w-[420px] translate-y-12 rounded-full bg-[#D97724]/20 blur-2xl" />
        </div>

        <div className="relative flex items-center justify-between">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            className="group flex items-center text-[21px] font-extrabold tracking-tight text-white"
          >
            <span className="transition-colors duration-300 group-hover:text-[#FF7A2F]">
              Inforisen
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHash(item.href)}
                  className={`relative text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive ? "text-white" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-dot"
                      className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FF6B1A] shadow-[0_0_8px_#FF6B1A]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Lock + Sign Up + Desert Day/Night Toggle */}
          <div className="flex items-center gap-3.5">
            <a
              href="#hero"
              className="hidden sm:inline-flex items-center gap-2 text-[13.5px] font-semibold text-white hover:text-[#FF7A2F] transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-zinc-300" />
              <span>Sign Up</span>
            </a>

            {/* Custom Illustrated Desert Sun/Moon Pill Toggle */}
            <button
              type="button"
              aria-label="Toggle Theme Switch"
              onClick={() => setIsDayMode(!isDayMode)}
              className="relative h-8 w-[68px] overflow-hidden rounded-full border border-amber-400/40 p-1 shadow-inner transition-all duration-500 cursor-pointer"
              style={{
                background: isDayMode
                  ? "linear-gradient(135deg, #FDE68A 0%, #F59E0B 55%, #D97706 100%)"
                  : "linear-gradient(135deg, #0F172A 0%, #1E1B4B 60%, #312E81 100%)",
              }}
            >
              {/* Desert Dunes & Camel Silhouette SVG Background */}
              <svg
                viewBox="0 0 68 32"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                {isDayMode ? (
                  <>
                    <path
                      d="M27 8C28 7 29 7 30 8C31 7 32 7 33 8"
                      stroke="#B45309"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 24C10 18 22 20 34 25C46 29 58 23 68 21V32H0V24Z"
                      fill="#FBBF24"
                      fillOpacity="0.65"
                    />
                    <path
                      d="M0 27C14 23 26 27 40 25C52 23 60 26 68 27V32H0V27Z"
                      fill="#B45309"
                      fillOpacity="0.7"
                    />
                    <path
                      d="M17 25.5V23.5L18 22.8L19.2 23.5L20.2 22.7L21.2 23.5V25.5H20.6V24.3H19.8V25.5H18.4V24.3H17.6V25.5H17Z"
                      fill="#78350F"
                    />
                  </>
                ) : (
                  <>
                    <circle cx="42" cy="9" r="1" fill="#FDE68A" />
                    <circle cx="52" cy="14" r="1.2" fill="#FFFFFF" />
                    <circle cx="48" cy="22" r="0.8" fill="#FDE68A" />
                    <path
                      d="M0 26C16 21 34 28 68 23V32H0V26Z"
                      fill="#090D16"
                      fillOpacity="0.8"
                    />
                  </>
                )}
              </svg>

              {/* Sliding Sun / Moon Knob */}
              <motion.div
                animate={{ x: isDayMode ? 34 : 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
              >
                {isDayMode ? (
                  <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 ring-2 ring-amber-300/60" />
                ) : (
                  <span className="h-3.5 w-3.5 rounded-full bg-slate-800 shadow-[inset_-3px_-2px_0_0_#FDE047]" />
                )}
              </motion.div>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex md:hidden items-center justify-center rounded-xl border border-white/10 bg-[#16110E] p-2 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/10 mt-3 pt-4 pb-2"
            >
              <div className="flex flex-col space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.href);
                      setMobileMenuOpen(false);
                    }}
                    className="text-sm font-medium text-zinc-300 hover:text-[#FF6B1A] transition-colors py-1"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2 border-t border-white/10">
                  <Link
                    href="#hero"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl btn-orange-glow py-2.5 text-sm font-semibold text-white"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/landingData";
import Link from "next/link";

const THEME_STORAGE_KEY = "inforisen-theme";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDayMode, setIsDayMode] = useState(false);

  const clickLockRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyTheme = useCallback((dayMode: boolean) => {
    const themeValue = dayMode ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", themeValue);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeValue);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const initialDayMode = savedTheme === "light";
      setIsDayMode(initialDayMode);
      document.documentElement.setAttribute(
        "data-theme",
        initialDayMode ? "light" : "dark"
      );
    } catch {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDayMode((prev) => {
      const nextDayMode = !prev;
      applyTheme(nextDayMode);
      return nextDayMode;
    });
  }, [applyTheme]);

  const lockActiveHash = useCallback((href: string) => {
    setActiveHash(href);
    setMobileMenuOpen(false);

    if (href.startsWith("#")) {
      clickLockRef.current = true;
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = setTimeout(() => {
        clickLockRef.current = false;
      }, 800);
    }
  }, []);

  const handleMobileNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) {
        setMobileMenuOpen(false);
        return;
      }

      e.preventDefault();
      const targetId = href.slice(1);
      lockActiveHash(href);
      setMobileMenuOpen(false);

      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }

      scrollTimerRef.current = setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", href);
        }
      }, 150);
    },
    [lockActiveHash]
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const hashItems = NAV_ITEMS.filter((item) => item.href.startsWith("#"));
    const sectionEntries = hashItems
      .map((item) => {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        return el ? { href: item.href, el } : null;
      })
      .filter(
        (entry): entry is { href: string; el: HTMLElement } => entry !== null
      );

    if (sectionEntries.length === 0) return;

    const updateActiveFromScroll = () => {
      if (clickLockRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (atBottom) {
        const lastEntry = sectionEntries[sectionEntries.length - 1];
        if (lastEntry) {
          setActiveHash(lastEntry.href);
        }
        return;
      }

      const scrollMarker = window.scrollY + 180;
      let currentHref = sectionEntries[0].href;

      for (const entry of sectionEntries) {
        const top = entry.el.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollMarker) {
          currentHref = entry.href;
        }
      }

      setActiveHash(currentHref);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLockRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        } else {
          updateActiveFromScroll();
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionEntries.forEach(({ el }) => observer.observe(el));
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
      }
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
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
        className={`relative mx-auto max-w-6xl rounded-2xl lg:rounded-full border transition-all duration-300 ${
          isDayMode
            ? scrolled
              ? "border-[#FF6B1A]/35 bg-[#FFFDFB]/95 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_12px_32px_rgba(24,19,16,0.1),0_0_20px_rgba(255,107,26,0.08)]"
              : "border-[#E6C9B3] bg-[#FFFDFB]/90 backdrop-blur-md px-4 sm:px-6 py-3 shadow-[0_8px_24px_rgba(24,19,16,0.07)]"
            : scrolled
              ? "border-[#FF6B1A]/25 bg-[#0C0907]/92 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.88),0_0_24px_rgba(243,88,10,0.12)]"
              : "border-white/[0.08] bg-[#0B0806]/85 backdrop-blur-md px-4 sm:px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        }`}
      >
        {/* Subtle Bottom Center Warm Amber Glow Contained Inside Curve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full overflow-hidden rounded-2xl lg:rounded-full"
        >
          <div
            className={`mx-auto h-20 w-[420px] translate-y-12 rounded-full blur-2xl ${
              isDayMode ? "bg-[#FF6B1A]/12" : "bg-[#D97724]/20"
            }`}
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={() => lockActiveHash("#home")}
            className={`group flex shrink-0 items-center text-lg sm:text-[21px] font-extrabold tracking-tight transition-colors ${
              isDayMode ? "text-[#181310]" : "text-white"
            }`}
          >
            <span className="transition-colors duration-300 group-hover:text-[#FF7A2F]">
              Inforisen
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => lockActiveHash(item.href)}
                  className={`relative whitespace-nowrap text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? isDayMode
                        ? "text-[#E05309]"
                        : "text-white"
                      : isDayMode
                        ? "text-[#4A3F37] hover:text-[#181310]"
                        : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-dot"
                      transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 32,
                      }}
                      className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FF6B1A] shadow-[0_0_8px_#FF6B1A]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Lock + Sign Up + Desert Day/Night Toggle + Mobile/Tablet Menu */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
            <a
              href="#home"
              onClick={() => lockActiveHash("#home")}
              className={`hidden sm:inline-flex items-center gap-2 whitespace-nowrap text-[13.5px] font-semibold transition-colors hover:text-[#FF7A2F] ${
                isDayMode ? "text-[#181310]" : "text-white"
              }`}
            >
              <Lock
                className={`h-3.5 w-3.5 ${
                  isDayMode ? "text-[#4A3F37]" : "text-zinc-300"
                }`}
                aria-hidden="true"
              />
              <span>Sign Up</span>
            </a>

            {/* Custom Illustrated Desert Sun/Moon Pill Toggle */}
            <button
              type="button"
              aria-label="Toggle Theme Switch"
              aria-pressed={isDayMode}
              onClick={handleToggleTheme}
              className="relative h-7 w-[58px] sm:h-8 sm:w-[68px] shrink-0 overflow-hidden rounded-full border border-amber-400/40 p-1 shadow-inner transition-all duration-500 cursor-pointer"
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
                aria-hidden="true"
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
                animate={{ x: isDayMode ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className="relative z-10 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
              >
                {isDayMode ? (
                  <span className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 ring-2 ring-amber-300/60" />
                ) : (
                  <span className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-slate-800 shadow-[inset_-3px_-2px_0_0_#FDE047]" />
                )}
              </motion.div>
            </button>

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`inline-flex lg:hidden items-center justify-center rounded-xl border p-2 transition-colors cursor-pointer ${
                isDayMode
                  ? "border-[#E6C9B3] bg-[#FAF6F1] text-[#4A3F37] hover:border-[#FF6B1A]/60 hover:text-[#181310]"
                  : "border-white/10 bg-[#16110E] text-zinc-300 hover:border-[#FF6B1A]/50 hover:text-white"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`relative z-10 lg:hidden overflow-hidden border-t mt-3 pt-3 pb-2 ${
                isDayMode ? "border-[#E6C9B3]" : "border-white/10"
              }`}
            >
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col space-y-1"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeHash === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleMobileNavClick(e, item.href)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#FF6B1A]/15 text-[#E05309]"
                          : isDayMode
                            ? "text-[#2C241E] hover:bg-[#F3EAE0] hover:text-[#E05309]"
                            : "text-zinc-200 hover:bg-white/5 hover:text-[#FF6B1A]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                      )}
                    </a>
                  );
                })}
                <div
                  className={`pt-2 mt-1 border-t ${
                    isDayMode ? "border-[#E6C9B3]" : "border-white/10"
                  }`}
                >
                  <Link
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      lockActiveHash("#home");
                      setMobileMenuOpen(false);
                      const homeEl = document.getElementById("home");
                      if (homeEl) {
                        homeEl.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E85D0C] to-[#FF6B1A] py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,107,26,0.35)] hover:brightness-110 transition-all"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
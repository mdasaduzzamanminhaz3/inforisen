"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Send, Globe } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Sign Up", href: "#home" },
];

const HELP_LINKS = [
  { label: "API", href: "#features" },
  { label: "Payment Method", href: "#payment-gateways" },
  { label: "Blog", href: "#blogs" },
  { label: "Tutorial Video", href: "#how-it-works" },
];

const OUR_SERVICES_LINKS = [
  { label: "Facebook SMM Panel", href: "#services" },
  { label: "Youtube SMM Channel", href: "#services" },
  { label: "TikTok SMM Channel", href: "#services" },
  { label: "X(Twitter) SMM Channel", href: "#services" },
  { label: "Telegram SMM Channel", href: "#services" },
  { label: "Spotify SMM Channel", href: "#services" },
];

const SERVICE_AREA_LINKS = [
  { label: "SMM Panel BD", href: "#country-panels" },
  { label: "SMM Panel UK", href: "#country-panels" },
  { label: "SMM Panel India", href: "#country-panels" },
  { label: "SMM Panel Indonesia", href: "#country-panels" },
  { label: "SMM Panel Thailand", href: "#country-panels" },
  { label: "SMM Panel Pakistan", href: "#country-panels" },
];

type SocialId =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "x"
  | "telegram"
  | "youtube";

const SOCIAL_ITEMS: Array<{
  id: SocialId;
  label: string;
  href: string;
  darkBadgeClass: string;
  lightBadgeClass: string;
}> = [
  {
    id: "facebook",
    label: "Facebook",
    href: "#footer",
    darkBadgeClass: "bg-[#2563EB]/20 text-[#60A5FA] border-[#3B82F6]/30",
    lightBadgeClass: "bg-white text-[#1D4ED8] border-[#E6C9B3] shadow-2xs",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "#footer",
    darkBadgeClass: "bg-[#DB2777]/20 text-[#F472B6] border-[#EC4899]/30",
    lightBadgeClass: "bg-white text-[#BE185D] border-[#E6C9B3] shadow-2xs",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "#footer",
    darkBadgeClass: "bg-[#0284C7]/20 text-[#38BDF8] border-[#0EA5E9]/30",
    lightBadgeClass: "bg-white text-[#0369A1] border-[#E6C9B3] shadow-2xs",
  },
  {
    id: "x",
    label: "X",
    href: "#footer",
    darkBadgeClass: "bg-white/10 text-zinc-200 border-white/15",
    lightBadgeClass: "bg-white text-[#181310] border-[#E6C9B3] shadow-2xs",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "#footer",
    darkBadgeClass: "bg-[#0EA5E9]/20 text-[#7DD3FC] border-[#38BDF8]/30",
    lightBadgeClass: "bg-white text-[#0284C7] border-[#E6C9B3] shadow-2xs",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "#footer",
    darkBadgeClass: "bg-[#DC2626]/20 text-[#F87171] border-[#EF4444]/30",
    lightBadgeClass: "bg-white text-[#B91C1C] border-[#E6C9B3] shadow-2xs",
  },
];

const renderSocialIcon = (id: SocialId) => {
  switch (id) {
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H6v3.2h2.8V22h4.7z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-none stroke-current"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M6.9 8.5H3.8V19h3.1V8.5zM5.3 4a1.8 1.8 0 100 3.6A1.8 1.8 0 005.3 4zM19.8 13c0-2.9-1.6-4.8-4.1-4.8-1.9 0-2.8 1-3.3 1.8V8.5H9.3c0 .9 0 10.5 0 10.5h3.1v-5.9c0-.3 0-.6.1-.8.2-.6.8-1.3 1.8-1.3 1.3 0 1.8 1 1.8 2.4V19H19.8V13z" />
        </svg>
      );
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.3l-4.9-6.4L5.7 21H2.6l7.3-8.4L2 3h6.4l4.4 5.9L18.2 3zm-1.1 16.1h1.7L7.5 4.8H5.7l11.4 14.3z" />
        </svg>
      );
    case "telegram":
      return <Send className="h-3.5 w-3.5" aria-hidden="true" />;
    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M21.6 7.2a2.9 2.9 0 00-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 00-2 2A30 30 0 002 12a30 30 0 00.4 4.8 2.9 2.9 0 002 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 002-2A30 30 0 0022 12a30 30 0 00-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    default:
      return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
  }
};

export const Footer: React.FC = () => {
  const [logoError, setLogoError] = useState(false);
  const [fullLogoError, setFullLogoError] = useState(false);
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

  const headingClass = `text-xs font-bold ${
    isLight ? "text-[#D94E07]" : "text-[#FF6B1A]"
  }`;
  const linkClass = `transition-colors ${
    isLight ? "hover:text-[#181310]" : "hover:text-white"
  }`;

  return (
    <footer
      id="footer"
      aria-label="Site Footer"
      className={`relative w-full scroll-mt-24 overflow-hidden border-t pt-16 sm:pt-20 transition-colors duration-300 ${
        isLight
          ? "border-[#E6C9B3] bg-[#FAF6F1] text-[#181310]"
          : "border-white/[0.06] bg-[#070504] text-white"
      }`}
    >
      {/* Top & Bottom Full-Width Warm Ambient Glows */}
      {!isLight ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/3 h-[320px] w-[620px] rounded-full bg-[#B45309]/14 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/2 h-[380px] w-full max-w-[1280px] -translate-x-1/2 rounded-full bg-[#D97706]/24 blur-[130px]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/2 h-[320px] w-full max-w-[1100px] -translate-x-1/2 rounded-full bg-[#FF6B1A]/12 blur-[130px]"
        />
      )}

      {/* Full-Width Inner Wrapper with Responsive Edge Padding */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Top Row: Brand Logo + Description (Left) & Social Media Tiles (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 pb-10 md:flex-row md:items-start"
        >
          <div className="max-w-md">
            <a href="#home" className="inline-flex items-center">
              {!logoError ? (
                <Image
                  src="/images/footer-logo.png"
                  alt="Inforisen"
                  width={156}
                  height={40}
                  sizes="156px"
                  onError={() => setLogoError(true)}
                  className="h-9 w-auto object-contain sm:h-10"
                />
              ) : (
                <span
                  className={`text-2xl font-extrabold tracking-tight ${
                    isLight ? "text-[#D94E07]" : "text-[#A85527]"
                  }`}
                >
                  Inforisen
                </span>
              )}
            </a>

            <p
              className={`mt-3 text-xs leading-[1.68] ${
                isLight ? "text-[#4A3F37]" : "text-zinc-400"
              }`}
            >
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div className="md:text-right">
            <p
              className={`text-xs font-semibold ${
                isLight ? "text-[#181310]" : "text-white"
              }`}
            >
              Follow Us On Social Media
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 md:justify-end">
              {SOCIAL_ITEMS.map(
                ({ id, label, href, darkBadgeClass, lightBadgeClass }) => (
                  <motion.a
                    key={id}
                    href={href}
                    aria-label={label}
                    whileHover={{ y: -2, scale: 1.05 }}
                    className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
                      isLight ? lightBadgeClass : darkBadgeClass
                    }`}
                  >
                    {renderSocialIcon(id)}
                  </motion.a>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Full-Width Warm Divider Line */}
        <div
          className={`h-px w-full bg-gradient-to-r from-transparent to-transparent ${
            isLight ? "via-[#E05309]/35" : "via-[#8A461C]/65"
          }`}
        />

        {/* Middle 5-Column Directory */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-6 py-12 sm:grid-cols-3 sm:gap-8 lg:grid-cols-5"
        >
          {/* Column 1: Address & Email */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className={headingClass}>Address</h3>
            <p
              className={`mt-3 text-xs leading-[1.65] ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              Daffodil Smart City, Birulia, Savar,
              <span className="block">Dhaka-1216, Bangladesh</span>
            </p>

            <h4 className={`mt-4 ${headingClass}`}>Email</h4>
            <a
              href="mailto:info@dummy.com"
              className={`mt-1.5 inline-block text-xs ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              } ${linkClass}`}
            >
              info@dummy.com
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className={headingClass}>Quick Links</h3>
            <ul
              className={`mt-3 space-y-2.5 text-xs ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h3 className={headingClass}>Help</h3>
            <ul
              className={`mt-3 space-y-2.5 text-xs ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              {HELP_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Services */}
          <div>
            <h3 className={headingClass}>Our Services</h3>
            <ul
              className={`mt-3 space-y-2.5 text-xs ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              {OUR_SERVICES_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Service Area */}
          <div>
            <h3 className={headingClass}>Service Area</h3>
            <ul
              className={`mt-3 space-y-2.5 text-xs ${
                isLight ? "text-[#4A3F37]" : "text-zinc-300"
              }`}
            >
              {SERVICE_AREA_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Full-Width Copyright & Legal Sub-Bar */}
        <div
          className={`flex flex-col items-start justify-between gap-3 border-t py-5 text-[11px] sm:flex-row sm:items-center ${
            isLight
              ? "border-[#E6C9B3] text-[#6B5D52]"
              : "border-white/[0.08] text-zinc-400"
          }`}
        >
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>

          <div
            className={`flex items-center gap-5 ${
              isLight ? "text-[#4A3F37]" : "text-zinc-300"
            }`}
          >
            <a
              href="#footer"
              className={`transition-colors ${
                isLight ? "hover:text-[#D94E07]" : "hover:text-[#FF6B1A]"
              }`}
            >
              Privacy Policy
            </a>
            <a
              href="#footer"
              className={`transition-colors ${
                isLight ? "hover:text-[#D94E07]" : "hover:text-[#FF6B1A]"
              }`}
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Full-Width Oversized Brand Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-2 w-full overflow-hidden pt-2"
      >
        {!fullLogoError ? (
          <div className="relative">
            <Image
              src="/images/footer-full-logo-image.png"
              alt="Inforisen"
              width={1920}
              height={360}
              sizes="100vw"
              onError={() => setFullLogoError(true)}
              className={`h-auto w-full object-cover object-bottom ${
                isLight ? "opacity-85" : "opacity-100"
              }`}
            />
            {isLight && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#FAF6F1]/25 mix-blend-lighten"
              />
            )}
          </div>
        ) : (
          <div
            className={`w-full py-6 text-center text-[15vw] leading-none font-extrabold tracking-tight select-none ${
              isLight ? "text-[#D94E07]/25" : "text-[#8A461C]/45"
            }`}
          >
            Inforisen
          </div>
        )}
      </motion.div>
    </footer>
  );
};
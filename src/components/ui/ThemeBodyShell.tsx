"use client";

import React, { useSyncExternalStore } from "react";

interface ThemeBodyShellProps {
  children: React.ReactNode;
}

const subscribeToTheme = (callback: () => void) => {
  if (typeof document === "undefined") return () => {};

  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
};

const getThemeSnapshot = (): boolean => {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute("data-theme") === "light";
};

const getServerSnapshot = (): boolean => false;

export const ThemeBodyShell: React.FC<ThemeBodyShellProps> = ({
  children,
}) => {
  const isLight = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  return (
    <body
      suppressHydrationWarning
      className={`font-sans min-h-full flex flex-col transition-colors duration-300 selection:bg-[#FF6B1A] selection:text-white ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {children}
    </body>
  );
};
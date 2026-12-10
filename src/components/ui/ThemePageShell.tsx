"use client";

import React, { useEffect, useState } from "react";

interface ThemePageShellProps {
  children: React.ReactNode;
}

export const ThemePageShell: React.FC<ThemePageShellProps> = ({
  children,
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

  return (
    <div
      className={`min-h-screen overflow-x-clip transition-colors duration-300 selection:bg-[#FF6B1A] selection:text-white ${
        isLight ? "bg-[#FAF6F1] text-[#181310]" : "bg-[#070504] text-white"
      }`}
    >
      {children}
    </div>
  );
};
import type { Metadata } from "next";
import "./globals.css";
import { ThemeBodyShell } from "@/components/ui/ThemeBodyShell";

export const metadata: Metadata = {
  title: "Inforisen | World's Best and Cheapest SMM Panel Services Provider",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K.",
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = window.localStorage.getItem("inforisen-theme");
    var theme = saved === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <ThemeBodyShell>{children}</ThemeBodyShell>
    </html>
  );
}
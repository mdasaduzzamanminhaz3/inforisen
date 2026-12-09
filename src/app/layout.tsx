import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inforisen | World's Best and Cheapest SMM Panel Services Provider",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="font-sans min-h-full flex flex-col bg-[#070504] text-white selection:bg-[#FF6B1A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
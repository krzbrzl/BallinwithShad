import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";

import "./globals.css";

/*
 * TYPOGRAPHY — `next/font` loads files at build time. Swap families or weights here
 * to change the vibe across every screen that uses `--font-sans` / `--font-display`.
 */
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ballin Workshop — UI starter",
  description: "Single-page Next.js + Tailwind + ShadCN sandbox for designers learning components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}

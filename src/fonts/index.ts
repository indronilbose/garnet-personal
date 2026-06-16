/**
 * fonts/index.ts
 *
 * Single source of truth for Helvetica Neue (local font).
 * Uses next/font/local so Next.js can self-host, subset, and
 * preload the files automatically — zero layout shift, zero
 * external request.
 *
 * Usage in layout.tsx:
 *   import { helveticaNeue } from "@/fonts";
 *   <html className={helveticaNeue.variable}>
 *   <body className={helveticaNeue.className}>
 *
 * Usage in CSS / Tailwind:
 *   font-family: var(--font-helvetica-neue);
 *   or Tailwind class: font-helvetica
 */

import localFont from "next/font/local";

export const helveticaNeue = localFont({
  src: [
    {
      path: "./helvetica-neue-5/HelveticaNeueThin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueUltraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueUltraLightItalic.otf",
      weight: "200",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueLightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      // Roman = Regular (weight 400)
      path: "./helvetica-neue-5/HelveticaNeueRoman.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueItalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueMediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueBold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueBoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueHeavy.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueHeavyItalic.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueBlack.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./helvetica-neue-5/HelveticaNeueBlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  // CSS custom property exposed on <html> — consumed by Tailwind & plain CSS
  variable: "--font-helvetica-neue",
  // Controls how the browser renders the font before it loads
  display: "swap",
  // Tells Next.js to preload this font (improves LCP)
  preload: true,
  // fallback stack while the font is loading
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

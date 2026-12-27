import "./globals.css";
import type { Metadata } from "next";

import localFont from "next/font/local";

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  display: "swap",
  weight: "200 800",
  adjustFontFallback: false,
  variable: "--font-manrope",
});

// Set SITE_URL at build time once the public address is known.
// Canonical and social image URLs must be absolute, so they wait for it.
const siteUrl = process.env.SITE_URL;
const title = "Harsh Kewalramani — Software Developer";
const description =
  "Harsh Kewalramani is a software developer in Ahmedabad, India, building full-stack web applications and AI features with React, Next.js, NestJS and Python.";
const images = siteUrl
  ? [{ url: "/social.png", width: 1200, height: 630, alt: title }]
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  icons: { icon: { url: "/icon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Harsh Kewalramani",
    locale: "en_US",
    images,
  },
  twitter: { card: images ? "summary_large_image" : "summary", images },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Harsh Kewalramani",
  jobTitle: "Software Developer",
  url: siteUrl,
  worksFor: { "@type": "Organization", name: "AIMDek" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indus University" },
  sameAs: [
    "https://www.linkedin.com/in/harsh-kewalramani-070346220",
    "https://github.com/kewalramaniharsh2004",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{`(() => {
  let saved;
  try { saved = localStorage.getItem("hskMode") } catch {}
  document.documentElement.dataset.mode = saved === "dark" || saved === "light"
    ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})()`}</script>
        <script type="application/ld+json">{JSON.stringify(person)}</script>
      </head>
      <body className={manrope.variable} id="top">
        {children}
      </body>
    </html>
  );
}

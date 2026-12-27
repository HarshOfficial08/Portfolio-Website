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

export const metadata: Metadata = {
  title: "Harsh Kewalramani — Software Developer",
  description:
    "Harsh Kewalramani, software developer working on web applications, LLM integration, retrieval-augmented generation (RAG) and automation.",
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
      </head>
      <body className={manrope.variable} id="top">
        {children}
      </body>
    </html>
  );
}

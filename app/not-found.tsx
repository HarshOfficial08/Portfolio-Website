import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found — Harsh Kewalramani",
};

export default function NotFound() {
  return (
    <main className="missing">
      <p className="role">Error 404</p>
      <h1>Page not found</h1>
      <p className="intro">
        This page doesn’t exist or may have moved. Everything on this site is on
        the home page.
      </p>
      <div className="links">
        <a href="/">Go to the home page</a>
      </div>
    </main>
  );
}

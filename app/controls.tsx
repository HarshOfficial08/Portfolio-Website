"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("hskMode");
      } catch {}
      const mode =
        saved === "dark" || saved === "light"
          ? saved
          : system.matches
            ? "dark"
            : "light";
      document.documentElement.dataset.mode = mode;
      setDark(mode === "dark");
    }
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function toggle() {
    const value = dark ? "light" : "dark";
    document.documentElement.dataset.mode = value;
    setDark(!dark);
    try {
      // Matching the system again means the visitor undid their override.
      const system = matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      if (value === system) localStorage.removeItem("hskMode");
      else localStorage.setItem("hskMode", value);
    } catch {}
  }
  return (
    <button
      type="button"
      id="mode"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* CSS draws the sun or moon from data-mode, so it is right before hydration. */}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon-cut">
          <rect width="24" height="24" fill="#fff" />
          <circle className="cut" cx="17" cy="8" r="7.5" fill="#000" />
        </mask>
        <circle className="disc" cx="12" cy="12" r="9" mask="url(#moon-cut)" />
        <path
          className="rays"
          d="M12 1.5v2.5M12 20v2.5M1.5 12h2.5M20 12h2.5M4.6 4.6l1.75 1.75M17.65 17.65l1.75 1.75M4.6 19.4l1.75-1.75M17.65 6.35l1.75-1.75"
        />
      </svg>
    </button>
  );
}

export function Demo({
  steps,
  notice,
}: {
  steps: [string, string][];
  notice: string;
}) {
  const [index, select] = useState(0);
  return (
    <div className="demo">
      <div className="label">Simulation · {notice}</div>
      {steps.map(([label], i) => (
        <button
          type="button"
          key={label}
          onClick={() => select(i)}
          aria-pressed={i === index}
        >
          {label}
        </button>
      ))}
      <output>{steps[index][1]}</output>
      <noscript>
        {steps.slice(1).map(([label, text]) => (
          <p key={label}>
            {label} — {text}
          </p>
        ))}
      </noscript>
    </div>
  );
}

const sections = ["Experience", "Projects", "Skills", "Connect"];
export function SectionNav() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const anchors = Array.from(document.querySelectorAll("main section[id]"));
    function sync() {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = anchors.filter(
        (item) => item.getBoundingClientRect().top <= innerHeight * 0.32,
      );
      const active = visible.at(-1)?.id;
      setCurrent(
        bottom ? "connect" : active === "background" ? "" : (active ?? ""),
      );
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return (
    <nav aria-label="Sections">
      {sections.map((label) => {
        const id = label.toLowerCase();
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "location" : undefined}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}

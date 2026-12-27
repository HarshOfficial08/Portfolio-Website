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
    return () => system.removeEventListener("change", sync);
  }, []);
  function toggle() {
    const value = dark ? "light" : "dark";
    document.documentElement.dataset.mode = value;
    setDark(!dark);
    try {
      localStorage.setItem("hskMode", value);
    } catch {}
  }
  return (
    <button
      type="button"
      id="mode"
      onClick={toggle}
      data-dark={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? "Light" : "Dark"}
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

const sections = ["Skills", "Experience", "Projects", "Connect"];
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

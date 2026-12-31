"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/**
 * Site-wide motion wiring. Rendered once in the root layout.
 * - Reveals `[data-reveal]` elements as they scroll into view.
 * Pages stay server components: they only add data attributes.
 *
 * Reveals use the Web Animations API rather than toggling attributes or classes, so nothing
 * React rendered is changed. That matters because this can run before a page has hydrated.
 */
// Only opacity and transform: both animate on the compositor, so reveals stay smooth while scrolling.
const revealFrom: Record<string, Keyframe> = {
  "": { opacity: 0, transform: "translateY(24px)" },
  left: { opacity: 0, transform: "translateX(-32px)" },
  right: { opacity: 0, transform: "translateX(32px)" },
  zoom: { opacity: 0, transform: "scale(0.96)" },
  line: { transform: "scaleX(0)" },
};

export function MotionEffects() {
  useEffect(() => {
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    // Below the two-column breakpoint, sideways slides would start off-screen (and widen the
    // page on phones), so they become the plain upward reveal there.
    const narrow = window.matchMedia("(max-width: 1023px)").matches;
    const variantOf = (el: HTMLElement) => {
      const v = el.dataset.reveal ?? "";
      return narrow && (v === "left" || v === "right") ? "" : v;
    };
    const seen = new WeakSet<Element>();

    const play = (el: HTMLElement) => {
      const variant = variantOf(el);
      const from = revealFrom[variant] ?? revealFrom[""];
      const to: Keyframe = Object.fromEntries(
        Object.keys(from).map((k) => [k, k === "opacity" ? 1 : "none"]),
      );
      const step = Number(getComputedStyle(el).getPropertyValue("--d") || 0);
      el.animate([from, to], {
        duration: variant === "line" ? 1200 : 700,
        delay: step * 80,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "both",
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          play(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => {
      if (!motionOk) return; // CSS leaves everything visible
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Hold the start state until the element scrolls into view
        el.animate([revealFrom[variantOf(el)] ?? revealFrom[""]], { duration: 0, fill: "forwards" });
        io.observe(el);
      });
    };
    scan();
    // Hidden by CSS only until the script has taken over
    document.documentElement.classList.add("motion-ready");

    // New page content arrives on client navigation. Rescan at most once per frame,
    // so small DOM changes (like the rotating hero word) don't trigger repeated work.
    let frame = 0;
    const mo = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

/** Counts up from 0 the first time it scrolls into view. Server HTML already shows the final value. */
export function CountUp({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(eased * to));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setValue(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/** Cycles through words with a slide-up transition. The first word is what search engines and no-JS visitors see. */
export function RotatingWords({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden pb-[0.12em] align-top">
      {/* Reserve the width of the longest word so the line does not jump */}
      {words.map((w, n) => (
        <span
          key={w}
          aria-hidden={n !== i}
          className="col-start-1 row-start-1 whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
          style={{
            opacity: n === i ? 1 : 0,
            transform: `translateY(${n === i ? 0 : n === (i + words.length - 1) % words.length ? -100 : 100}%)`,
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

/** Round button that appears after scrolling, with a ring showing how far down the page you are */
export function BackToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const visible = progress > 0.08;
  const c = 2 * Math.PI * 22;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-white text-brand shadow-xl shadow-black/15 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
        />
      </svg>
      <Icon name="arrow" className="h-5 w-5 -rotate-90" />
    </button>
  );
}

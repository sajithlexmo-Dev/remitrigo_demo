"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Background video that starts only when it is worth the download: a wide screen, no data-saver,
 * no reduced-motion preference, and only after the page has finished loading.
 * Everyone else (and everyone until then) sees the poster photo underneath.
 */
export function HeroVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wide || calm || connection?.saveData) return;

    const start = () => {
      video.src = src;
      video.play().catch(() => {
        // Autoplay refused: the poster stays, which is fine
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    // Don't burn battery when the hero is off screen
    const io = new IntersectionObserver(([entry]) => {
      if (!video.src) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);

    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`transition-opacity duration-[1500ms] ${playing ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}

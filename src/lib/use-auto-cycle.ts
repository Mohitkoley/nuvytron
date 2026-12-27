"use client";

import { useEffect, useState } from "react";

/** Advances through `count` items until the visitor pauses it. Stays still under reduced motion. */
export function useAutoCycle(count: number, ms: number) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = requestAnimationFrame(() => setPlaying(!query.matches));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearTimeout(timer);
  }, [playing, index, count, ms]);

  return { index, setIndex, playing, setPlaying };
}

"use client";
import { useEffect } from "react";

// Moves a soft light across plates, cards and buttons with the pointer, and tilts cards a few degrees.
const LIT = ".frame,.tile,.rtile,.btn,.decks-row a,.cf,.pick,.deck";
const TILT = ".tile,.decks-row a";

export default function Light() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const el = t?.closest?.(LIT) as HTMLElement | null;
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        if (el.matches(TILT)) {
          el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
        }
      });
    };
    const leave = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(TILT) as HTMLElement | null;
      if (el) { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", leave); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

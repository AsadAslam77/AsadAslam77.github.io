"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  as?: "h2" | "p";
  tone?: "fg" | "muted"; // the colour the letters settle into
  className?: string;
};

const BAND = 14; // letters that are mid-transition at once
const LEVELS = 16; // dither density steps per stage (4x4 Bayer)

// 4x4 Bayer ordered-dither matrix, row by row. A cell is "on" when its value < level.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function maskFor(level: number) {
  let d = "";
  BAYER.forEach((t, i) => {
    if (t < level) d += `M${i % 4} ${Math.floor(i / 4)}h1v1h-1z`;
  });
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 4' shape-rendering='crispEdges'><path d='${d}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export default function KineticText({ text, as = "h2", tone = "fg", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Visitors who prefer less motion just get the finished text
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.static = "true";
      return;
    }

    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: SplitType }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("split-type"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const split = new SplitType(el, { types: "words,chars", tagName: "span" });
      const chars = (split.chars ?? []) as HTMLElement[];
      const n = chars.length;
      if (!n) return;

      const MASKS = Array.from({ length: LEVELS + 1 }, (_, l) => maskFor(l));
      chars.forEach((c) => {
        c.dataset.c = c.textContent ?? ""; // the overlays repeat this letter
      });

      // Line the dither grid up across letters so the checkerboard is continuous
      const align = () => {
        const cell = parseFloat(getComputedStyle(el).getPropertyValue("--kt-cell")) || 3;
        const tile = cell * 4;
        const root = el.getBoundingClientRect();
        chars.forEach((c) => {
          const r = c.getBoundingClientRect();
          const x = (((r.left - root.left) % tile) + tile) % tile;
          const y = (((r.top - root.top) % tile) + tile) % tile;
          c.style.setProperty("--ox", `${-x}px`);
          c.style.setProperty("--oy", `${-y}px`);
        });
      };

      // Paint every letter for a given scroll progress (0 to 1). Only touches letters that changed.
      const last: number[] = Array(n).fill(-1);
      const paint = (P: number) => {
        const front = P * (n + BAND);
        for (let i = 0; i < n; i++) {
          const p = Math.min(1, Math.max(0, (front - i) / BAND));
          let a = 0;
          let b = 0;
          const done = p >= 1;
          if (!done) {
            if (p < 0.5) a = Math.round(p * 2 * LEVELS);
            else {
              a = LEVELS;
              b = Math.round((p - 0.5) * 2 * LEVELS);
            }
          }
          const key = done ? 1000 : a * 20 + b;
          if (key === last[i]) continue;
          last[i] = key;

          const c = chars[i];
          if (done) {
            c.dataset.s = "done";
            delete c.dataset.a;
            delete c.dataset.b;
            continue;
          }
          delete c.dataset.s;
          if (a > 0) {
            c.dataset.a = "1";
            c.style.setProperty("--ma", MASKS[a]);
          } else delete c.dataset.a;
          if (b > 0) {
            c.dataset.b = "1";
            c.style.setProperty("--mb", MASKS[b]);
          } else delete c.dataset.b;
        }
      };

      align();
      paint(0);

      // scrub: true ties the progress to the scrollbar, in both directions
      const state = { p: 0 };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 30%", scrub: true },
      });
      tl.to(state, { p: 1, ease: "none", duration: 1, onUpdate: () => paint(state.p) });

      const ro = new ResizeObserver(() => {
        align();
        ScrollTrigger.refresh();
      });
      ro.observe(el);
      document.fonts?.ready.then(() => {
        align();
        ScrollTrigger.refresh();
      });

      cleanup = () => {
        ro.disconnect();
        tl.scrollTrigger?.kill();
        tl.kill();
        split.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [text]);

  const style = tone === "muted" ? ({ "--kt-final": "var(--muted)" } as React.CSSProperties) : undefined;

  const animated = (
    <span ref={ref} aria-hidden="true" className="kinetic" style={style}>
      {text}
    </span>
  );

  // The real text stays in the HTML once for search engines, and screen readers read it whole
  if (as === "h2") {
    return (
      <h2 aria-label={text} className={className}>
        {animated}
      </h2>
    );
  }
  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      {animated}
    </p>
  );
}
"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  as?: "h2" | "p"; // one <h2> per section, so body copy renders as <p>
  tone?: "fg" | "muted"; // the colour the letters settle into
  className?: string;
};

const LEVELS = 16; // dither density steps (4x4 Bayer matrix)
const BAND = 0.3; // width of the transition band, as a fraction of the text width
const LAG = 0.14; // how far each lower line trails the one above (makes the diagonal edge)

// Stages a letter passes through as the wave crosses it, measured off the reference clip:
// rest grey -> accent speckle builds -> SOLID accent -> foreground eats the accent -> done.
const A_END = 0.56; // accent pixels finish covering the letter here
const B_START = 0.69; // foreground starts here; the gap A_END..B_START is the solid-accent hold
const CELL_RATIO = 0.025; // dither pixel size as a fraction of the font size
const GLOW_STEPS = 8; // quantisation for the glow behind the wave

// 4x4 Bayer ordered-dither matrix, row by row. A cell is "on" when its value < level.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (p: number, s: number, e: number) => clamp01((p - s) / (e - s));
const pulse = (p: number, s: number, peak: number, e: number) =>
  p < peak ? ramp(p, s, peak) : 1 - ramp(p, peak, e);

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

      // Each letter repeats itself in its overlays, and gets a layer for the background speckle
      chars.forEach((c) => {
        c.dataset.c = c.textContent ?? "";
        c.insertAdjacentHTML("afterbegin", '<i class="kt-bg"></i>');
      });

      const keys: number[] = new Array(n).fill(0); // when the wave reaches each letter
      const last: number[] = new Array(n).fill(-1);
      const state = { p: 0 };
      let keyMax = 1;

      const flag = (c: HTMLElement, k: "a" | "b", level: number, v: string) => {
        if (level > 0) {
          c.dataset[k] = "1";
          c.style.setProperty(v, MASKS[level]);
        } else delete c.dataset[k];
      };

      // Paint every letter for a scroll progress P (0 to 1). Only letters whose look changed are touched.
      const paint = (P: number) => {
        const front = P * (keyMax + BAND);
        for (let i = 0; i < n; i++) {
          const p = clamp01((front - keys[i]) / BAND);
          const done = p >= 1;
          const a = done ? 0 : Math.round(ramp(p, 0.02, A_END) * LEVELS); // accent pixels
          const b = done ? 0 : Math.round(ramp(p, B_START, 1) * LEVELS); // foreground pixels
          const g = done ? 0 : Math.round(pulse(p, 0, 0.45, 1) * GLOW_STEPS); // glow behind the wave
          const key = done ? 1 << 15 : (a << 10) | (b << 5) | g;
          if (key === last[i]) continue;
          last[i] = key;

          const c = chars[i];
          if (done) {
            c.dataset.s = "done";
            delete c.dataset.a;
            delete c.dataset.b;
            delete c.dataset.g;
            continue;
          }
          delete c.dataset.s;
          flag(c, "a", a, "--ma");
          flag(c, "b", b, "--mb");
          if (g > 0) {
            c.dataset.g = "1";
            c.style.setProperty("--kg", String(g / GLOW_STEPS));
          } else delete c.dataset.g;
        }
      };

      // Work out each letter's position (for the diagonal wave) and line up the dither grid
      const measure = () => {
        // The reference keeps the dither pixel proportional to the type, so the grain
        // reads the same at every breakpoint instead of getting finer as the text grows.
        const fontSize = parseFloat(getComputedStyle(el).fontSize) || 48;
        const cell = Math.max(1, Math.round(fontSize * CELL_RATIO));
        el.style.setProperty("--kt-cell", `${cell}px`);
        const tile = cell * 4;
        const root = el.getBoundingClientRect();
        const rects = chars.map((c) => c.getBoundingClientRect());
        const W = Math.max(1, ...rects.map((r) => r.right - root.left));

        const lineTops: number[] = [];
        const lineOf = rects.map((r) => {
          const t = r.top - root.top;
          let idx = lineTops.findIndex((lt) => Math.abs(lt - t) < r.height * 0.5);
          if (idx === -1) {
            lineTops.push(t);
            idx = lineTops.length - 1;
          }
          return idx;
        });

        keyMax = 1 + LAG * Math.max(0, lineTops.length - 1);
        chars.forEach((c, i) => {
          const r = rects[i];
          const x = r.left - root.left;
          const y = r.top - root.top;
          keys[i] = (x + r.width / 2) / W + lineOf[i] * LAG;
          c.style.setProperty("--ox", `${-(((x % tile) + tile) % tile)}px`);
          c.style.setProperty("--oy", `${-(((y % tile) + tile) % tile)}px`);
        });

        last.fill(-1);
        paint(state.p);
      };

      measure();

      // scrub: true ties the progress to the scrollbar, in both directions
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 30%", scrub: true },
      });
      tl.to(state, { p: 1, ease: "none", duration: 1, onUpdate: () => paint(state.p) });

      // Any change to this element's own box means the text re-wrapped, which invalidates
      // every key - so re-measure. Note this does NOT fire when a mobile address bar
      // slides away: that changes the viewport height, not the element's height.
      // .kinetic is display:block so the observer actually sees a box (inline elements
      // report a zero content box and the callback never runs).
      let raf = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          measure();
          ScrollTrigger.refresh();
        });
      });
      ro.observe(el);
      document.fonts?.ready.then(() => {
        measure();
        ScrollTrigger.refresh();
      });

      cleanup = () => {
        cancelAnimationFrame(raf);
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

  // The real text stays in the HTML once for search engines, and screen readers read it whole.
  // aria-label carries it on the heading; a <p> is not a labellable element, so it needs sr-only.
  if (as === "p") {
    return (
      <p className={className}>
        <span className="sr-only">{text}</span>
        {animated}
      </p>
    );
  }
  return (
    <h2 aria-label={text} className={className}>
      {animated}
    </h2>
  );
}

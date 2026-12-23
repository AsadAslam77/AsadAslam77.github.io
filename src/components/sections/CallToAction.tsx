"use client";

import { useId } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { footer } from "@/content/footer";

// Stepped chevron pattern, built once. Row 0 is the top row.
const W = 900;
const H = 620;
const STEP_X = 24;
const STEP_Y = 16;
const GAP = 38;
const half = W / 2;
const drop = (half / STEP_X) * STEP_Y;
const paths: string[] = [];
for (let y0 = -drop; y0 < H; y0 += GAP) {
  let d = `M0 ${y0}`;
  for (let x = 0; x < half; x += STEP_X) d += `h${STEP_X}v${STEP_Y}`;
  for (let x = half; x < W; x += STEP_X) d += `h${STEP_X}v${-STEP_Y}`;
  paths.push(d);
}

// The wrapper only passes "hidden" / "show" down to the lines
const root: Variants = { hidden: {}, show: {} };

// Each row draws left to right, and each row starts a little after the one above it
const line: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.15 + i * 0.05, duration: 1.2, ease: "easeInOut" },
  }),
};

export default function CallToAction() {
  const { cta } = footer;
  const reduce = useReducedMotion();
  const gradId = `cta-grad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div id="contact" className="gradient-frame scroll-mt-28 rounded-[32px]">
      <motion.div
        variants={root}
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative overflow-hidden rounded-[31px] bg-[var(--card-bg)]"
      >
        {/* Glows: one top left, one behind the pattern so lines and text feel connected */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_55%),radial-gradient(circle_at_72%_42%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_50%)]"
        />

        {/* Line pattern: runs behind the text, drawn row by row from top to bottom */}
        <div
          aria-hidden
          className="cta-fade pointer-events-none absolute inset-y-0 right-0 w-full opacity-60 lg:w-[76%] lg:opacity-100"
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="xMaxYMid slice"
            className="h-full w-full"
            fill="none"
            strokeWidth="1.2"
            shapeRendering="geometricPrecision"
          >
            <defs>
              <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
                <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.14 }} />
                <stop offset="0.55" style={{ stopColor: "var(--accent)", stopOpacity: 0.5 }} />
                <stop offset="1" style={{ stopColor: "var(--accent-soft)", stopOpacity: 0.75 }} />
              </linearGradient>
            </defs>
            {paths.map((d, i) => (
              <motion.path key={i} d={d} custom={i} variants={line} stroke={`url(#${gradId})`} />
            ))}
          </svg>
        </div>

        {/* Text: always visible, no animation */}
        <div className="relative p-7 sm:p-8 lg:p-8">
          <h2 className="max-w-260 font-display text-[clamp(40px,6.2vw,96px)] font-bold leading-[0.98] tracking-[-0.045em]">
            {cta.lead} <span className="text-grad">{cta.accent}</span>
          </h2>

          <p className="mt-7 max-w-140 text-lg text-muted sm:text-xl">{cta.text}</p>

          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Link
              href={cta.primary.href}
              className="btn-glow group inline-flex h-15 w-fit items-center gap-3 rounded-full bg-accent pl-7 pr-2 font-medium !text-on-accent no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              {cta.primary.label}
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a9f6d] transition-transform duration-300 group-hover:translate-x-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>

            <div className="max-w-[360px]">
              <p className="flex items-start gap-3 font-mono text-[13px] leading-relaxed tracking-[0.04em] text-fg">
                <span aria-hidden className="glow-node mt-0.5 shrink-0 scale-75" />
                {cta.availability}
              </p>
              <p className="mt-2 pl-[28px] font-mono text-[13px] tracking-[0.04em]">
                <a href={`mailto:${cta.email}`} className="break-all text-accent-soft no-underline hover:text-highlight">
                  {cta.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
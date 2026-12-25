"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ProcessStep } from "@/types/service";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const ease = [0.16, 1, 0.3, 1] as const;

const root: Variants = { hidden: {}, show: {} };
const lineX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.6, ease } },
};
const lineY: Variants = {
  hidden: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 1.6, ease } },
};
const node: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.2 + i * 0.3, type: "spring", stiffness: 260, damping: 18 },
  }),
};

const track = "bg-[color-mix(in_srgb,var(--fg)_14%,transparent)]";

export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={root}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="relative"
    >
      {/* Rails: vertical on phones, horizontal from 1024px */}
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-0 left-[7px] top-3.5 w-px [mask-image:linear-gradient(to_bottom,#000_85%,transparent)] lg:hidden ${track}`}
      />
      <motion.div
        aria-hidden
        variants={lineY}
        className="pointer-events-none absolute bottom-0 left-[7px] top-3.5 w-px origin-top bg-gradient-to-b from-highlight to-accent [mask-image:linear-gradient(to_bottom,#000_85%,transparent)] lg:hidden"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute left-0 right-0 top-[7.5px] hidden h-px [mask-image:linear-gradient(to_right,#000_82%,transparent)] lg:block ${track}`}
      />
      <motion.div
        aria-hidden
        variants={lineX}
        className="pointer-events-none absolute left-0 right-0 top-[7.5px] hidden h-px origin-left bg-gradient-to-r from-highlight to-accent [mask-image:linear-gradient(to_right,#000_82%,transparent)] lg:block"
      />

      <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-12">
            <motion.span
              aria-hidden
              custom={i}
              variants={node}
              className="absolute left-0 top-1.5 h-4 w-4 rounded-full bg-accent shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_18%,transparent),0_0_18px_color-mix(in_srgb,var(--accent)_55%,transparent)] lg:top-0"
            />

            <article className="glass group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-7">
              <p
                aria-hidden
                className="font-display text-6xl font-bold leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_var(--accent-soft)] group-hover:text-accent-soft"
              >
                {pad(i)}
              </p>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
              <p className="mt-6 flex items-center gap-2.5 border-t border-[var(--glass-border)] pt-4 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                <span aria-hidden className="inline-block h-3 w-1 shrink-0 -skew-x-12 bg-highlight" />
                {s.gets}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
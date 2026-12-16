"use client";

import { useState } from "react";
import type { Service } from "@/types/service";

const pad = (n: number) => String(n).padStart(2, "0");

export default function CapabilityList({ items }: { items: Service[] }) {
  // The first service starts active. Hovering or tabbing to a row moves the highlight.
  const [active, setActive] = useState(0);

  return (
    <ol className="relative">
      {items.map((s, i) => {
        const on = i === active;
        return (
          <li key={s.slug} className="relative">
            <article
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-current={on ? "true" : undefined}
              className={`relative grid grid-cols-[52px_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-[24px] px-5 py-6 outline-none transition-[background-color,box-shadow,transform] duration-300 focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[64px_minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-x-8 md:px-8 md:py-7 ${
                on
                  ? "card-solid -translate-y-0.5 shadow-[0_22px_50px_rgba(0,0,0,0.28)]"
                  : "border-b border-[var(--glass-border)] last:border-b-0"
              }`}
            >
              <span className={`font-mono text-sm tracking-[0.1em] ${on ? "text-accent-soft" : "text-muted"}`}>
                {pad(i + 1)}
              </span>

              <h3
                className={`font-display text-[clamp(30px,3.4vw,52px)] font-bold leading-[1] tracking-[-0.035em] transition-colors duration-300 ${
                  on ? "text-fg" : "text-fg/80"
                }`}
              >
                {s.title}
              </h3>

              <p
                className={`col-span-2 text-base leading-relaxed transition-colors duration-300 md:col-span-1 md:text-[17px] ${
                  on ? "text-fg" : "text-muted"
                }`}
              >
                {s.description}
              </p>
            </article>

            {/* The bar under the active card, as in the reference */}
            {on && (
              <span
                aria-hidden
                className="absolute -bottom-3.5 left-[12%] right-[12%] hidden h-1.5 rounded-full bg-accent md:block"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
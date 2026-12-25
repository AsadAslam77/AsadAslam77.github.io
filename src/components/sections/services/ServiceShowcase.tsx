"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types/service";

const pad = (n: number) => String(n + 1).padStart(2, "0");

// Tile and panel colours for each service, built from your theme colours
const tones = [
  "color-mix(in srgb, var(--accent) 26%, var(--bg))",
  "color-mix(in srgb, var(--highlight) 24%, var(--bg))",
  "color-mix(in srgb, var(--accent-soft) 24%, var(--bg))",
  "color-mix(in srgb, color-mix(in srgb, var(--accent) 50%, var(--highlight)) 24%, var(--bg))",
  "color-mix(in srgb, var(--fg) 12%, var(--bg))",
];

function Visual({ s, compact }: { s: Service; compact?: boolean }) {
  if (s.image) {
    return (
      <Image
        src={s.image}
        alt={compact ? "" : s.imageAlt}
        fill
        sizes={compact ? "64px" : "(min-width: 1024px) 400px, 100vw"}
        className="object-cover object-top"
      />
    );
  }
  // No image yet: thumbnails just show their colour, the big panel shows a hint
  if (compact) return null;
  return (
    <div
      aria-hidden
      data-nosnippet
      className="absolute inset-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--slot-border)] p-6 text-center text-sm text-muted"
    >
      <span className="font-display text-2xl font-bold text-fg">{s.title}</span>
      <span className="mt-2">Add public/images/services/{s.slug}.webp</span>
    </div>
  );
}

export default function ServiceShowcase({ items }: { items: Service[] }) {
  const [active, setActive] = useState(0); // desktop: the first service is selected by default

  // Links like /#service-online-stores select that row
  useEffect(() => {
    const fromHash = () => {
      const i = items.findIndex((s) => `#service-${s.slug}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items]);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:gap-10 xl:gap-14">
      {/* Highlight colours (desktop): change these two to soften the active row, for example
          "--row-on-bg": "color-mix(in srgb, var(--accent) 16%, var(--bg))", "--row-on-fg": "var(--fg)" */}
      <ol
        className="mb-5 border-t border-fg/80"
        style={{ "--row-on-bg": "var(--fg)", "--row-on-fg": "var(--bg)" } as React.CSSProperties}
      >
        {items.map((s, i) => {
          const on = i === active;
          return (
            <li
              key={s.slug}
              id={`service-${s.slug}`}
              onMouseEnter={() => setActive(i)}
              // relative: the title link stretches over the whole row, so the entire row is clickable.
              // On desktop py-2.5 is the gap between the active card and the lines around it.
              className={`relative scroll-mt-28 border-b border-[var(--glass-border)] transition-colors duration-300 lg:py-2.5 ${
                on ? "lg:border-transparent" : ""
              }`}
            >
              <div
                className={`px-0 py-4 text-fg transition-[background-color,color] duration-300 motion-reduce:transition-none lg:rounded-[22px] lg:px-7 lg:py-8 ${
                  on ? "lg:bg-[var(--row-on-bg)] lg:text-[var(--row-on-fg)]" : ""
                }`}
              >
                <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-4 lg:grid-cols-[44px_minmax(0,1fr)] xl:grid-cols-[56px_minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-x-8">
                  {/* Phones and tablets: small thumbnail on the left */}
                  <div
                    aria-hidden
                    className="relative h-[76px] w-[60px] self-center overflow-hidden rounded-xl lg:hidden"
                    style={{ backgroundColor: tones[i % tones.length] }}
                  >
                    <Visual s={s} compact />
                  </div>

                  {/* Desktop: the row number */}
                  <span
                    className={`hidden self-center font-mono text-sm tracking-[0.12em] lg:row-span-2 lg:block xl:col-start-1 xl:row-span-1 xl:row-start-1 ${
                      on ? "lg:opacity-60" : "text-muted"
                    }`}
                  >
                    {pad(i)}
                  </span>

                  {/* The title is the link to the service page */}
                  <h3 className="min-w-0 break-words font-display text-[32px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-5xl xl:col-start-2 xl:row-start-1 xl:text-[clamp(38px,3vw,56px)]">
                    <Link
                      href={`/services/${s.slug}/`}
                      onFocus={() => setActive(i)}
                      className="flex w-full items-center justify-between gap-3 decoration-accent decoration-4 underline-offset-8 outline-none no-underline !text-inherit after:absolute after:inset-0 after:content-[''] focus-visible:underline"
                    >
                      <span>{s.title}</span>
                      <svg
                        aria-hidden
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`shrink-0 text-muted transition-opacity duration-300 ${
                          on ? "lg:text-inherit lg:opacity-100" : "lg:opacity-0"
                        }`}
                      >
                        <path d="M7 17L17 7M8 7h9v9" />
                      </svg>
                    </Link>
                  </h3>

                  {/* Description: shown from 1024px. On phones it stays in the page for search engines and
                      screen readers but is not shown, as in the compact list design. */}
                  <p
                    className={`text-base leading-relaxed text-muted max-lg:sr-only lg:col-start-2 lg:pt-3 xl:col-start-3 xl:row-start-1 xl:pt-0 xl:text-lg ${
                      on ? "lg:text-inherit lg:opacity-85" : ""
                    }`}
                  >
                    {s.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Desktop: one shared preview that follows the selected row */}
      <aside
        id="service-preview"
        aria-label="Service preview"
        className="hidden lg:sticky lg:top-28 lg:block lg:self-start"
      >
        <div
          className="relative h-[min(540px,calc(100svh-120px))] w-full overflow-hidden rounded-[28px] transition-colors duration-500 motion-reduce:transition-none"
          style={{ backgroundColor: tones[active % tones.length] }}
        >
          {items.map((s, i) => (
            <div
              key={s.slug}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                i === active ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0"
              }`}
            >
              <Visual s={s} />
            </div>
          ))}

          <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 font-mono text-sm tracking-[0.08em]">
            {pad(active)} / {pad(items.length - 1)}
          </span>
        </div>
      </aside>
    </div>
  );
}
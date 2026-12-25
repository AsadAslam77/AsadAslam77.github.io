import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { TechIcon } from "@/components/ui/TechIcon";
import { hero } from "@/content/hero";

const delay = (s: number) => ({ animationDelay: `${s}s` });

const tiles = [
  { name: "Shopify", cls: "left-[0%] top-[12%] h-[68px] w-[68px] sm:h-[84px] sm:w-[84px]", d: "0s" },
  { name: "React", cls: "right-[0%] top-[18%] h-[64px] w-[64px] sm:h-[80px] sm:w-[80px]", d: "-2s" },
  { name: "Next.js", cls: "right-[-2%] top-[50%] h-[58px] w-[58px] sm:h-[72px] sm:w-[72px]", d: "-4s" },
];

export default function Hero() {
  // At build time: show the portrait if the file exists, otherwise a placeholder
  const hasPortrait = existsSync(join(process.cwd(), "public", hero.portrait.src));

  return (
    <section className="grid items-center gap-6 pb-20 pt-10 sm:pt-14 md:grid-cols-[1.12fr_0.88fr] md:gap-8 md:pb-28">
      <div>
        <p className="fade-up inline-flex items-center gap-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] py-2.5 pl-4 pr-5 font-mono text-xs uppercase tracking-[0.14em] sm:text-sm">
          <span aria-hidden className="glow-node scale-75" />
          {hero.pill}
        </p>

        <h1 className="mt-7 font-display font-bold leading-[1.02] tracking-[-0.035em]">
          <span className="fade-up block text-[46px] sm:text-7xl xl:text-[88px]" style={delay(0.08)}>
            {hero.greeting}
            <span className="text-accent-soft">.</span>
          </span>{" "}
          <span className="fade-up mt-1 block text-[34px] sm:text-5xl xl:text-[60px]" style={delay(0.16)}>
            {hero.line2}
          </span>{" "}
          <span className="fade-up block text-[34px] text-accent-soft sm:text-5xl xl:text-[60px]" style={delay(0.24)}>
            {hero.line3}
          </span>
        </h1>

        <p className="fade-up mt-8 font-display text-2xl font-medium sm:text-[32px]" style={delay(0.34)}>
          {hero.lead}
        </p>
        <p className="fade-up mt-2 max-w-[560px] text-lg text-muted sm:text-xl" style={delay(0.4)}>
          {hero.sub}
        </p>
        <svg aria-hidden viewBox="0 0 360 14" fill="none" className="fade-up ml-16 mt-1 h-3 w-[240px] text-accent sm:ml-28" style={delay(0.46)}>
          <path d="M3 9C80 3 200 2 357 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>

              <div className="fade-up mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4" style={delay(0.5)}>
          <Link
            href={hero.primaryCta.href}
            className="btn-glow inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3.5 text-[15px] font-medium !text-on-accent no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:gap-2.5 sm:px-7 sm:text-base"
          >
            {hero.primaryCta.label}
            <svg className="hidden min-[400px]:block" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="glass inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ghost px-4 py-3.5 text-[15px] font-medium !text-fg no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:gap-2.5 sm:px-7 sm:text-base"
          >
            {hero.secondaryCta.label}
            <svg className="hidden min-[400px]:block" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
            </svg>
          </Link>
        </div>

        <ul className="fade-up mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 text-[15px] text-muted" style={delay(0.58)}>
          {hero.tech.map((t, i) => (
            <li key={t} className="flex items-center gap-3">
              <TechIcon name={t} className="h-6 w-6" />
              {t}
              {i < hero.tech.length - 1 && (
                <span aria-hidden className="ml-2 hidden h-5 w-px bg-[var(--glass-border)] sm:block" />
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Portrait composition */}
      <div
        className="fade-left relative mx-auto mt-12 aspect-[5/6] w-full max-w-[440px] md:mx-0 md:mt-0 md:max-w-none"
        style={delay(0.2)}
      >
        <div aria-hidden className="hero-grid absolute inset-0" />
        <div aria-hidden className="hero-ring absolute -right-[16%] top-0 aspect-square w-[78%]" />
        <div aria-hidden className="hero-arc absolute bottom-0 left-[4%] aspect-square w-[88%]" />

        {hasPortrait ? (
          <Image
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            priority
            sizes="(min-width: 768px) 460px, 90vw"
            className="absolute bottom-0 left-1/2 z-10 h-[96%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]"
          />
        ) : (
          <div className="slot absolute bottom-0 left-1/2 z-10 flex h-[84%] w-[66%] -translate-x-1/2 items-end justify-center rounded-[40px] p-6 text-center text-sm text-muted">
            Add your transparent portrait at public/images/asad-portrait.webp
          </div>
        )}

        {tiles.map((t) => (
          <div
            key={t.name}
            aria-hidden
            className={`hero-tile float-slow absolute z-20 ${t.cls}`}
            style={{ animationDelay: t.d }}
          >
            <TechIcon name={t.name} className="h-1/2 w-1/2" />
          </div>
        ))}

        <p className="glass absolute bottom-3 left-0 z-20 rounded-full px-4 py-2 text-[13px] sm:text-sm">
          {hero.caption}
        </p>
      </div>
    </section>
  );
}
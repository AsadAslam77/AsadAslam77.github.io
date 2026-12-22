// components/sections/CallToAction.tsx
import Link from "next/link";
import { footer } from "@/content/footer";

export default function CallToAction() {
  const { cta } = footer;

  return (
    <div id="contact" className="gradient-frame scroll-mt-28 rounded-[32px]">
      <div className="rounded-[31px] bg-[var(--card-bg)] p-7 sm:p-10 md:p-14">
        <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
          {cta.title}
        </h2>
        <p className="mt-4 max-w-[480px] text-lg text-muted">{cta.text}</p>
        <p className="mt-5 font-mono text-sm tracking-[0.14em]">
          <a href={`mailto:${cta.email}`} className="text-accent-soft no-underline hover:text-highlight">
            {cta.email}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            href={cta.primary.href}
            className="rounded-full bg-accent px-6 py-3 font-medium !text-on-accent no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            {cta.primary.label}
          </Link>
          <a
            href={cta.secondary.href}
            download
            className="glass rounded-full bg-ghost px-6 py-3 !text-fg no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            {cta.secondary.label}
          </a>
        </div>
      </div>
    </div>
  );
}
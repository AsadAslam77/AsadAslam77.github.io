import Link from "next/link";
import { site } from "@/content/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="stackrise-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--accent-soft)" }} />
        </linearGradient>
      </defs>
      <g fill="url(#stackrise-g)">
        <polygon points="2,40 9,31 31,31 24,40" />
        <polygon points="7,26.5 14,17.5 36,17.5 29,26.5" />
        <polygon points="12,13 19,4 41,4 34,13" />
      </g>
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.brand} by Asad, home`}
      className={`flex items-center gap-3 no-underline ${className}`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-bold tracking-[-0.02em] text-fg">
          Stack<span className="text-accent-soft">Rise</span>
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.34em] text-muted">by Asad</span>
      </span>
    </Link>
  );
}
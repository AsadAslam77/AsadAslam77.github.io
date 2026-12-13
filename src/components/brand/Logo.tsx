import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function LogoMark({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      width={198}
      height={256}
      priority
      className={className}
    />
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
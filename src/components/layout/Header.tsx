"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/brand/Logo";
import { site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/experience/", label: "Experience" },
  { href: "/contact/", label: "Contact" },
];

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href.replace(/\/$/, ""));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[var(--glass-border)] backdrop-blur-xl transition-colors duration-200 ${
        scrolled || open
          ? "bg-[color-mix(in_srgb,var(--bg)_92%,transparent)]"
          : "bg-[color-mix(in_srgb,var(--bg)_60%,transparent)]"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 md:px-12">
        <Logo />

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`no-underline transition-colors hover:!text-highlight ${
                isActive(l.href) ? "!text-highlight" : "!text-fg"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={site.cvUrl}
            download
            className="btn-glow hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium !text-on-accent no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            <DownloadIcon />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-ghost text-fg lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-[var(--glass-border)] bg-[var(--bg)] lg:hidden">
          <div className="mx-auto grid max-w-[1280px] gap-1 p-3 sm:px-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`rounded-2xl px-4 py-3 no-underline hover:bg-ghost ${
                  isActive(l.href) ? "!text-highlight" : "!text-fg"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={site.cvUrl}
              download
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 font-medium !text-on-accent no-underline sm:hidden"
            >
              <DownloadIcon />
              Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
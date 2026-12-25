// components/layout/Footer.tsx (or wherever this currently lives)
import Link from "next/link";
import { footer } from "@/content/footer";
import { site } from "@/content/site";
import Logo from "../brand/Logo";
import CallToAction from "../sections/CallToAction";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
};

const linkCls =
  "relative w-max text-fg no-underline transition-colors duration-200 hover:text-highlight after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-highlight after:transition-all after:duration-300 hover:after:w-full";

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.external || link.download || link.href.startsWith("mailto:")) {
    return (
      <a
        href={link.href}
        className={linkCls}
        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(link.download ? { download: true } : {})}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={linkCls}>
      {link.label}
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-2 md:mt-3">
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 sm:px-6 md:px-12">
        {/* Call to action: the only "Let's build" block on the site */}
        <CallToAction />

        {/* Columns */}
        <div className="mt-14 grid gap-10 border-t border-[var(--glass-border)] pt-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">
          <div className="sm:col-span-2 md:col-span-1">
            {/* <p className="font-display text-2xl font-medium">{site.name}</p> */}
            <Logo />
            <p className="mt-3 max-w-[300px] text-muted">{footer.brandText}</p>
            <p className="mt-6 flex items-center gap-4 text-[15px] text-fg">
              <span aria-hidden className="glow-node mt-[3px] shrink-0" />
              {footer.availability}
            </p>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                <span aria-hidden className="inline-block h-3.5 w-1.5 -skew-x-12 bg-highlight" />
                {col.title}
              </p>
              <ul className="mt-5 grid gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterLinkItem link={l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Decorative wordmark, hidden from screen readers and search */}
        {/* <div
          aria-hidden
          className="mt-14 select-none overflow-hidden whitespace-nowrap font-display text-[clamp(64px,15vw,190px)] font-bold leading-[0.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_var(--wordmark)]"
        >
          asaddev
        </div> */}

        {/* Bottom bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-6 font-mono text-xs uppercase tracking-[0.12em] text-muted">
          <p>
            © {year} {site.name}
          </p>
          <p className="hidden sm:block">{footer.stack}</p>
          <a
            href="#"
            className="rounded-full border border-[var(--glass-border)] px-4 py-2.5 no-underline transition-colors duration-200 hover:text-highlight"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
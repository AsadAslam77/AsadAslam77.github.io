import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Container from "@/components/layout/Container";
import RevealOnView from "@/components/motion/RevealOnView";
import ServiceShowcase from "./services/ServiceShowcase";
import { services, servicesIntro } from "@/content/services";

export default function Services() {
  // Only use an image if the file exists at build time, so a missing file shows a placeholder, not a broken image
  const items = services.map((s) => ({
    ...s,
    image: s.image && existsSync(join(process.cwd(), "public", s.image)) ? s.image : undefined,
  }));

  return (
    <section id="services" aria-labelledby="services-title" className="pb-24 pt-8 md:pb-32">
      <Container size="wide">
        <RevealOnView>
          <p className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.14em] text-muted">
            <span aria-hidden className="inline-block h-5 w-2 -skew-x-12 bg-highlight" />
            {servicesIntro.eyebrow}
          </p>
          <div className="mt-6 grid items-end gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
            <h2
              id="services-title"
              className="font-display text-[clamp(44px,8vw,120px)] font-bold leading-[0.92] tracking-[-0.055em]"
            >
              {servicesIntro.title}
            </h2>
            <div className="lg:text-right">
              <p className="max-w-[420px] text-lg text-muted sm:text-xl lg:ml-auto">{servicesIntro.text}</p>
              <Link
                href={servicesIntro.cta.href}
                className="mt-6 inline-block border-b-2 border-fg pb-0.5 font-medium !text-fg no-underline transition-colors hover:border-highlight hover:!text-highlight"
              >
                {servicesIntro.cta.label}
              </Link>
            </div>
          </div>
        </RevealOnView>

        <div className="mt-12 md:mt-16">
          <ServiceShowcase items={items} />
        </div>
      </Container>
    </section>
  );
}
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import RevealOnView from "@/components/motion/RevealOnView";
import Chip from "@/components/ui/Chip";
import { services, servicePage } from "@/content/services";
import { site } from "@/content/site";

// Static export: every slug must be known at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const find = (slug: string) => services.find((s) => s.slug === slug);
const urlFor = (slug: string) => `${site.url}/services/${slug}/`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};

  const fullTitle = `${s.title} | ${site.name}`;
  const url = urlFor(s.slug);

  return {
    title: s.title, // the layout template appends "| Muhammad Asad"
    description: s.description,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description: s.description,
      locale: "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: s.description,
      images: ["/og.png"],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();

  const url = urlFor(s.slug);
  const personId = `${site.url}/#person`;
  const others = services.filter((o) => o.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.title,
        description: s.description,
        serviceType: s.group,
        url,
        provider: { "@id": personId },
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: s.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <Container size="medium">
          {/* Breadcrumb: a real link back, and the trail search engines read */}
          <nav aria-label="Breadcrumb" className="pt-14 sm:pt-20">
            <ol className="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.14em] text-muted">
              <li>
                <Link href="/#services" className="!text-muted no-underline hover:!text-highlight">
                  {servicePage.backLabel}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-fg">{s.group}</li>
            </ol>
          </nav>

          <header className="mt-6">
            <h1 className="max-w-[900px] font-display text-[clamp(40px,7vw,86px)] font-bold uppercase leading-[0.94] tracking-[-0.045em]">
              {s.title}
            </h1>
            <p className="mt-6 max-w-[680px] text-lg text-muted sm:text-xl">{s.description}</p>
            <p className="mt-4 max-w-[680px] text-lg text-fg/85 sm:text-xl">
              {servicePage.deliversPrefix} {s.delivers}.
            </p>
          </header>

          {s.image ? (
            <RevealOnView>
              <figure className="relative mt-12 aspect-[14/10] object-cover w-full overflow-hidden  rounded-[28px] border border-[var(--card-border)] md:mt-16 md:rounded-[36px]">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1180px, 100vw"
                  className=" object-center"
                />
              </figure>
            </RevealOnView>
          ) : null}

          <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
            <RevealOnView>
              <section aria-labelledby="gets-title">
                <h2
                  id="gets-title"
                  className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
                >
                  {servicePage.getsTitle}
                </h2>
                <ul className="mt-8 space-y-5">
                  {s.gets.map((g) => (
                    <li key={g} className="flex gap-4 text-lg sm:text-xl">
                      <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span className="text-fg/90">{g}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </RevealOnView>

            <RevealOnView delay={0.1}>
              <section aria-labelledby="stack-title">
                <h2
                  id="stack-title"
                  className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
                >
                  {servicePage.stackTitle}
                </h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  {s.stack.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </section>
            </RevealOnView>
          </div>

          <RevealOnView>
            <section
              aria-labelledby="service-cta-title"
              className="card-solid mt-16 rounded-[28px] p-8 sm:p-10 md:mt-24 md:rounded-[36px] md:p-14"
            >
              <h2
                id="service-cta-title"
                className="font-display text-[clamp(28px,4vw,52px)] font-bold leading-[1.02] tracking-[-0.04em]"
              >
                {servicePage.ctaTitle}
              </h2>
              <p className="mt-5 max-w-[560px] text-lg text-muted sm:text-xl">
                {servicePage.ctaText}
              </p>
              <Link
                href={servicePage.ctaHref}
                className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 font-medium !text-on-accent no-underline"
              >
                {servicePage.ctaLabel}
              </Link>
            </section>
          </RevealOnView>

          {/* Internal linking: every service page reaches the other four */}
          <section aria-labelledby="others-title" className="mt-20 pb-24 md:mt-28 md:pb-32">
            <h2
              id="others-title"
              className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {servicePage.othersTitle}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/services/${o.slug}/`}
                    className="glass group flex items-center justify-between gap-4 rounded-[22px] px-6 py-5 no-underline !text-fg transition-colors hover:!text-highlight"
                  >
                    <span>
                      <span className="block font-mono text-xs uppercase tracking-[0.14em] text-muted">
                        {o.group}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                        {o.title}
                      </h3>
                    </span>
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
                      className="shrink-0"
                    >
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </main>
    </>
  );
}

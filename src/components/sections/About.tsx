import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Container from "@/components/layout/Container";
import RevealOnView from "@/components/motion/RevealOnView";
import { about } from "@/content/about";

export default function About() {
  // Use the photo if the file exists at build time, otherwise show a placeholder
  const hasPhoto = existsSync(join(process.cwd(), "public", about.photo.src));

  return (
    <section id="about" aria-labelledby="about-title" className="pb-24 pt-8 md:pb-32">
      <Container size="medium">
        {/* <RevealOnView>
          <p className="mb-8 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.14em] text-muted md:mb-12">
            <span aria-hidden className="inline-block h-5 w-2 -skew-x-12 bg-highlight" />
            {about.eyebrow}
          </p>
        </RevealOnView> */}

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 xl:gap-24">
          {/* Photo */}
          <RevealOnView>
            <figure className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[28px] border border-[var(--card-border)] shadow-[0_24px_60px_rgba(0,0,0,0.3)] md:rounded-[36px] lg:mx-0">
              {hasPhoto ? (
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover object-[50%_25%]"
                />
              ) : (
                /* Stand-in until a photo is added. A branded monogram panel rather than
                   build instructions, so the section still looks finished to a visitor.
                   Decorative: the figcaption underneath carries the name. */
                <div aria-hidden className="relative h-full w-full bg-[var(--card-bg)]">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(120% 90% at 18% 112%, var(--blob-green), transparent 62%)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[clamp(76px,19vw,160px)] font-bold leading-none tracking-[-0.07em] text-[var(--wordmark)]">
                      MA
                    </span>
                  </div>
                </div>
              )}
              <figcaption className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-[13px] sm:text-sm">
                {about.photo.caption}
              </figcaption>
            </figure>
          </RevealOnView>

          {/* Text */}
          <RevealOnView delay={0.1}>
            <h2
              id="about-title"
              className="font-display text-[clamp(34px,4.2vw,64px)] font-bold leading-[0.98] tracking-[-0.045em]"
            >
              <span className="text-fg">{about.lead}</span>{" "}
              <span className="text-muted">{about.rest}</span>
            </h2>
            <p className="mt-8 max-w-[580px] text-lg leading-relaxed text-fg/85 sm:text-xl md:mt-10">
              {about.body}
            </p>
          </RevealOnView>
        </div>
      </Container>
    </section>
  );
}
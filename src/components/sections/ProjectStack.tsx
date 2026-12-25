"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Chip from "@/components/ui/Chip";
import type { Project } from "@/types/project";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectStack({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="flex flex-col gap-[12svh] md:gap-[18vh]">
      {projects.map((p, i) => (
        <ProjectCard
          key={p.slug}
          project={p}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

function ProjectCard({
  project: p,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const target = index === total - 1 ? 1 : 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  const media = (
    <>
      {p.image ? (
        <Image
          src={p.image}
          alt={p.imageAlt}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div
          aria-hidden
          data-nosnippet
          className="preview-bg flex h-full w-full items-center justify-center px-4 text-center text-sm text-muted"
        >
          {p.placeholder}
        </div>
      )}

      {/* Arrow on live projects */}
      {p.href && (
        <span
          aria-hidden
          className="glass absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:bottom-4 md:right-4"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </span>
      )}
    </>
  );

  // The framed picture: rounded, thin border, soft shadow
  const frameCls =
    "relative block h-full w-full overflow-hidden rounded-[14px] border border-[var(--card-border)] shadow-[0_14px_40px_rgba(0,0,0,0.28)] md:rounded-[20px]";

  return (
    <div
      className="sticky top-[calc(88px_+_var(--i)_*_12px)] md:top-[calc(108px_+_var(--i)_*_20px)] [@media(max-height:520px)]:static"
      style={{ "--i": index } as React.CSSProperties}
    >
      <motion.article
        style={{ scale: reduce ? 1 : scale, transformOrigin: "top center" }}
        className="group card-solid grid h-[clamp(540px,calc(100svh-124px),720px)] grid-rows-[3fr_2fr] overflow-hidden rounded-[24px] md:h-[min(760px,calc(100svh-160px))] md:grid-cols-[2fr_3fr] md:grid-rows-1 md:rounded-[36px]"
      >
        {/* Content: 40% (bottom on phones, left on desktop) */}
        <div className="flex min-h-0 min-w-0 flex-col justify-center p-5 sm:p-7 md:p-10 lg:p-12 xl:p-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs">
            <span className="text-fg">
              {pad(index + 1)} / {pad(total)}
            </span>
            <span className="mx-2">·</span>
            {p.category}
          </p>

          <h3 className="mt-3 break-words font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-4xl md:mt-5 lg:text-5xl xl:text-6xl">
            {p.title}
          </h3>

          <p className="mt-3 line-clamp-2 max-w-[460px] text-base text-muted sm:line-clamp-3 md:mt-5 md:line-clamp-none md:text-lg">
            {p.description}
          </p>

          {p.tech.length > 0 && (
            <ul className="mt-5 hidden flex-wrap gap-2 sm:flex md:mt-6">
              {p.tech.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 md:mt-8">
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${p.title} (opens in a new tab)`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium !text-on-accent no-underline transition-transform duration-200 hover:-translate-y-0.5 md:px-7 md:py-3.5"
              >
                <span aria-hidden className="inline-block h-4 w-1.5 -skew-x-12 bg-on-accent/70" />
                Visit live site
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-4 py-2 text-sm text-muted">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                Private project
              </p>
            )}
          </div>
        </div>

        {/* Image: 60% (top on phones, right on desktop), framed with padding */}
        <div className="min-h-0 p-3 max-md:order-first max-md:pb-0 md:py-4 md:pl-0 md:pr-4 lg:py-5 lg:pr-5">
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className={frameCls}
            >
              {media}
            </a>
          ) : (
            <div className={frameCls}>{media}</div>
          )}
        </div>
      </motion.article>
    </div>
  );
}
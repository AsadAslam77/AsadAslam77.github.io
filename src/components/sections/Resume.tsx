import Link from "next/link";
import Container from "@/components/layout/Container";
import RevealOnView from "@/components/motion/RevealOnView";
import { resume } from "@/content/resume";

const line = "border-[color-mix(in_srgb,var(--fg)_14%,transparent)]";

export default function Resume() {
  const { card } = resume;

  return (
    <section id="resume" aria-labelledby="resume-title" className="relative pb-24 pt-8 md:pb-32">
      <Container size="medium">
        <RevealOnView>
          <p aria-hidden className="mb-5 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="h-px w-28 bg-accent/60" />
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6">
            <h2
              id="resume-title"
              className="font-display text-[clamp(44px,7vw,104px)] font-bold leading-[0.95] tracking-[-0.05em]"
            >
              {resume.title.before}
              <span className="text-accent-soft">{resume.title.accent}</span>
              {resume.title.after}
            </h2>
            <p className="max-w-[340px] text-muted sm:text-right">
              The short version: experience, education and tools, on two pages.
            </p>
          </div>
        </RevealOnView>

        <div className="mt-10 grid items-stretch gap-10 md:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6.5fr)] lg:gap-14 xl:gap-20">
          {/* Dark card */}
          <RevealOnView className="h-full">
            <div className="relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-[32px] border border-white/15 bg-[linear-gradient(155deg,#12392d_0%,#0b2019_42%,#07140f_100%)] p-7 text-[#F4FBF7] shadow-[0_30px_70px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-10 lg:min-h-[540px]">
              <div aria-hidden className="hero-arc absolute -bottom-32 -right-32 aspect-square w-[360px] opacity-90" />
              <div aria-hidden className="hero-ring absolute -bottom-12 -right-6 aspect-square w-[420px]" />

              <div className="relative">
                <p className="flex items-center gap-4 text-lg text-[#9DB0A6]">
                  {card.name}
                  <span aria-hidden className="hidden h-px w-24 bg-white/25 sm:block" />
                </p>
                <h3 className="mt-6 font-display text-[clamp(28px,3.2vw,46px)] font-medium leading-[1.08] tracking-[-0.03em]">
                  {card.headline}
                  <span className="text-[#34D399]">.</span>
                </h3>
              </div>

              <div className="relative mt-10">
                <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href={card.download.href}
                    download
                    className="btn-glow group inline-flex items-center gap-2.5 rounded-full bg-[#6EE7B7] px-6 py-3.5 font-medium !text-[#06100D] no-underline transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
                    </svg>
                    {card.download.label}
                  </a>
                  <Link
                    href={card.view.href}
                    className="inline-flex items-center gap-2 border-b border-white/70 pb-0.5 !text-[#F4FBF7] no-underline transition-colors hover:border-[#FCD34D] hover:!text-[#FCD34D]"
                  >
                    {card.view.label}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>

                <p className="mt-8 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/10 pt-5 text-sm text-[#9DB0A6]">
                  {card.meta.map((m, i) => (
                    <span key={m} className="flex items-center gap-3">
                      {i > 0 && <span aria-hidden>·</span>}
                      {m}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </RevealOnView>

          {/* Rows */}
          <RevealOnView delay={0.1}>
            <dl className={`border-t ${line}`}>
              {resume.rows.map((r) => (
                <div
                  key={r.label}
                  className={`group grid gap-2 border-b py-5 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-0 sm:py-6 md:py-6 ${line}`}
                >
                  <dt className="flex items-center gap-1 text-sm uppercase tracking-wide text-muted transition-colors duration-300 sm:text-lg sm:normal-case sm:tracking-normal group-hover:text-accent-soft">
                    {r.label}
                  </dt>
                  <dd className="sm:pl-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-display text-lg font-bold tracking-[-0.02em] sm:text-xl sm:leading-tight md:text-[26px]">
                        {r.title}
                      </p>
                      {"badge" in r && (
                        <span className="whitespace-nowrap text-xs text-muted sm:text-sm">
                          {r.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-[520px] text-sm text-muted sm:mt-2.5 sm:text-base">
                      {r.text}
                    </p>
                  </dd>
                </div>
              ))}

              <div
                className={`group grid gap-2 border-b py-5 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-0 sm:py-6 md:py-6 ${line}`}
              >
                <dt className="text-sm uppercase tracking-wide text-muted transition-colors duration-300 sm:text-lg sm:normal-case sm:tracking-normal group-hover:text-accent-soft">
                  {resume.toolsLabel}
                </dt>
                <dd className="sm:pl-8">
                  <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                    {resume.tools.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent-soft sm:px-4 sm:py-2 sm:text-[15px] ${line}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </RevealOnView>
        </div>
      </Container>
    </section>
  );
}
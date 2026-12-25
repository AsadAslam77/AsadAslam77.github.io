import RevealOnView from "@/components/motion/RevealOnView";
import ProcessTimeline from "./ProcessTimeline";
import { processIntro, processSteps } from "@/content/process";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="pb-24 pt-8 md:pb-32">
      <RevealOnView>
        <p className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.14em] text-muted">
          <span aria-hidden className="inline-block h-5 w-2 -skew-x-12 bg-highlight" />
          {processIntro.eyebrow}
        </p>
        <div className="mt-6 grid items-end gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
          <h2
            id="process-title"
            className="font-display text-[clamp(44px,6.5vw,96px)] font-bold leading-[0.95] tracking-[-0.05em]"
          >
            {processIntro.title}
          </h2>
          <p className="max-w-[420px] text-lg text-muted sm:text-xl lg:ml-auto lg:text-right">
            {processIntro.text}
          </p>
        </div>
      </RevealOnView>

      <div className="mt-12 md:mt-16">
        <ProcessTimeline steps={processSteps} />
      </div>
    </section>
  );
}
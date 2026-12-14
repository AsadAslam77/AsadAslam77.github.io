import Chip from "@/components/ui/Chip";
import KineticText from "@/components/motion/KineticText";
import RevealOnView from "@/components/motion/RevealOnView";
import { statement } from "@/content/statement";

export default function Statement() {
  return (
    <section className="pb-24 pt-4 md:pb-32">
      <KineticText
        as="h2"
        text={statement.headline}
        className="max-w-[1000px] font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl md:text-6xl xl:text-[84px]"
      />
      <KineticText
        as="p"
        tone="muted"
        text={statement.body}
        className="mt-8 max-w-[640px] text-lg sm:text-xl md:mt-10"
      />
      <RevealOnView delay={0.1} className="mt-10 flex flex-wrap gap-3">
        {statement.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </RevealOnView>
    </section>
  );
}
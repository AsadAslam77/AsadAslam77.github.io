import Chip from "@/components/ui/Chip";
import KineticText from "@/components/motion/KineticText";
import RevealOnView from "@/components/motion/RevealOnView";
import { statement } from "@/content/statement";

export default function Statement() {
  return (
    <section className="pb-24 pt-4 md:pb-32">
      <KineticText
        text={statement.headline}
        className="max-w-[1100px] font-display text-[40px] font-bold uppercase leading-[0.98] tracking-[-0.035em] sm:text-6xl md:text-7xl xl:text-[88px]"
      />
      {/* Same display face, caps and weight as the headline, about half the size.
          Hierarchy comes from scale and the muted settle colour, not a different font. */}
      <KineticText
        text={statement.body}
        as="p"
        tone="muted"
        className="mt-8 max-w-[900px] font-display text-[22px] font-bold uppercase leading-[1.04] tracking-[-0.03em] sm:text-[30px] md:mt-10 md:text-[36px] xl:text-[44px]"
      />
      <RevealOnView delay={0.1} className="mt-10 flex flex-wrap gap-3">
        {statement.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </RevealOnView>
    </section>
  );
}

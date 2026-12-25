import { TechIcon } from "@/components/ui/TechIcon";

// Chips carry a tech mark when the label matches one. TechIcon returns null for
// anything else, so plain chips keep rendering exactly as before.
export default function Chip({ children, icon }: { children: React.ReactNode; icon?: string }) {
  const name = icon ?? (typeof children === "string" ? children : undefined);

  return (
    <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm sm:px-4 sm:text-[15px]">
      {name ? <TechIcon name={name} className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" /> : null}
      {children}
    </span>
  );
}

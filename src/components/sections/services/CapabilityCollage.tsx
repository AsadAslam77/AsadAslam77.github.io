import Image from "next/image";
import { capabilityTiles } from "@/content/capabilities";

export default function CapabilityCollage() {
  return (
    <div
      aria-label="Examples of work across devices"
      className="rounded-[32px] bg-[color-mix(in_srgb,var(--accent)_14%,var(--bg))] p-3 sm:p-5 md:p-6"
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
        {capabilityTiles.map((t) => (
          <li
            key={t.label}
            className={`${t.wide ? "col-span-2 md:col-span-3" : "col-span-1 md:col-span-2"}`}
          >
            <figure
              className={`card-solid relative overflow-hidden rounded-2xl ${t.aspect}`}
            >
              {t.src ? (
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="object-cover object-top"
                />
              ) : (
                <div
                  aria-hidden
                  data-nosnippet
                  className="slot flex h-full w-full items-center justify-center p-3 text-center text-xs text-muted"
                >
                  {t.label}
                </div>
              )}
              <span className="sr-only">{t.alt}</span>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
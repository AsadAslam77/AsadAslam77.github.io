// Collage tiles on the right. Add `src` once a screenshot is in public/images/capabilities/.
// Tailwind scans this file, so keep the aspect classes as written.
export const capabilityTiles = [
  { label: "Website · laptop", alt: "Responsive business website shown on a laptop", wide: true, aspect: "aspect-[4/3]", src: undefined as string | undefined },
  { label: "Website · phone", alt: "Website shown on a phone", wide: false, aspect: "aspect-[3/4]", src: undefined as string | undefined },
  { label: "App · phone", alt: "Mobile app screen on a phone", wide: false, aspect: "aspect-[3/4]", src: undefined as string | undefined },
  { label: "Store · tablet", alt: "Online store product page on a tablet", wide: true, aspect: "aspect-[4/3]", src: undefined as string | undefined },
  { label: "Admin dashboard", alt: "Admin dashboard with charts and tables", wide: true, aspect: "aspect-[16/10]", src: undefined as string | undefined },
  { label: "AI assistant", alt: "AI assistant chat interface", wide: false, aspect: "aspect-[3/4]", src: undefined as string | undefined },
] as const;
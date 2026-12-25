import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "wajood",
    title: "Wajood",
    category: "E-commerce",
    description:
      "A headless Shopify store for a Pakistani streetwear brand, with filtering, wishlist, accounts and order tracking.",
    tech: ["Shopify Hydrogen", "React", "TypeScript", "Tailwind"],
    href: "https://wajood.us",
    hrefLabel: "wajood.us",
        image: "/images/projects/hero.webp",
    imageAlt: "Wajood storefront home page",
    placeholder: "[Screenshot: wajood-home.png]",
  },
  {
    slug: "perfect-dairy-instrument",
    title: "Perfect Dairy Instrument",
    category: "Web",
    description:
      "E-commerce storefront and custom admin dashboard for dairy farm machinery, spare parts, and nationwide service requests.",
    tech: [], // TODO: add the real tech stack
    href: "https://perfect-dairy-equipments.vercel.app/",
    hrefLabel: "https://perfect-dairy-equipments.vercel.app/",
      image: "/images/projects/perfect-dairy-instruments.webp",
    imageAlt: "Perfect Dairy Instrument marketplace home page",
    placeholder: "[Screenshot:perfect-dairy-equipment.png]",
  },
  {
    slug: "petnova",
    title: "PetNova",
    category: "Mobile",
    description:
      "A pet care app with health tracking and AI product recommendations through Firebase Cloud Functions.",
    tech: ["Expo", "React Native", "Firebase", "OpenAI API"],
    // no href: shows as a private project until you add a link
     image: "/images/projects/petnova-image.webp",
    imageAlt: "PetNove app weight tracking screen",
    placeholder: "[Screenshot: petnove-weight.png]",
  },
];

export const workIntro = {
  eyebrow: "Selected work",
  title: "Products I’ve built and shipped.",
} as const;
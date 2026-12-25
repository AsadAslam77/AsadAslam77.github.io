import type { Service } from "@/types/service";

export const servicesIntro = {
  eyebrow: "Services",
  title: "Five things I do well",
  text: "One developer from the first call to launch day and after: design, build and support.",
  cta: { label: "Start a project", href: "/contact/" },
} as const;

// Copy for the /services/<slug>/ detail pages
export const servicePage = {
  backLabel: "Services",
  getsTitle: "What you get",
  stackTitle: "Built with",
  deliversPrefix: "You end up with",
  ctaTitle: "Start a project",
  ctaText: "Tell me what you need and I will come back with a plan, a price and a timeline.",
  ctaLabel: "Get in touch",
  ctaHref: "/contact/",
  othersTitle: "Other services",
} as const;

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    group: "Web & commerce",
    description:
      "Fast, SEO-friendly websites and web apps with Next.js, React and Node.js, from landing pages to platforms with login and user roles.",
    delivers: "a live site",
    gets: ["Responsive on every device", "SEO-ready pages", "Deployed and live"],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind"],
    cta: { label: "Start a web project", href: "/contact/" },
    image: "/images/services/web-development.webp", 
    imageAlt: "A website built with Next.js shown on desktop and phone",
  },
  {
    slug: "online-stores",
    title: "Online stores",
    group: "Web & commerce",
    description:
      "Shopify stores, including custom headless storefronts with filtering, wishlists, customer accounts and order tracking.",
    delivers: "a store ready to sell",
    gets: ["Product filtering and search", "Customer accounts and wishlist", "Order tracking"],
    stack: ["Shopify", "Hydrogen", "React", "TypeScript"],
    cta: { label: "Plan a store", href: "/contact/" },
      image: "/images/services/online-stores.webp", 
    imageAlt: "An online store built on Shopify shown on desktop and phone",
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    group: "Apps",
    description:
      "iOS and Android apps from one codebase, with Firebase for login, data and real-time updates.",
     delivers: "an app ready for store submission",
    gets: [
      "iOS and Android from one codebase",
      "Login and real-time data",
      "Ready for store submission",
    ],
    stack: ["React Native", "Expo", "Firebase"],
    cta: { label: "Discuss an app", href: "/contact/" },
    image: "/images/services/mobile-apps.webp",
    imageAlt: "A mobile app built with React Native shown on two phones",
  },
  {
    slug: "backends-admin-panels",
    title: "Backends and admin panels",
    group: "Backend & AI",
    description:
      "Authentication, databases, APIs and dashboards to manage products, orders and users.",
    delivers: "a dashboard your team can use",
    gets: ["Secure login and user roles", "Database and APIs", "An admin dashboard to manage data"],
    stack: ["Firebase", "REST APIs", "Node.js"],
    cta: { label: "Build a dashboard", href: "/contact/" },
    image: "/images/services/backends-admin-panels.webp",
    imageAlt: "An admin dashboard with a sidebar, charts and a data table",
  },
  {
    slug: "ai-features",
    title: "AI features",
    group: "Backend & AI",
    description:
      "Add AI to a product, such as product recommendations through the OpenAI API.",
    delivers: "a working AI feature",
    gets: [
      "A working AI feature inside your product",
      "API keys kept on the server",
      "Connected to your existing data",
    ],
    stack: ["OpenAI API", "Cloud Functions", "Firebase"],
    cta: { label: "Add AI to my product", href: "/contact/" },
     image: "/images/services/ai-features.webp", 
    imageAlt: "An AI assistant suggesting products in a chat interface",
  },
];
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export const dynamic = "force-static";

// Real content dates, not `new Date()`. A build timestamp would tell crawlers
// every page changed on every deploy, even for a CSS tweak, which makes the
// signal worthless. Bump the date for a page when its copy actually changes.
const lastUpdated = {
  home: "2026-12-25",
  contact: "2026-12-25",
  services: "2026-12-25",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: lastUpdated.home,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/contact/`,
      lastModified: lastUpdated.contact,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}/`,
      lastModified: lastUpdated.services,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/experience/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ];
}
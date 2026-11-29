import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl(), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/proekty"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...cases.map((c) => ({
      url: absoluteUrl(`/proekty/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

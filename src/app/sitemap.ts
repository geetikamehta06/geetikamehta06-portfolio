import { siteUrl } from "@/content/links";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: "2026-12-19",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

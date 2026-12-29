import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const published = new Date("2026-12-13T00:00:00Z");

  const guides = [
    "/vo2-estimator",
    "/zone-2-heart-rate-calculator",
    "/vo2-max-longevity",
    "/improve-vo2-max-after-50",
    "/improve-biological-age",
    "/best-sleep-habits-biological-age",
    "/protein-muscle-longevity-after-50",
    "/supplement-guide",
    ...ARTICLES.map((article) => `/${article.slug}`),
  ];

  const trust = ["/about", "/articles", "/privacy", "/terms", "/contact"];

  const featured = new Set<string>([
    "/vo2-estimator",
    "/zone-2-heart-rate-calculator",
    ...ARTICLES.map((article) => `/${article.slug}`),
  ]);

  return [
    {
      url: base,
      lastModified: published,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...guides.map((path) => ({
      url: `${base}${path}`,
      lastModified: published,
      changeFrequency: "monthly" as const,
      priority: featured.has(path) ? 0.8 : 0.7,
    })),
    ...trust.map((path) => ({
      url: `${base}${path}`,
      lastModified: published,
      changeFrequency: "yearly" as const,
      priority: path === "/articles" ? 0.8 : 0.4,
    })),
  ];
}

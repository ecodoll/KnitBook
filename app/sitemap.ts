import type { MetadataRoute } from "next";
import { getAllGuides } from "@/lib/knitbook/guides";
import { getPageUrl } from "@/lib/knitbook/site";

/**
 * 공개 페이지만 사이트맵에 넣어 크롤러가 따라오게 한다.
 */
const sitemap = (): MetadataRoute.Sitemap => {
  const guides = getAllGuides();
  const latestGuideDate = guides.reduce((latest, guide) => {
    return guide.updatedAt > latest ? guide.updatedAt : latest;
  }, "2026-09-15");
  const lastModified = new Date(latestGuideDate);

  const staticPaths = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/guides", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/tools", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/tools/gauge", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/tools/yarn", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/tools/needles", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/tools/abbreviations", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/terms", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.6 },
  ];

  const staticEntries = staticPaths.map((entry) => ({
    url: getPageUrl(entry.path),
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  })) satisfies MetadataRoute.Sitemap;

  const guideEntries = guides.map((guide) => ({
    url: getPageUrl(`/guides/${guide.slug}`),
    lastModified: new Date(
      guide.updatedAt < "2026-12-28" ? "2026-12-28" : guide.updatedAt
    ),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...guideEntries];
};

export default sitemap;

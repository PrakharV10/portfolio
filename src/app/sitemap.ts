import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/work";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = caseStudies.map((c) => c.updated).sort().at(-1);
  return [
    { url: site.url, lastModified: latest, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}`,
      lastModified: c.updated,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}

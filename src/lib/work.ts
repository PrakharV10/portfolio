export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  role: string;
  tags: string[];
  featured: boolean;
  /** Short label shown in the screenshot placeholder until a real image is added. */
  visual: string;
  /** Date the case study was last edited (YYYY-MM-DD). Used for the sitemap and Article JSON-LD. */
  updated: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "cascaid-monorepo",
    visual: "Cascaid apps",
    title: "One monorepo for four healthcare apps",
    summary:
      "Set up Turborepo from scratch with shared packages, lint and type standards, and feature flags for client branding and staged rollouts.",
    context: "Fountane · Healthcare",
    role: "Frontend Lead",
    tags: ["Turborepo", "React", "Feature flags"],
    featured: true,
    updated: "2026-12-31",
  },
  {
    slug: "report-engine",
    visual: "Report engine",
    title: "A report engine that writes its own layouts",
    summary:
      "A JSON-driven rendering engine behind 10 report types, plus an LLM pipeline that turns a plain-English prompt into a report definition.",
    context: "Fountane · Healthcare platform",
    role: "Frontend Lead",
    tags: ["Server-driven UI", "LLM pipeline"],
    featured: true,
    updated: "2026-12-31",
  },
  {
    slug: "staynow-booking",
    visual: "StayNow booking",
    title: "Search to payment in Next.js",
    summary:
      "Real-time pricing over Server-Sent Events, map-based discovery and Razorpay checkout.",
    context: "StayNow · Hotel booking",
    role: "Frontend engineer",
    tags: ["Next.js", "SSE", "Payments"],
    featured: false,
    updated: "2026-12-31",
  },
  {
    slug: "invact-metaversity",
    visual: "Metaversity campus",
    title: "3D campus in the browser",
    summary:
      "Founding engineer on Next.js and React Three Fiber; cut network load by 90% with asset and CDN work.",
    context: "Invact Metaversity · 3D web",
    role: "Founding engineer",
    tags: ["Next.js", "React Three Fiber", "Performance"],
    featured: false,
    updated: "2026-12-31",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

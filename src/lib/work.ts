export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  role: string;
  tags: string[];
  featured: boolean;
  /** Short label shown on the home page card when it has no diagram. */
  visual: string;
  /** Date the case study was last edited (YYYY-MM-DD). Used for the sitemap and Article JSON-LD. */
  updated: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "cascaid-monorepo",
    visual: "Cascaid apps",
    title: "One monorepo, two healthcare brands",
    summary:
      "How I moved Cascaid's React app into a Turborepo, set up the shared packages and white-label foundation behind SimonMed's branded app, and cut the production build from about 18 MB to about 9 MB.",
    context: "Fountane · Cascaid healthcare platform",
    role: "Frontend Lead",
    tags: ["Turborepo", "Bun", "React", "TypeScript", "White-labelling", "Vite"],
    featured: true,
    updated: "2026-12-31",
  },
  {
    slug: "report-engine",
    visual: "Report engine",
    title: "From JSON templates to AI-assisted report pages",
    summary:
      "How I built the shared package behind our JSON-driven health reports, then led the move to a Figma-to-code workflow that cut a new report from one to two weeks to a day or two.",
    context: "Fountane · Cascaid healthcare platform",
    role: "Frontend Lead",
    tags: ["React", "TypeScript", "Server-driven UI", "Figma Make", "Cursor", "Vite"],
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

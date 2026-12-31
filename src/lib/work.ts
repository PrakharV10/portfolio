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
    visual: "StayNow map search",
    title: "Price pins on a map: building StayNow's hotel search",
    summary:
      "An Airbnb-style map search with React price pins and clustering, built as one drop-in component, plus the guest booking pages and tools for hotels.",
    context: "Fountane · StayNow hotel booking",
    role: "Frontend engineer",
    tags: ["Next.js", "Google Maps", "TypeScript", "RTK Query", "GraphQL"],
    featured: false,
    updated: "2026-12-31",
  },
  {
    slug: "staynow-rates-editor",
    visual: "Rates editor",
    title: "A rates grid that saves only what changed",
    summary:
      "Rebuilding StayNow's hotel rates and availability editor: one form for a grid of rooms, plans and dates, bulk edits, and saves that send only the cells a hotel changed.",
    context: "Fountane · StayNow hotel admin",
    role: "Frontend engineer",
    tags: ["React", "Ant Design", "TypeScript", "RTK Query", "GraphQL"],
    featured: false,
    updated: "2026-12-31",
  },
  {
    slug: "invact-metaversity",
    visual: "Metaversity campus",
    title: "Shrinking a 3D campus so it runs in the browser",
    summary:
      "An online campus built with React 17 and React Three Fiber: Draco cut the city model by 83%, collisions run in a web worker, and spaces load on entry.",
    context: "Invact Metaversity · 3D web",
    role: "Founding engineer",
    tags: ["React", "React Three Fiber", "three.js", "Performance"],
    featured: false,
    updated: "2026-12-31",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

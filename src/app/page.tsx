import Link from "next/link";
import { caseStudies } from "@/lib/work";
import { site } from "@/lib/site";
import { ContactLinks } from "@/components/ContactLinks";
import { MonorepoDiagram, ReportV2Diagram } from "@/components/diagrams";

const previews: Record<string, React.ReactNode> = {
  "report-engine": <ReportV2Diagram compact />,
  "cascaid-monorepo": <MonorepoDiagram compact />,
};

const stats = [
  { value: "18 → 9 MB", label: "Production bundle halved with code splitting and lazy loading" },
  { value: "80%", label: "Less time to build a health report, with a server-driven UI engine" },
  { value: "4 apps", label: "On one Turborepo monorepo, across 2 white-label tenants" },
  { value: "3", label: "Junior developers mentored into owning whole features" },
];

const sideProjects = [
  {
    context: "Side project · CLI",
    title: "Theme Bridge",
    summary: "One brand palette in, Ant Design, Tailwind v4 and CSS themes out, with a contrast audit.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted sm:text-[13px]">{children}</p>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-md bg-soft px-2.5 py-1.5 text-[13px] text-[#3a3f47]">{children}</li>;
}

export default function Home() {
  const featured = caseStudies.filter((c) => c.featured);
  const more = caseStudies.filter((c) => !c.featured);

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <section aria-labelledby="intro" className="flex max-w-[820px] flex-col gap-4 pb-9 pt-8 sm:gap-6 sm:pb-16 sm:pt-16 lg:pt-[72px]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent sm:text-sm">
          {site.jobTitle}
          <span className="hidden sm:inline"> · Next.js · React · TypeScript</span>
        </p>
        <h1 id="intro" className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[60px] lg:leading-[1.05]">
          I build the frontend foundations that product teams ship on.
        </h1>
        <p className="max-w-[680px] text-base leading-relaxed text-body sm:text-[19px]">
          Five years of production React. Most recently Frontend Lead on Cascaid, a healthcare platform, where I set up the
          monorepo, the report engine and the team practices behind four apps.
        </p>
        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:gap-3 sm:pt-2">
          <Link href="#work" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-[22px] text-[15px] font-semibold text-white hover:bg-accent-dark">
            See case studies
          </Link>
          {site.resumeUrl ? (
            <a href={site.resumeUrl} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#c9cdd3] px-[22px] text-[15px] font-semibold text-ink hover:bg-soft">
              Download resume
            </a>
          ) : null}
        </div>
      </section>

      <section aria-label="Results at a glance">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.value} className="bg-white p-4 sm:p-7">
              <p className="font-display text-2xl font-bold sm:text-[40px] sm:leading-tight">{s.value}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted sm:mt-2 sm:text-sm sm:leading-normal">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" aria-labelledby="work-title" className="flex scroll-mt-4 flex-col gap-7 pb-2 pt-12 sm:gap-10 sm:pb-6 sm:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="work-title" className="font-display text-[26px] font-bold tracking-[-0.01em] sm:text-4xl">
            Selected work
          </h2>
          <p className="hidden text-[15px] text-muted sm:block">Each one opens a short case study: problem, approach, result.</p>
        </div>

        {featured.map((c, i) => (
          <article key={c.slug} className="flex flex-col gap-4 border-b border-line pb-7 md:flex-row md:items-center md:gap-10 md:pb-10">
            <div
              aria-hidden="true"
              className={`flex w-full items-center justify-center rounded-xl bg-tint p-4 sm:p-6 md:aspect-[16/10] md:w-[53%] ${i % 2 === 1 ? "md:order-2" : ""}`}
            >
              <div className="w-full">{previews[c.slug] ?? <p className="text-center text-sm text-muted">{c.visual}</p>}</div>
            </div>
            <div className="flex flex-col gap-3 md:flex-1 md:gap-3.5">
              <Eyebrow>
                {c.context} · {c.role}
              </Eyebrow>
              <h3 className="font-display text-[22px] font-bold leading-tight sm:text-[28px]">
                <Link href={`/work/${c.slug}`} className="hover:text-accent">
                  {c.title}
                </Link>
              </h3>
              <p className="text-[15px] leading-relaxed text-body sm:text-base">{c.summary}</p>
              <ul aria-label="Tools" className="hidden flex-wrap gap-2 sm:flex">
                {c.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
              <Link href={`/work/${c.slug}`} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-accent hover:text-accent-dark">
                Read the case study <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </div>
          </article>
        ))}

        <ul className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          {more.map((c) => (
            <li key={c.slug}>
              <article className="flex h-full flex-col gap-2.5 rounded-xl border border-line p-5 hover:border-[#c9cdd3] sm:p-7">
                <Eyebrow>{c.context}</Eyebrow>
                <h3 className="font-display text-[19px] font-bold sm:text-[22px]">
                  <Link href={`/work/${c.slug}`} className="hover:text-accent">
                    {c.title}
                  </Link>
                </h3>
                <p className="text-[15px] leading-relaxed text-body">{c.summary}</p>
              </article>
            </li>
          ))}
          {sideProjects.map((p) => (
            <li key={p.title}>
              <article className="flex h-full flex-col gap-2.5 rounded-xl border border-line p-5 sm:p-7">
                <Eyebrow>{p.context}</Eyebrow>
                <h3 className="font-display text-[19px] font-bold sm:text-[22px]">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-body">{p.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-title" className="flex scroll-mt-4 flex-col gap-3 border-b border-line py-10 sm:flex-row sm:gap-12 sm:py-[72px]">
        <h2 id="about-title" className="font-display text-[26px] font-bold sm:w-60 sm:shrink-0 sm:text-4xl">
          About
        </h2>
        <div className="flex flex-col gap-3 sm:gap-4">
          <p className="text-base leading-relaxed text-[#33373e] sm:text-lg sm:leading-[1.7]">
            I care about fast pages, clean architecture and teams that can ship without me in the room. I&apos;ve led frontend
            delivery on two products, given a guest lecture on the Metaverse to 100+ students, and I animate 2D effects in my
            spare time.
          </p>
          <p className="text-sm text-muted sm:text-base">Based in {site.location} · Open to relocation · Available now</p>
        </div>
      </section>

      <footer id="contact" className="flex scroll-mt-4 flex-col gap-4 pb-14 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-[72px]">
        <h2 className="font-display text-[26px] font-bold sm:text-4xl">Let&apos;s talk.</h2>
        <ContactLinks />
      </footer>
    </div>
  );
}

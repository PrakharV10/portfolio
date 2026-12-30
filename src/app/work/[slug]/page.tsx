import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/work";
import { site } from "@/lib/site";
import { jsonLd } from "@/lib/json-ld";
import { ContactLinks } from "@/components/ContactLinks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const path = `/work/${study.slug}`;
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: study.title,
      description: study.summary,
      siteName: site.name,
      authors: [site.name],
      modifiedTime: study.updated,
    },
    twitter: { card: "summary_large_image", title: study.title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const { default: Body } = await import(`@/content/work/${study.slug}.mdx`);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    dateModified: study.updated,
    url: `${site.url}/work/${study.slug}`,
    mainEntityOfPage: `${site.url}/work/${study.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: study.tags.join(", "),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
      { "@type": "ListItem", position: 3, name: study.title, item: `${site.url}/work/${study.slug}` },
    ],
  };

  return (
    <article className="mx-auto max-w-[760px] px-5 pb-16 pt-6 sm:px-8 sm:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/#work" className="inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-dark">
          <span aria-hidden="true">←&nbsp;</span>All work
        </Link>
      </nav>
      <header className="flex flex-col gap-4 border-b border-line pb-8 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted sm:text-[13px]">
          {study.context} · {study.role}
        </p>
        <h1 className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-5xl">{study.title}</h1>
        <p className="text-[17px] leading-relaxed text-body sm:text-[19px]">{study.summary}</p>
        <ul aria-label="Tools" className="flex flex-wrap gap-2">
          {study.tags.map((t) => (
            <li key={t} className="rounded-md bg-soft px-2.5 py-1.5 text-[13px] text-[#3a3f47]">
              {t}
            </li>
          ))}
        </ul>
      </header>
      <div className="pt-2">
        <Body />
      </div>
      <footer className="mt-14 flex flex-col gap-4 border-t border-line pt-8">
        <p className="font-display text-2xl font-bold">Hiring for frontend? Let&apos;s talk.</p>
        <ContactLinks />
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />
    </article>
  );
}

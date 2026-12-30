import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og";
import { caseStudies, getCaseStudy } from "@/lib/work";

export const alt = "Case study by Prakhar Varshney";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return new ImageResponse(
    <OgCard eyebrow={study ? `Case study · ${study.context}` : "Case study"} title={study?.title ?? "Case study"} />,
    size,
  );
}

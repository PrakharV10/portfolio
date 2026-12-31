import type { MDXComponents } from "mdx/types";
import {
  BrandFlowDiagram,
  CampusLoadDiagram,
  DomainStatusDiagram,
  MapSearchDiagram,
  MonorepoDiagram,
  RatesEditorDiagram,
  RatesGridDiagram,
  ReportV1Diagram,
  ReportV2Diagram,
} from "@/components/diagrams";

const components: MDXComponents = {
  ReportV1Diagram,
  ReportV2Diagram,
  MonorepoDiagram,
  BrandFlowDiagram,
  MapSearchDiagram,
  RatesGridDiagram,
  RatesEditorDiagram,
  DomainStatusDiagram,
  CampusLoadDiagram,
  h2: (props) => <h2 className="mt-10 font-display text-2xl font-bold sm:text-[28px]" {...props} />,
  h3: (props) => <h3 className="mt-8 font-display text-xl font-bold" {...props} />,
  p: (props) => <p className="mt-4 text-base leading-[1.75] text-[#33373e] sm:text-[17px]" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[1.7] text-[#33373e] sm:text-[17px]" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-[1.7] text-[#33373e] sm:text-[17px]" {...props} />,
  a: (props) => <a className="font-medium text-accent underline underline-offset-4 hover:text-accent-dark" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  code: (props) =>
    "data-language" in props ? (
      <code {...props} />
    ) : (
      <code className="rounded bg-soft px-1.5 py-0.5 font-mono text-[0.9em]" {...props} />
    ),
  figure: (props) => <figure className="mt-5" {...props} />,
  pre: (props) => (
    <pre
      className="overflow-x-auto rounded-lg border border-line bg-[#f6f8fa] p-4 font-mono text-[13px] leading-relaxed sm:text-sm"
      {...props}
    />
  ),
  table: (props) => (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[15px] sm:text-base" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b-2 border-line px-3 py-2 font-semibold text-ink" {...props} />,
  td: (props) => <td className="border-b border-line px-3 py-2 tabular-nums text-[#33373e]" {...props} />,
  em: (props) => <em className="text-muted" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

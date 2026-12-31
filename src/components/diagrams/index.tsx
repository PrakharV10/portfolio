import { Flow } from "./Flow";
import { MonorepoDiagram } from "./MonorepoDiagram";

export { Flow, MonorepoDiagram };

const v1Steps = [
  { title: "Report JSON", note: "A list of typed blocks" },
  { title: "Typed registry", note: "Block type to component" },
  { title: "Shared components", note: "93 block types, 6 layouts" },
  { title: "Report page", note: "Same package in patient and admin apps" },
];

const v2Steps = [
  { title: "Figma", note: "Approved design" },
  { title: "Figma Make", note: "Exported React" },
  { title: "Monorepo", note: "Zip imported" },
  { title: "Cursor rules", note: "Clean up, reuse shared parts" },
  { title: "Lazy route", note: "Live data connected" },
];

const brandSteps = [
  { title: "BRAND variable", note: "Set at build time" },
  { title: "Brand config", note: "Theme, settings, feature flags" },
  { title: "CSS variables", note: "Colours written to :root" },
  { title: "Shared components", note: "Same code for both brands" },
];

export function ReportV1Diagram() {
  return <Flow steps={v1Steps} caption="V1: the backend sent JSON, and the shared package turned each block into a component." />;
}

export function ReportV2Diagram({ compact = false }: { compact?: boolean }) {
  return compact ? (
    <Flow steps={v2Steps.map(({ title }) => ({ title }))} compact />
  ) : (
    <Flow steps={v2Steps} caption="V2: each report starts from the approved design and ends as its own lazy-loaded route." />
  );
}

export function BrandFlowDiagram() {
  return <Flow steps={brandSteps} caption="One environment variable picks the brand. Components only read CSS variables." />;
}

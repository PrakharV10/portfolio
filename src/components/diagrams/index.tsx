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

const mapSteps = [
  { title: "Search results", note: "Hotels with a position and price" },
  { title: "HotelMap", note: "One component, imported once" },
  { title: "Clusters", note: "Nearby hotels merged when zoomed out" },
  { title: "Price pins", note: "Clusters split as you zoom in" },
  { title: "Results list", note: "Clicking a pin scrolls to the hotel" },
];

const ratesSteps = [
  { title: "Hotel edits cells", note: "Price and rooms per date" },
  { title: "Compare with original", note: "Find the cells that changed" },
  { title: "Send changes only", note: "Not the whole table" },
];

const domainSteps = [
  { title: "Unlinked", note: "No custom domain yet" },
  { title: "DNS pending", note: "Waiting for records to take effect" },
  { title: "Live", note: "Hotel site on its own domain" },
];

export function MapSearchDiagram() {
  return <Flow steps={mapSteps} caption="The map search: the page passes in hotels, and the component handles clusters, pins and zoom." />;
}

export function RatesGridDiagram() {
  return <Flow steps={ratesSteps} caption="The rates grid sends only what the hotel changed." />;
}

export function DomainStatusDiagram() {
  return <Flow steps={domainSteps} caption="A custom domain moves through three states, and the screen shows which one it's in." />;
}

const ratesEditorSteps = [
  { title: "Load inventory", note: "Flat list reshaped into a grid" },
  { title: "Edit cells", note: "One by one or with the bulk panel" },
  { title: "Compare", note: "Form against the loaded data" },
  { title: "Save changes only", note: "Rooms and rates as two requests" },
  { title: "Two messages", note: "Each save reports success or an error" },
];

export function RatesEditorDiagram() {
  return <Flow steps={ratesEditorSteps} caption="Edit, compare, save: only the cells a hotel changed are sent." />;
}

const campusLoadSteps = [
  { title: "First load", note: "Avatars, city and props, about 13.7 MB" },
  { title: "Build colliders", note: "Collision tree made in a web worker" },
  { title: "Walk the city", note: "Capsule pushed out of walls each frame" },
  { title: "Open a door", note: "Hold Space, click to enter" },
  { title: "Load the space", note: "Café, library or theatre on entry" },
];

export function CampusLoadDiagram() {
  return <Flow steps={campusLoadSteps} caption="Only the city loads up front. Every other space downloads when a student walks in." />;
}

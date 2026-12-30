import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard eyebrow={site.jobTitle} title="I build the frontend foundations that product teams ship on." />,
    size,
  );
}

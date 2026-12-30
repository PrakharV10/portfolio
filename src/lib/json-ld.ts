// Serialise JSON-LD safely for a <script> tag (escapes "<" as the Next.js guide recommends).
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

import { site } from "@/lib/site";

export function ContactLinks({ className = "" }: { className?: string }) {
  const links = [
    site.links.email ? { href: `mailto:${site.links.email}`, label: "Email" } : null,
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.github, label: "GitHub" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));
  return (
    <ul className={`flex flex-wrap gap-6 text-base font-semibold ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} rel="me noopener" target={l.href.startsWith("http") ? "_blank" : undefined} className="text-accent underline-offset-4 hover:text-accent-dark hover:underline">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

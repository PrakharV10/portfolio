import Link from "next/link";
import { site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:h-20 sm:px-8">
      <Link href="/" className="font-display text-[17px] font-bold text-ink sm:text-lg">
        {site.name}
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] md:flex">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="text-body hover:text-ink">
            {item.label}
          </Link>
        ))}
        {site.resumeUrl ? (
          <a href={site.resumeUrl} className="font-semibold text-accent hover:text-accent-dark">
            Resume
          </a>
        ) : null}
      </nav>
      <MobileMenu items={navItems} resumeUrl={site.resumeUrl} />
    </header>
  );
}

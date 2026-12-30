import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-24 sm:px-8">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="text-body">That page doesn&apos;t exist. The case studies are on the home page.</p>
      <Link href="/#work" className="font-semibold text-accent">
        Go to selected work
      </Link>
    </div>
  );
}

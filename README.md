# prakharvarshney.tech

Personal portfolio of Prakhar Varshney, senior frontend engineer. Built with Next.js (App Router), TypeScript, Tailwind CSS and MDX. Every page is prerendered at build time.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; all routes are static
```

## Where things live

| What | Where |
| --- | --- |
| Name, domain, links, resume path | `src/lib/site.ts` |
| Case study list (titles, summaries, tags, dates) | `src/lib/work.ts` |
| Case study text | `src/content/work/<slug>.mdx` |
| Home page | `src/app/page.tsx` |
| Case study page template | `src/app/work/[slug]/page.tsx` |
| Link-preview images | `src/app/opengraph-image.tsx`, `src/app/work/[slug]/opengraph-image.tsx` |
| Sitemap and robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

To add a case study, add an entry to `src/lib/work.ts` and a matching `.mdx` file. The page, sitemap entry, metadata and preview image are generated from it.

## SEO included

- Per-page title, description and canonical URL (Metadata API), with `metadataBase` set to the domain.
- Open Graph and Twitter cards with generated 1200×630 images.
- JSON-LD: `Person` on every page; `Article` and `BreadcrumbList` on case studies.
- `sitemap.xml` and `robots.txt`.
- Self-hosted fonts via `next/font`, almost no client JavaScript (only the phone menu), semantic HTML, skip link and visible focus styles.

## Still to do

- Set `links.email` and `resumeUrl` in `src/lib/site.ts` (both are hidden while empty). For the resume, add the PDF to `public/`.
- Replace the grey placeholders on the home page with screenshots (use `next/image` with fixed sizes).
- Expand the case study drafts in `src/content/work/`.

## Deploy on Vercel

1. Import this repo at vercel.com/new (framework is detected as Next.js; no settings needed).
2. In the project's Domains settings, add `prakharvarshney.tech` and `www.prakharvarshney.tech`, and set the DNS records Vercel shows at your domain registrar.
3. After the first deploy, add the site in Google Search Console and submit `https://prakharvarshney.tech/sitemap.xml`.

# Nnyocha website

Marketing site for [Nnyocha](https://www.nnyocha.com), built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages prerendered)
```

## Structure

- `src/app/` pages: `/`, `/about`, `/funders`, `/researchers`, `/mentors`, `/blog`, `/privacy-policy`, `/terms-and-conditions`, plus `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `not-found.tsx`
- `src/components/` shared UI (navbar, footer, FAQ, CTA banner, page hero, motion primitives)
- `src/lib/site.ts` contact details, links, FAQs and copy shared across pages
- `src/lib/seo.ts` per-page metadata helper (canonical, Open Graph, Twitter)
- `public/images/` logos, hero collages and microscope image
- `_design/` original design exports

## Notes

- Waitlist forms open the visitor's email app addressed to hello@nnyocha.com. Swap in a form backend when one exists.
- The Blog page links to Nnyocha's Substack.
- Privacy Policy and Terms are a solid starting draft; have them reviewed by a lawyer before launch.

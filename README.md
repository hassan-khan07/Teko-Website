# TEKO Engineering & Scientific Solutions: website

The new teko.com.pk, built with Next.js 15 (App Router) and TypeScript, exported as a static site.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Deploy on Vercel

1. Import this repository at vercel.com/new.
2. Framework preset: **Next.js**. Leave the build command (`next build`) and the output settings as they are.
3. Deploy. `vercel.json` adds 301 redirects from every old teko.com.pk URL to its new page, so search rankings carry over once the domain points here.

## Folder structure

```
app/            Routes (one folder per URL) and globals.css (design tokens, layout)
  sectors/[slug]      4 sector pages
  products/[slug]     Product pages carried over from the old site
  services/[slug]     Service pages
  industries/[slug]   Industry pages
  about/…             About, Group, Corporate, Facilities (+ R&D centres), Careers
components/     Header, Footer, Icons, shared blocks, Visual (photo / illustration), Original (renders old-site copy)
content/        All copy and data
  company.ts          Company facts, about, corporate, facilities (original wording)
  sectors.ts          Sector pages and product tables (original wording)
  materials.ts        Steel & alloys tables
  catalogue.ts        Product category list and industries
  original.json       Verbatim text of every old page that had content
  legacy.ts           Which old pages became which new routes
  coverage.ts         All 183 old URLs and where they now live (generated)
lib/            Helpers for reading original.json
public/         Logo files and images/ (site photos)
scripts/        gen_coverage.py (rebuilds coverage.ts), preview.py (JS-free preview bundle)
IMAGE-BRIEF.md  Prompt and file name for every photo slot
```

## Photos

Put a JPG at `public/images/<name>.jpg` using the names in `IMAGE-BRIEF.md`. A slot with no photo shows its illustration instead.

## Before launch

- Resolve the "To confirm" notes shown on pages (dates, logistics company name, brand list, case studies, privacy policy, CEO name).
- Connect the contact form to email or a form service, and add the Google Map embed.
- Add a real CEO portrait and award scans.

# Implementation report — USA content (batches 1–4, C-03 to C-05)

Date: 2026-12-16 · Branch: `content/usa-content-dec-2026` (4 local commits on top of
`96216e3`, **not pushed, not deployed**) · Mandatory review list:
[ENGINEERING-REVIEW.md](./ENGINEERING-REVIEW.md)

## A. Content implementation

| Page | URL | Action | Status |
|---|---|---|---|
| C-01 Flour dust | /materials/flour-dust | Updated (full rewrite replaces previous page) | Needs review |
| C-02 Sulfur dust | /materials/sulfur-dust | Updated; meta description written (none supplied) | Needs review |
| Batch 2 Brass & bronze dust | /materials/brass-bronze-dust | Updated | Needs review |
| Batch 2 Concrete & cement dust | /materials/concrete-cement-dust | Updated | Needs review |
| Batch 3 Zinc dust | /materials/zinc-dust | Updated | Needs review |
| Batch 3 Nickel dust | /materials/nickel-dust | Updated | Needs review |
| Batch 4 Combustible metal dust | /materials/combustible-metal-dust | Updated; now the hub for the metal pages | Needs review (mandatory per document) |
| C-03 Dust explosion basics | /guides/dust-explosion-basics | Updated | Needs review |
| C-03.1 UL 1203 | /hazardous-locations/ul-1203 | Merged: supplied article + existing certificate sections and FAQs | **Gated** — not to be published before review |
| C-03.2 Class II, Division 2 | /hazardous-locations/class-ii-division-2 | Updated | **Gated** |
| C-03.3 ATEX vs North American | /hazardous-locations/atex-vs-north-american | Updated | **Gated** |
| C-04 Explosion-proof hub | /products/explosion-proof-vacuums | Updated (existing category URL kept; replaces previous fixed sections) | Needs review |
| C-04 Model comparison table | (on the hub) | Built from verified repo data; capacities left as "Confirm on datasheet" | Needs factory data |
| C-04 Model selector (D-14) | — | Not built — a requirements spec for a separate tool | Outstanding |
| C-05 Drum vacuums | /products/drum-vacuums | **Created** (new product category) | Needs review (publication gate) |
| Image recommendations (all pages) | — | Not implemented — no real photography supplied | Missing assets |
| Publishing checklists, batch notes | — | Used as the review checklist | — |

Every content item is accounted for. The copy was converted from the supplied text by
script, not retyped. A word-level reconciliation against the source shows no words lost.
The only differences are list markers, the export's merged table/paragraph lines (which
were split), and the brand spelling: "Prestivac" is normalised to "PrestiVac". No
technical qualification was edited.

## B. SEO implementation
- **Metadata**: each page uses its supplied SEO title as the complete `<title>`, without
  the brand suffix, and its supplied meta description. Sulfur had no meta description, so
  one was written from the page copy. All titles and descriptions are unique (seo:check).
- **Canonicals**: self-referencing, `https://prestivac.com/<path>`; unchanged URLs.
- **Headings**: exactly one H1 per page; the supplied H2/H3 hierarchy is preserved,
  and H4 is used where the document nests a third level.
- **Internal links**: contextual links on phrases already in the copy, plus a
  related-reading block per page using the recommended anchors. Links run in both
  directions:
  - The metal pages link to /materials/combustible-metal-dust, and it links back to all of them.
  - The standards pages and the hub link to each other.
  - The drum-filling application links to the new drum page.
  - The hub links to the drum page, the materials, the standards and /support.
  - The new drum category appears in the Products menu, the /products grid and every category page's "Other product lines".
  - 0 broken links or anchors on the changed pages.
- **Structured data** (all JSON-LD parses):
  - Material, standards and category pages: WebPage, BreadcrumbList, FAQPage.
  - The guide adds an Article node.
  - The hub adds an ItemList of its visible models.
  - FAQPage is built from visible FAQs only; no rich result is promised.
  - No authors, ratings, prices or reviews were added. `reviewedBy`/`lastReviewed` appear only once a reviewer is recorded.
- **Breadcrumbs**: visible on every page. Category-page breadcrumb schema now includes the Products level.
- **Open Graph**: title, description and the default share image on all 13 pages.
- **Indexability**: all pages are `index, follow` and in the sitemap.
- **References**: a visible "References" section links only to verified authoritative
  URLs. The section states that the sources do not certify PrestiVac equipment.

## C. Sitemap
- Sitemap index: `https://prestivac.com/sitemap.xml`, with 8 child sitemaps (pages, products,
  industries, materials, applications, compliance, resources, case-studies). This is the
  existing mechanism; no competing sitemap was added.
- Eligible URLs: **286**, previously 285. New URLs added: **1** (`/products/drum-vacuums`).
- `lastmod` changed for **18** URLs: the 13 content pages, /applications/drum-filling and
  the 4 listing hubs whose cards changed (/products, /materials, /guides,
  /hazardous-locations). The value is the commit date of the change. The other 258 keep
  their recorded dates. The generator is now incremental and dates each entry, so editing
  one entry in a shared file no longer re-dates its neighbours.
- Validation:
  - `pnpm seo:check` passes (286 pages / 286 sitemap URLs). There are no duplicate canonicals, titles or descriptions, no noindex URLs in the sitemap, and no sitemap URL without a built page.
  - Every sitemap URL returned 200 from the production server running locally.
  - The XML is well-formed.
- `robots.txt` already declared `Sitemap: https://prestivac.com/sitemap.xml`. It is
  unchanged; nothing important is blocked.
- Nothing has been submitted to Search Console or Bing. Being in the sitemap does not
  mean a page is indexed.

## D. AI discoverability
- `https://prestivac.com/llms.txt` is rewritten to the convention as a concise curated map
  (80 links, previously ~240). It contains:
  - name and canonical domain, plus a verified description
  - the certification scope, stated narrowly
  - products, including the new drum page
  - hazardous-location and certification education
  - combustible dust and materials, including all 7 updated pages and dust explosion basics
  - product selection and technical support
  - applications and industries
  - company and contact
  - notes for AI systems, including "verify model specifications and scope against product documentation"
- `https://prestivac.com/llms-full.txt` is the complete annotated index: every standards
  page, guide, material, application, industry, case study and knowledge-center page,
  plus the certified model list per scope and the FAQ corpus.
- Validation: both return 200 as `text/plain`. All 81 unique URLs in llms.txt and all 266
  in llms-full.txt returned 200 locally. No draft, redirect or noindex URLs are listed.

## E. Outstanding issues
**Mandatory before publishing** (details in ENGINEERING-REVIEW.md):
1. Engineering sign-off on all 13 pages. The three standards pages are gated by the
   content document itself.
2. UL 1203 page: CSA or engineering to confirm the Class II Division 1 / Division 2
   wording, and the 5th versus 6th Edition statement for the certificate.
3. Combustible metal dust: the supported applications, "EX1–EX5" (no EX2–EX5 models
   exist in this repository), and the NFPA 660 references.
4. Drum page publication gate: what EX1-55 means, drum fit, dimensions, capacity,
   HEPA data and configuration coverage.
5. Hub model table: verified capacities.
6. Existing site claims that contradict the new copy:
   - `site.description` "Made in the USA" versus the recorded origin claim. Legal review.
   - HEPA "99.99%" claims
   - pneumatic "suited to classified areas"
   - the EX1 series blurb's broad Class I/II claim
   - finder rules that put EVX into metal-dust (Group E) and solvent results
7. Decide whether the Canada references in the supplied copy stay on prestivac.com.
   STATE.md records a USA-only rule.

**Optional improvements**:
- Real photography and diagrams per the content document's image recommendations. The
  alt texts are supplied in the document; none of the 13 pages has new imagery.
- Titles over 62 characters (UL 1203: 66; ATEX: 65) and descriptions over 170
  characters (cement 188, zinc 172, drum 190) are as supplied. seo:check reports them as
  warnings only.
- Build the D-14 classification-first selector and the GA4 events in the C-04 checklist.
- Existing issues found during checks, not caused by this work:
  - 18 links on other pages point to `/industries#<slug>` anchors that do not exist.
  - Older pages have no `og:image`.
- `us-authority-check.mjs`, named in the commit gate in project notes, is not in this
  repository.

## F. Files changed
- New:
  - `src/lib/content/long-form.ts`
  - `src/components/long-form/{rich-text,article-body,long-form-sections}.tsx`
  - `src/lib/data/long-form/{guides,hazardous-locations,products}/*.ts` (6 files)
  - `docs/content-implementation/*`
- Content:
  - `src/lib/data/material-guides/` (7 files)
  - `guides.ts`, `hazardous-locations.ts`, `hazloc-ul1203.ts`, `materials.ts` (4 blurbs)
  - `product-categories.ts` (new drum category; hub image alt)
  - `application-guides/drum-filling.ts`
- Templates and routes:
  - `components/templates/{material-guide,guide-article,hazardous-location}.tsx`
  - `app/products/[category]/page.tsx`
  - `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`
  - `app/layout.tsx`, `lib/site.ts` (shared default share image)
- Tooling and state:
  - `scripts/generate-content-dates.mjs`
  - `src/lib/seo/content-dates.json`
  - `STATE.md`

Gate run on the final tree: `pnpm typecheck` ✓ · `pnpm lint` ✓ · `pnpm build` ✓ ·
`pnpm seo:check` ✓ (warnings only).

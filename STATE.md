# PROJECT STATE — read this first

Single source of truth for what is done. Updated every increment.
If you are an assistant picking this up after a container reset: run
`bash bin/recover.sh`, then read this file, then `git log --oneline`.

## Last verified
- **2026-12-16:** 286 indexable pages, 286 sitemap URLs; typecheck, lint, build and
  `pnpm seo:check` clean (warnings only); all sitemap and llms URLs return 200 locally.
- **Build / lint / typecheck:** clean
- **Container resets survived:** history is now preserved in the zip (see Recovery)

## December 2026 — USA content (batches 1–4, C-03 to C-05)
Branch `content/usa-content-dec-2026`, local commits, NOT pushed (pushing main deploys).
Every page in this set is pending engineering review; the three standards pages are
gated by the content document itself. Review list:
`docs/content-implementation/ENGINEERING-REVIEW.md`. Report:
`docs/content-implementation/IMPLEMENTATION-REPORT.md`.

- **Long-form content system**: `src/lib/content/long-form.ts` (types) +
  `src/components/long-form/*` (renderer). The material, guide, hazardous-location and
  product-category templates render it when present. Legacy pages are untouched.
- **Updated**: 7 material pages, `/guides/dust-explosion-basics`,
  `/hazardous-locations/{ul-1203, class-ii-division-2, atex-vs-north-american}`,
  `/products/explosion-proof-vacuums`. **New**: `/products/drum-vacuums` (category entry
  plus long-form copy). Copy was converted from the supplied text by script, not retyped.
- **UL 1203 page** = supplied general article + the existing certificate sections and
  PrestiVac FAQs (kept verbatim in `hazloc-ul1203.ts`).
- **Review record**: add `review: { reviewer, role, reviewedOn }` to a page's content once
  approved. It renders a visible line and `WebPage.reviewedBy`. Never add it before then.
- **Titles**: long-form pages use the supplied SEO title as the complete `<title>`
  (`title.absolute`), so the layout suffix is not appended.
- **lastmod**: `pnpm seo:dates` is now incremental and per-entry. Run it AFTER committing
  content; commit the JSON separately. `--full` recomputes everything from git, which
  would replace the recorded fine-grained dates with squash-commit dates. Avoid it.
- **llms.txt** is now concise (curated hubs + key pages); **llms-full.txt** is the
  complete index. llms.txt no longer uses `site.description` (unverified origin claim).

## English site — COMPLETE
47 material guides · 4 application guides (mixing-blending, tank-cleaning, thermal-spray,
warehouse-housekeeping) · 7 industry guides (ammunition, coal, education, marine, rail,
vacuum-furnace, paints-coatings) · 16 case studies
· 11 compliance pages · 8 guide articles · 6 resource guides · 12 product
categories · 44 model pages · 112 pages with FAQPage schema.

Certification: the ONLY source of truth is `src/lib/data/certification.ts` (CSA
Certificate 70122393, UL 1203 5th Ed.). Two scopes: EX1 HEPA = Class I Group D; Class II
Groups E, F, G; T3C. EV EX HEPA = Class II Div 2, Groups F and G only. AVX = no listing.
(An earlier line here claimed Class I Groups A–D sitewide; that was wrong and is retired.)

## French (fr-CA, Québec) — TRANSLATION COMPLETE
Live: home, aspirateurs-antideflagrants, demande-de-soumission, merci, a-propos,
poussieres-et-matieres hub, applications hub, industries hub, guides hub, etudes-de-cas hub, plus **all 47 material guides** and
**all 19 application guides** and **all 38 industry guides** and **all 8 guide articles** and **all 16 case studies**.

Conversion path is complete in French: French form (19/19 fields), French
confirmation page with reference number, locale-aware navbar, language switcher
resolving page counterparts, reciprocal hreflang via `LOCALE_PAIRS`.

### Material guides — COMPLETE
All 47 English material guides have a French counterpart, verified 47/47 for
reciprocal hreflang and FAQPage schema, with zero unpaired English guides.

### Application guides — COMPLETE
All 19 English application guides have a French counterpart, verified 19/19 for
reciprocal hreflang and FAQPage schema, zero unpaired.

### Remaining to translate
7 industry guides (ammunition, coal, education, marine, rail,
vacuum-furnace, paints-coatings) ·
16 case studies · 4 articles (black dust, recovered dust, toxic liquids, ESD).

**11 compliance pages: TRANSLATED, GATED PENDING REVIEW.**
They exist at /fr/conformite/* and are fully written, but while
REVIEW_PENDING = true in src/lib/data/fr-compliance.ts they are:
  - noindex / nofollow
  - excluded from the sitemap
  - absent from LOCALE_PAIRS, so never advertised as a French counterpart
  - rendered with a visible notice naming the English as authoritative

To publish after a French-speaking safety reviewer signs off: set REVIEW_PENDING to
false, add the 11 pairs to LOCALE_PAIRS, add the sitemap entries. Nothing else.

## How to add a French guide (the whole procedure)
**Material:** append to `src/lib/data/fr-materials.ts`
**Application:** append to `src/lib/data/fr-applications.ts` (same shape, reused type)
**Industry:** append to `src/lib/data/fr-industries.ts` — and use the optional
`related` field to ROUTE INTO the translated material and application guides
rather than restating their content. Sector pages describe the sector; they do not
re-explain silica. This keeps 38 sector pages from competing with the 66 guides
they draw on.

Then in both cases: add one line to `LOCALE_PAIRS` in `src/lib/i18n.ts`. Routes,
sitemap, hreflang, breadcrumb and FAQPage schema follow automatically.

Both sections render through ONE shared template,
`src/components/templates/fr-guide.tsx`. Change it once and both sections change —
which is the point. Do not fork it.

Preserve the safety nuance from the English guide verbatim — do not paraphrase.
Non-negotiable examples now translated: amiante (licensed abatement, HEPA is
equipment WITHIN that framework and never a substitute, friability is the hinge,
presume asbestos until tested), vermiculite (do NOT disturb, test first, DIY
removal explicitly refused). Never soften either of these.

Application guides carry HONEST LIMITS that must not be oversold: silo cleaning
makes confined-space permits RARE, not unnecessary, and bulk bridging is a
mechanical dislodging job that vacuum recovery does not replace. Powder coating
reuse is conditional on a clean stream. Abrasive blasting waste inherits the
regulatory status of whatever was stripped.

Other worked examples: zirconium (wet handling is prevention, NOT extinction — a
burning fire is still Class D), lithium (reacts with air moisture, so the
zirconium wet method is wrong), liège (suberosis comes from MOULDY cork, not
cork), béton (states plainly it does NOT burn), cadmium and plomb (toxicity
leads, not fire).

## Blocked on the client
1. **QUOTE_WEBHOOK_URL unset** — tracking is built and waiting. `generate_lead`
   fires on both delivery paths with a `delivery` field showing whether the
   webhook or the mail fallback was used. Nothing is measurable until it is set.
2. **CDV (Continuous Duty Vacuum) models** — solution finder step 5 routes to
   this series; it does not exist in `product-models.ts` yet.
3. **French safety review** — gates the 11 compliance pages.
4. **Footer stays English on /fr** — needs a client component or per-locale
   layout. Known, documented, not bodged.

## Language switcher — settled
ONE switcher only, in the navbar. It resolves to the counterpart page via
LOCALE_PAIRS and falls back to the locale home for untranslated pages. The locale
banner that used to sit in src/app/fr/layout.tsx was REMOVED — it duplicated the
navbar switcher and only linked to the English home. Do not reintroduce it.

## Recovery after a container reset
`bash bin/recover.sh` — unzips, installs pnpm at the pinned 10.15.1, installs
deps, and reports git history plus guide count.

The zip now INCLUDES `.git`. It previously did not, which meant every reset
destroyed the commit history and left no record of what was done — the direct
cause of repeated work. Do not add `.git` back to the zip exclusions.


## SEO / GEO — audited and clean (French)
137 routes. 137/137 unique titles, none over 62 visible characters. 137/137
self-referencing canonicals. 137/137 reciprocal hreflang in BOTH directions.
137/137 meta descriptions at 70+ characters. 128/137 FAQPage schema (the 9 without
are hubs, which is correct). Zero orphans, mean 32 inbound French links per page.
inLanguage fr-CA on every content page. One language switcher, resolving to page
counterparts.

TITLE BUDGET: keep metaTitle at or under 50 characters. The root layout appends the
brand suffix, so anything longer gets truncated by Google. If you add French pages,
stay inside that budget.

## Footer and language switcher — settled
The footer is a CLIENT component (src/components/layout/footer.tsx) reading
usePathname, with French link sets, headings, aria-labels and contact copy. French
footer links point only at routes that exist in French. Do not revert it to a
server component without replacing the locale detection.

ONE language switcher, in the navbar, resolving to the page counterpart. A
decorative non-functional 'EN' selector left over from the original design used to
sit beside it and read as a second switcher — it has been removed. Do not
reintroduce it.

The header CTA and the footer CTA both point at /fr/demande-de-soumission on French
routes.

## French REMOVED from this site (preserved for a separate domain)
This site is now English-only, USA-positioned. The French translation was NOT
deleted — it is intact and restorable:

  preserved/app-fr/          all 18 French route files, moved out of src/app so
                             Next.js does not route them
  src/lib/data/fr*.ts        all 7 French data files, untouched
                             (137 pages of content: 47 materials, 19 applications,
                             38 industries, 8 articles, 16 case studies,
                             11 compliance, conversion path)
  LOCALE_PAIRS in i18n.ts    all 137 EN/FR mappings retained

TO RESTORE ON THE NEW DOMAIN:
  1. git mv preserved/app-fr src/app/fr
  2. set fr-CA enabled: true in src/lib/i18n.ts
  3. re-add the French sitemap entries (see git history for commit 4c8695e)
  4. re-add the navbar switcher and French nav (same commit)
  5. re-add the footer French link sets (same commit)
Everything needed is in git history at or before 4c8695e.

WHY pairedAlternates is gated: with only one locale enabled it returns undefined,
so English pages emit NO hreflang. Pointing at a French counterpart that does not
exist on this domain would be worse than saying nothing.

USA-ONLY: zero Canada references remain. The Royal Canadian Mint entry was removed
from the client wall per instruction — the logo file is still at
public/images/clients/client-36.png, so restoring it is one line in clients.ts if
that was meant as positioning language only rather than the client list.

## SEO / GEO — English site audited clean (post-French-removal)
214 routes. 214/214 unique titles, all <= 62 visible characters, none truncated
mid-phrase. 214/214 canonicals, 214/214 meta descriptions at 70+ characters,
214/214 Open Graph titles, 214/214 exactly one h1. 115/214 FAQPage schema (hubs and
listing pages correctly excluded). Zero orphans, mean 33 inbound links per page.
robots.txt cites the sitemap. Zero French links, zero Canada references.

TITLE BUDGET: metaTitle at or under 50 characters. The layout appends the brand
suffix. 121 English titles were over budget and have been shortened by dropping
trailing qualifier segments; seven that had been cut mid-phrase were rewritten as
complete phrases.

Dead code: nothing in the live app imports the preserved French data. Verified no
French strings reach the client bundle. preserved/ is excluded from tsconfig, so it
is neither type-checked nor built.

## Solution finder — verified exhaustively
294 distinct reachable answer paths were enumerated and run through recommend():

  paths returning zero models ..... 0   (no dead ends)
  paths offering the CDV note ..... 105
  CDV note on a wrong branch ...... 0   (only long-duty non-metal, as designed)
  long-duty non-metal missing it .. 0
  families ever recommended ....... EX1, AVX, EVX

The CDV branch degrades gracefully: it returns 5 real models AND the note, so a
visitor on that path gets a usable answer today rather than an empty result. Adding
the CDV models will improve the answer, not unblock it.

OPEN QUESTION FOR THE CLIENT: the finder never recommends the AV or EV families —
every path lands on the explosion-proof family (EX1, AVX, EVX). If a customer has a
non-combustible material, modest capacity and short duty, an AV or EV unit may be
the honest and cheaper recommendation. Worth deciding whether always-explosion-proof
is intentional, because over-specifying costs the customer money and may lose a sale
to a competitor who asks the better question.

## Forms — both wired, both reference-numbered
Two forms, identical delivery model:

  /get-a-quote   19 fields   QUOTE_WEBHOOK_URL     ref PV-Q-YYYYMMDD-XXXX
  /contact        6 fields   CONTACT_WEBHOOK_URL   ref PV-C-YYYYMMDD-XXXX

CONTACT_WEBHOOK_URL falls back to QUOTE_WEBHOOK_URL, so configuring ONE endpoint
makes both forms deliver. Payloads carry form: "quote" | "contact" for routing.

Both confirmation pages display the reference and are noindex:
  /thank-you/quote?ref=...     /thank-you/contact?ref=...

References are generated CLIENT-side (src/lib/reference.ts) so the same reference
reaches PrestiVac and the customer on both delivery paths. Server-side generation
would leave mail-fallback submissions with no reference to quote.

Both forms fire generate_lead on webhook AND mail_fallback paths, with a `delivery`
field so you can see which path is actually being used.

Setup instructions: docs/WEBHOOKS.md

## Email delivery — Resend is the primary path
Delivery precedence in both API routes:
  1. Resend        RESEND_API_KEY set              -> real email, both directions
  2. Webhook       QUOTE_/CONTACT_WEBHOOK_URL set  -> POST the payload
  3. Mail fallback nothing set                     -> pre-filled draft, 503

RESEND_API_KEY alone is a complete setup. RESEND_FROM defaults to
noreply@<site.domain>, RESEND_TO defaults to site.email.

Resend sends TWO emails per submission: a notification to PrestiVac with every field
and reply_to set to the customer, and an acknowledgement to the customer carrying
their reference in writing. The acknowledgement is best-effort — it cannot fail the
submission, because the enquiry has already been delivered.

VERIFIED BEHAVIOUR (all three paths tested):
  nothing set        -> 503 configured:false, form falls back to mail draft
  invalid Resend key -> 502 configured:true "Resend returned 403." (surfaced, not
                        swallowed — a form reporting success on a bounced email is
                        the failure mode this avoids)
  webhook only       -> uses the webhook; contact falls back to QUOTE_WEBHOOK_URL

Setup guides: docs/RESEND.md (recommended), docs/WEBHOOKS.md (alternative)

TESTING NOTE for future sessions: `(VAR=x nohup pnpm start &)` does NOT pass the
variable through the subshell. Export inside a script instead, or you will conclude
the env vars are broken when they are not. I made exactly that mistake here.

## Google Tag Manager — GTM-KGJFZGS
In src/app/layout.tsx, so it lands on all 215 routes:
  loader   next/script strategy="beforeInteractive" inside <head>
  noscript raw <noscript><iframe> as the first element in <body>

strategy MATTERS. "afterInteractive" (the usual Next.js recommendation) injects only
after hydration, so the loader is ABSENT from the server HTML and never runs for a
visitor who does not hydrate. "beforeInteractive" renders it into the server head,
which is what Google asks for. Do not change it back.

Container id is NEXT_PUBLIC_GTM_ID, defaulting to GTM-KGJFZGS. Set a different value
for the cloned domain; set it empty locally to keep dev traffic out of analytics.

Verified 215/215: loader in head, exactly one loader, exactly one noscript iframe,
iframe 73 chars after the opening body tag, all routes 200, titles unique.

GTM receives TWO custom events, not one:
  quote     from /get-a-quote
  contact   from /contact
Both fire on both delivery paths, carrying form, reference, source and delivery.
In GA4 create custom events named `quote` and `contact` and mark EACH a conversion,
then import both into Google Ads. Two events rather than one generate_lead so the
two lead types can be valued and bid on separately — a quote request is not worth
the same as a general enquiry.

## Verification gotchas — four times my harness was wrong, not the code
Recorded so a future session does not repeat them:
1. hreflang "broken" — React renders hrefLang with a capital L; my regex matched
   lowercase. Also the dev server had been killed between calls.
2. Solution finder "105 problems" — I invented option values (">4", "1-15") instead
   of reading them from FINDER_STEPS ("over4", "5"/"10"/"15").
3. Env vars "not reaching the routes" — `(VAR=x nohup pnpm start &)` does not pass
   the variable through the subshell. Export inside a script instead.
4. GTM "double-firing on every page" — Next.js serialises the React tree into a
   self.__next_f hydration payload, so markup legitimately appears twice in raw HTML.
   Strip `<script>self.__next_f.push(...)</script>` before counting DOM nodes.

The common thread: I wrote assertions against what I expected the output to look
like rather than what the framework actually emits. Check the artifact, and when a
check fires, confirm the harness before believing the finding.

ALSO: the local server dies between chained bash calls fairly often. Run
start-and-verify inside a single script (see the pattern in git history) rather than
across separate calls, or you will read an empty result as a failure.

## Two email addresses, deliberately separate
  site.email      info@prestivac.com    PUBLIC — footer, contact page, schema,
                                        acknowledgement signature, reply_to
  site.formsEmail prestivac@gmail.com   DELIVERY — where submissions actually land

Form delivery uses formsEmail: the Resend recipient default and the mailto fallback
in both forms. Everything a visitor SEES still shows info@prestivac.com, and the
gmail inbox is never exposed in the rendered HTML (verified).

Override the delivery address at runtime with RESEND_TO. Changing site.email would
change what the site displays everywhere, which is a different decision — do not
conflate them.

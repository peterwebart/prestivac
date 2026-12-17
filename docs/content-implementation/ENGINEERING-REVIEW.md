# Engineering and compliance review — USA content, December 2026

Branch: `content/usa-content-dec-2026` (local commits only; nothing pushed or deployed).

The supplied content document marks every page "ready for technical review", and
says the three standards pages (C-03.1, C-03.2, C-03.3) **must not be published
until the required technical review is completed**. Pushing this branch to `main`
deploys it, so the items under "Mandatory before publishing" must be closed first.

When a page is approved, add its reviewer to the content object. This renders a visible
"Technical review" line and adds `WebPage.reviewedBy` / `lastReviewed` to the
structured data:

```ts
review: { reviewer: "Full Name", role: "Title", reviewedOn: "2027-01-15" },
```

Material pages: `src/lib/data/material-guides/<slug>.ts` → `content.review`.
Other pages: `src/lib/data/long-form/<section>/<slug>.ts`.

---

## 1. Mandatory before publishing

### Applies to all 13 pages
- [ ] A named, qualified technical reviewer approves each page. The copy is implemented exactly as supplied: only the brand spelling was normalised to "PrestiVac", and links were added on phrases already in the text.
- [ ] Confirm the reference links (section 3) are acceptable as visible citations.

### Standards pages — publication gate (content document, C-03 status)
**/hazardous-locations/ul-1203 (C-03.1, merged)**
- [ ] The page now has two parts. The supplied general explanation of the standard comes first. The previously published PrestiVac certificate sections follow, unchanged: listing scope, conditions of the certified configuration, and what the listing does not assert. Five PrestiVac-specific FAQs were also kept. Confirm this merge.
- [ ] **Scope wording.** The supplied copy says that "UL 1203's published scope specifically identifies dust-ignition-proof equipment for Class II, Division 1, Groups E, F and G". Its FAQ adds: "Do not assume that a UL 1203 reference establishes suitability for Class II Division 2." The certificate section on the same page states that the EV EX HEPA scope, assessed against UL 1203, is **Class II, Division 2, Groups F and G**. Engineering or CSA should confirm that the two statements are consistent, and that readers will not take them as contradicting each other.
- [ ] **Edition.** The supplied copy names the Sixth Edition (published July 10, 2023, with revisions through May 30, 2024) as the current edition. The ANSI Webstore listing "UL 1203 Ed. 6-2023" and Intertek's notice "UL 1203:2023 Ed.6+R:30May2024" are consistent with that. The certificate on this page states the **Fifth Edition**. Confirm with CSA whether the certificate has been re-evaluated. Do not change the certificate wording until it has.
- [ ] The content document's checklist item "Confirm whether Prestivac has any products certified to UL 1203" is answered by CSA Certificate 70122393 (`src/lib/data/certification.ts`). Confirm that the certificate data is still current.

**/hazardous-locations/class-ii-division-2 (C-03.2)**
- [ ] Verify all Class II Division 2 statements against the current code and OSHA 29 CFR 1910.307 / 1910.399. That includes the 1910.307(e) statement on Division 1 equipment in Division 2.
- [ ] Confirm the dust group descriptions in the Group E/F/G table and their examples.
- [ ] The PrestiVac scope box on the page ("What this means when you specify recovery equipment") was kept from the previous version and repeats the CSA scope summary. Confirm it may stay.

**/hazardous-locations/atex-vs-north-american (C-03.3)**
- [ ] Confirm the EU directive references and the latest consolidated texts (2014/34/EU, 1999/92/EC).
- [ ] Confirm the ATEX category and Zone selection table (1D/2D/3D).
- [ ] Confirm the North American comparison against US code, and Canadian code if that row stays (see section 2, "Canada references").
- [ ] Confirm the page never presents Zone 22 and Division 2 as identical. The copy says "broadly comparable" throughout.

### Combustible metal dust (Batch 4: "Engineering review — mandatory before publication")
- [ ] Confirm which combustible metal applications PrestiVac actually supports.
- [ ] The content document asks to verify "EX1–EX5 model capabilities". This repository contains EX1 models only; there are no EX2–EX5 models in `product-models.ts`. Clarify what EX2–EX5 refers to.
- [ ] The page must not imply that one vacuum suits aluminum, magnesium, titanium, zinc and nickel collectively. The supplied copy does not, and no model is named on the page.
- [ ] Confirm whether any wet or dry collection configuration is approved for specific metals. The page makes no such claim.
- [ ] Review the fire-response wording ("Never assume that water or an ordinary fire extinguisher is appropriate…") and the cleaning-method wording. No specific extinguisher or method is instructed.
- [ ] Verify the NFPA 660 (2025) consolidation and NFPA 484 status statements. Public sources agree that NFPA 660 (effective December 6, 2024) consolidated NFPA 61, 484, 652, 654, 655 and 664.
- [ ] Verify the metal list attributed to OSHA (aluminum, chromium, iron, magnesium, zinc; plus nickel, niobium, tantalum, titanium and zirconium from the Technical Manual).

### Explosion-proof hub — /products/explosion-proof-vacuums (C-04)
- [ ] The certification scope statements match `certification.ts`:
  - EX1 HEPA: Class I, Group D; Class II, Groups E, F and G; T3C.
  - EVX EX HEPA: Class II, Division 2, Groups F and G.
  - AVX: not within the UL 1203 listing.
- [ ] Confirm "stainless steel construction" and "HEPA configurations on selected models" for each line. Both are listed in the copy as "potential selection considerations".
- [ ] Confirm the meaning of the MR and IS designations. The copy deliberately says "confirm the model datasheet" for MR, and "do not assume it means intrinsically safe certification" for IS.
- [ ] **Model comparison table.** It uses the four example models from the content document. Capacity shows "Confirm on datasheet", because the document says to populate model values only after matching factory data. Supply verified capacities before replacing that text.
- [ ] The supplied hub copy has no FAQ block, so the page keeps the existing category FAQs (explosion safety and standards themes). Confirm that those answers make no line-wide certification claim.
- [ ] The hub's "Explore AVX Models" button links to /products/pneumatic-vacuums. That page's existing copy says air-operated units are "the straightforward answer for classified areas" and "suited to classified areas". This conflicts with the hub and material copy ("the absence of electrical components does not automatically establish suitability"). See section 2-C.

### Drum vacuums — /products/drum-vacuums (C-05, new page; "Publication gate")
- [ ] Whether EX1-55 means a 55-gallon collection capacity.
- [ ] Whether any model mounts directly onto a standard customer-supplied drum.
- [ ] Exact tank dimensions, capacity, material compatibility and emptying procedure.
- [ ] Exact HEPA test results and filtration specifications for each model.
- [ ] Whether the certificate covers the exact model, hose, tools, filters and electrical configuration offered.
- [ ] Whether any pneumatic model is available in a drum-top configuration.

The supplied copy already avoids each of these as a firm claim. For example, the FAQ "Does PrestiVac offer a 55-gallon drum vacuum?" says the designation does not confirm drum compatibility. The page has no "55-gallon compatible" or "explosion-proof" badge.

### Material pages (Batches 1–3)
- [ ] **Flour**: the previous page's unverified claims are no longer published:
  - "tested 99.99% at 0.3 µm"
  - "Explosion-proof HEPA recovery"
  - the "Engineered to NFPA 61 / 660 practice" badge

  If any should return, supply the filter model and test method, or the applicable models and certification scope.
- [ ] **Sulfur**: the previous claims are removed, as the content document instructs:
  - "lowest ignition energy of any common industrial dust" (also removed from the /materials directory blurb)
  - "air-operated units are categorically safe"
  - "ground strap is the safety system"
  - the specific disposal instructions

  Verify the equipment recommendations.
- [ ] **Brass/bronze**: confirm the alloy-specific wording. No model is claimed as approved for brass dust.
- [ ] **Concrete/cement**: verify the filtration statements. The page makes no claim that any model is silica-compliant, OSHA-compliant or certified for concrete dust.
- [ ] **Zinc**: confirm the intended material, collection configuration, moisture restrictions and protection measures before any product recommendation is added.
- [ ] **Nickel**: confirm that metallic nickel and nickel compounds are kept distinct (the copy and the directory blurb both do this), and that the page addresses settled dust, not fume extraction.
- [ ] **Directory blurbs changed** in `src/lib/data/materials.ts`, to match the new copy: sulfur, zinc, nickel and combustible metal dust. The old blurbs repeated claims that the new copy rejects: "lowest ignition energy", "carcinogen" applied to all nickel dust, and "why water is wrong".

---

## 2. Found during implementation: existing site issues (not changed)

These are outside the supplied content, but they contradict it or the brief's safeguards.
Each one needs a decision.

**A. Origin and scope in the site-wide description. Legal review: mandatory.**
`src/lib/site.ts` → `site.description` reads:

> "Manufacturer of UL 1203 certified explosion-proof and dust-ignition-proof industrial vacuums for combustible dust and flammable liquids. Made in the USA."

The project record states the origin claim as "Made in Canada with imported parts", with counsel confirmation pending. "Made in the USA" is therefore unsupported. "For … flammable liquids" may also go beyond the listing's stated use, which is the recovery of combustible dust. The text is the default meta description and appears on the homepage. It is no longer used in /llms.txt: this work replaced that line with a verified description.

**B. HEPA category claims.** `product-categories.ts` → hepa-vacuums: "99.99% filtration…", "Tested HEPA filtration…", "HEPA filtration at 99.99%". This is the same claim the content document flagged on the flour page. Verify the filter model and test method, or remove.

**C. Pneumatic positioning.**
- pneumatic-vacuums category: "the straightforward answer for classified areas"; "Suited to classified areas".
- AVX series blurb (`product-models.ts`): "Air-operated explosion-proof vacuums".

Both conflict with the new copy, and AVX holds no NRTL certificate.

**D. EX1 series blurb overgeneralises the scope.** "UL 1203 Certified for Class I & Class II hazardous locations" should state the exact scope (Class I, Group D; Class II, Groups E, F and G; T3C).

**E. Solution finder versus the D-14 selector rules** (`src/lib/data/finder.ts`):
- Metals plus more than 4 h/day: the heavy-duty step sets the families to AVX, EVX and EX1. This puts EVX back into a metal-dust result, although EVX has no Group E scope and the finder's own text says so. Suggested fix: in the heavy-duty branch, use `metals ? ["AVX", "EX1"] : ["AVX", "EVX", "EX1"]`.
- "Liquids or solvents" includes EVX, which has no Class I scope. Ask whether the liquid is flammable before showing EVX.

**F. Tank sizes inferred from model names.** `model-specs.ts` → `tankSizeOf()` reads "EX1-55" as 55 US gallons and is used by the finder. C-05 requires engineering to confirm this ("not an assumed equivalence between a model number and container volume").

**G. Category certification box for uncertified lines** (`products/[category]/page.tsx`, legacy branch): "Units in this line are built on the same explosion-proof construction principles…". Confirm that this is true for each line where it shows.

**H. Zirconium page badge**: "Among the lowest ignition energy". This is a comparative claim of the same kind removed from sulfur.

---

## 3. References

Visible reference sections link only to sources whose URLs were verified:
- OSHA: combustible dust topic page, SHIB 07-31-2005, Fact Sheet 3878, OTM IV-6 directive, 29 CFR 1910.399 and 1910.307
- NIOSH Pocket Guide: Portland cement, copper, zinc oxide, nickel
- ILO/WHO ICSC 1166 and 1425 (IPCS INCHEM)
- NOAA CAMEO zinc dust
- National Cancer Institute (nickel)
- UK HSE (food industry dust explosions)
- NFPA 660
- ANSI Webstore (UL 1203 Ed. 6)
- EUR-Lex (2014/34/EU, 1999/92/EC)
- European Commission ATEX page

**Not linked:**
- Canadian sources: Government of Canada, CCOHS, Health Canada, WorkSafeBC, Transport Canada ERG, Fisher Scientific Canada SDS. Omitted because of the site's USA-only rule in STATE.md; the content document says references are to be linked "selectively".
- Supplier SDS documents (Mueller Brass, Schluter, DLA zinc, generic sulfur SDS). The document lists these "for editorial verification".
- OSHA concrete eTool and the NIOSH brass occupational disease guide: URLs not verified.

**Canada references in the supplied copy.** These are kept verbatim, because the brief treats the copy as the source of truth:
- combustible metal dust: "Canadian employers must also consider…"
- ATEX page: "Canadian installations must also be evaluated…", and the "Canada" row in the "Which standard should your facility follow?" table

STATE.md records a USA-only rule ("zero Canada references"). Decide whether these passages stay on prestivac.com.

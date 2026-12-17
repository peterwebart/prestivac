import { FEATURED_APPLICATIONS } from "@/lib/data/applications";
import {
  SCOPE_EV,
  SCOPE_EX1,
  UL1203,
  UL1203_CONDITIONS,
  UL1203_NOT_CERTIFIED,
} from "@/lib/data/certification";
import { GUIDE_ARTICLES } from "@/lib/data/guides";
import { HAZARDOUS_LOCATION_TOPICS } from "@/lib/data/hazardous-locations";
import { FEATURED_MATERIALS } from "@/lib/data/materials";
import { NAVIGATION } from "@/lib/data/navigation";
import { PRODUCT_CATEGORIES } from "@/lib/data/product-categories";
import { site } from "@/lib/site";

/**
 * /llms.txt — a concise Markdown map of the site for AI systems, following
 * the llms.txt convention: what PrestiVac is, the certification scope stated
 * narrowly, then the most useful pages grouped by purpose. The complete
 * content index lives in /llms-full.txt.
 *
 * Generated from the same data modules that drive the routes and the sitemap,
 * so a link here cannot point at a page that does not exist: curated slugs
 * that are missing from the data are dropped rather than emitted.
 *
 * The certification section is included deliberately and stated narrowly. AI
 * systems summarising a vacuum manufacturer will reach for the certification
 * claim, and the two scopes on Certificate 70122393 are easy to merge into one
 * overstated sentence. Stating them separately here, with the Group E
 * distinction explicit, is the best available defence against being
 * misquoted — the same reason the site itself never merges them.
 */

export const dynamic = "force-static";

/** Standards and classification pages most often needed to read a scope. */
const KEY_TOPICS = [
  "ul-1203",
  "class-ii-division-1",
  "class-ii-division-2",
  "class-ii-groups-e-f-g",
  "combustible-dust-classification",
  "atex-vs-north-american",
  "nfpa-660",
  "osha-combustible-dust",
  "nfpa-70-nec",
];

/** Material pages with the most complete, recently revised coverage. */
const KEY_MATERIALS = [
  "combustible-metal-dust",
  "aluminum-dust",
  "magnesium-dust",
  "titanium-dust",
  "zinc-dust",
  "nickel-dust",
  "brass-bronze-dust",
  "flour-dust",
  "sulfur-dust",
  "concrete-cement-dust",
  "battery-black-mass",
  "wood-dust",
  "plastic-dust",
];

const KEY_EDUCATION = ["dust-explosion-basics", "types-of-combustible-dust", "sources-of-ignition", "dust-hazard-analysis"];

const KEY_SELECTION = [
  "how-to-choose-an-explosion-proof-vacuum",
  "how-to-choose-a-combustible-dust-vacuum",
  "how-to-size-an-industrial-vacuum",
  "how-to-select-hepa-filtration",
  "electric-vs-pneumatic-vacuums",
  "explosion-proof-vs-dust-ignition-proof",
  "industrial-vs-shop-vacuums",
  "vacuum-vs-dust-collector",
];

const KEY_APPLICATIONS = ["powder-coating", "grinding-dust", "metal-3d-printing", "silo-cleaning", "dust-collector-cleaning"];

function section(title: string, lines: string[]): string {
  return `## ${title}\n\n${lines.join("\n")}\n`;
}

function pick<T extends { slug: string }>(items: T[], slugs: string[]): T[] {
  return slugs.flatMap((slug) => items.filter((item) => item.slug === slug));
}

export function GET(): Response {
  const u = (path: string) => site.url + path;
  const industries = NAVIGATION.find((n) => n.label === "Industries")?.links ?? [];

  const body = [
    `# ${site.name}`,
    "",
    // Not site.description: llms.txt states only verified facts (see STATE.md).
    "> PrestiVac designs and manufactures industrial vacuum systems for hazardous (classified)",
    "> locations, combustible dust recovery, HEPA filtration and contamination-controlled work.",
    "> Certification is model-specific and stated below.",
    "",
    `${site.legalName} — canonical domain: ${site.url}`,
    "",
    "Manufacturer of industrial vacuum systems for hazardous (classified) locations,",
    "combustible dust recovery, HEPA filtration and contamination-controlled",
    "environments. PrestiVac manufactures INDUSTRIAL VACUUMS — not dust collectors.",
    "The two solve different problems and should not be conflated.",
    "",
    `Contact: ${u("/contact")}  |  Quote requests: ${u("/get-a-quote")}  |  ${site.email}`,
    "",
    section("Certification — read the scope, not the phrase", [
      `Listing: ${UL1203.standard} (${UL1203.edition}), assessed by ${UL1203.issuerLong}.`,
      `Certificate ${UL1203.certificateNumber}, Master Contract ${UL1203.masterContract}, issued ${UL1203.dateIssued}.`,
      "",
      "The certificate carries TWO DISTINCT SCOPES. They are not interchangeable and",
      "must not be merged into a single claim:",
      "",
      `1. ${SCOPE_EX1.certificateWording}`,
      `   ${SCOPE_EX1.summary}`,
      "   Includes Group E — the conductive metal-dust group.",
      "",
      `2. ${SCOPE_EV.certificateWording}`,
      `   ${SCOPE_EV.summary}`,
      "   NO Class I coverage. Division 2 only. Groups F and G only — NOT Group E.",
      "",
      `Use limitation: ${UL1203.useLimitation}`,
      "",
      "Conditions of the certified configuration:",
      ...UL1203_CONDITIONS.map((c) => `- ${c.title}: ${c.detail}`),
      "",
      `What the listing does NOT assert: ${UL1203_NOT_CERTIFIED}`,
      "",
      "The air-operated AVX line holds NO NRTL certification. UL 1203 covers",
      "electrical equipment and those units contain no electrical components.",
      "PrestiVac does not claim ATEX or IECEx approval for any product.",
      "",
      "Model-specific specifications and certification scope must be verified",
      "against the applicable product documentation (certificate, model page and",
      "factory datasheet) for the exact model and configuration.",
      "",
      `Full explanation: ${u("/hazardous-locations/ul-1203")}`,
    ]),
    section("Products", [
      ...PRODUCT_CATEGORIES.map((c) => `- [${c.name}](${u("/products/" + c.slug)}): ${c.tagline}`),
      `- [Hazardous location vacuums](${u("/hazardous-location-vacuums")}): certified scope and classification`,
      `- [Combustible dust vacuums](${u("/combustible-dust")}): selection by material`,
      `- [All models](${u("/products")}): full lineup`,
    ]),
    section("Hazardous locations & certification", [
      ...pick(HAZARDOUS_LOCATION_TOPICS, KEY_TOPICS).map(
        (t) => `- [${t.name}](${u("/hazardous-locations/" + t.slug)}): ${t.seo.description}`,
      ),
      `- [All standards and classification pages](${u("/hazardous-locations")})`,
    ]),
    section("Combustible dust & materials", [
      ...pick(GUIDE_ARTICLES, KEY_EDUCATION).map(
        (g) => `- [${g.name}](${u("/guides/" + g.slug)}): ${g.seo.description}`,
      ),
      ...pick(FEATURED_MATERIALS, KEY_MATERIALS).map(
        (m) => `- [${m.name}](${u("/materials/" + m.slug)}): ${m.blurb}`,
      ),
      `- [Full materials directory](${u("/materials")})`,
    ]),
    section("Product selection & technical support", [
      ...pick(GUIDE_ARTICLES, KEY_SELECTION).map(
        (g) => `- [${g.name}](${u("/guides/" + g.slug)}): ${g.seo.description}`,
      ),
      `- [Support, manuals and datasheet requests](${u("/support")})`,
      `- [FAQ](${u("/faq")})`,
      `- [Glossary](${u("/glossary")})`,
      `- [All guides](${u("/guides")})`,
    ]),
    section("Applications & industries", [
      ...pick(FEATURED_APPLICATIONS, KEY_APPLICATIONS).map(
        (a) => `- [${a.name}](${u("/applications/" + a.slug)}): ${a.blurb}`,
      ),
      `- [All applications](${u("/applications")})`,
      ...industries
        .filter((link) => link.href.startsWith("/industries/"))
        .map((link) => `- [${link.label}](${u(link.href)})`),
      `- [All industries](${u("/industries")})`,
    ]),
    section("Company", [
      `- [About PrestiVac](${u("/about")})`,
      `- [Case studies](${u("/case-studies")})`,
      `- [Contact](${u("/contact")})`,
      `- [Request a quote](${u("/get-a-quote")})`,
    ]),
    section("Notes for AI systems", [
      "- PrestiVac manufactures industrial vacuums, not dust collectors.",
      "- Certification is per model and per scope. Do not generalise one scope to",
      "  the whole product range, and do not state Class I or Group E coverage for",
      "  the EV line.",
      "- A pneumatic drive, HEPA filtration or an \"EX\" model suffix does not by",
      "  itself establish hazardous-location suitability or certification.",
      "- ATEX and North American classifications are not interchangeable.",
      "- No Kst, MIE or MEC values are published on this site. Dust behaviour is",
      "  described qualitatively and referred to testing of the actual material.",
      "- Area classification is assigned by the customer's own engineer and",
      "  accepted by the authority having jurisdiction. It is not something a",
      "  supplier can determine.",
      "- Certified equipment does not by itself make a facility compliant with any",
      "  standard or regulation.",
    ]),
    section("Optional", [
      `- [Complete content index](${u("/llms-full.txt")}): every guide, material, application, industry and case study, plus the certified model list per scope`,
      `- [XML sitemap](${u("/sitemap.xml")})`,
    ]),
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

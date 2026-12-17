import type { HazardousLocationTopic } from "@/components/templates/hazardous-location";
import type { LongFormBlock, LongFormContent } from "@/lib/content/long-form";
import { UL1203_LONG_FORM } from "@/lib/data/long-form/hazardous-locations/ul-1203";

import {
  SCOPE_EV,
  SCOPE_EX1,
  UL1203,
  UL1203_CONDITIONS,
  UL1203_NOT_CERTIFIED,
} from "@/lib/data/certification";

/**
 * UL 1203 standard page.
 *
 * Grounded in the CSA listing scope confirmed in writing by the PrestiVac
 * technical department (August 2026) and recorded in certification.ts.
 *
 * Integrity rules:
 * - Describes what the standard governs and what PrestiVac's own listing
 * covers. Does NOT state specific clause requirements from the standard
 * text, which is not held here.
 * - Class I scope is Group D only. Groups A, B and C are not covered.
 * - The listing covers electric models only. The air-operated AVX line is not
 * within it.
 * - States plainly what the listing does not assert, per the technical
 * department's own answer.
 *
 * December 2026: the supplied C-03.1 article (a general explanation of the
 * standard) is merged in as the page body. PrestiVac's certificate-specific
 * sections below are kept and placed before the closing call to action, so
 * the page explains the standard first and the actual listing second. The
 * general article states that UL 1203's published scope identifies Class II,
 * Division 1 for dust-ignition-proof equipment; the EV EX HEPA scope on the
 * certificate is Class II, Division 2. That pairing is listed for engineering
 * review in docs/content-implementation/ENGINEERING-REVIEW.md.
 */

/** PrestiVac's own listing, as previously published on this page (text unchanged). */
const CERTIFICATE_BLOCKS: LongFormBlock[] = [
  { type: "h2", id: "prestivac-listing-scope", text: "PrestiVac's listing scope" },
  {
    type: "p",
    text: `PrestiVac's listing is Certificate ${UL1203.certificateNumber}, issued by ${UL1203.issuerLong} under Master Contract ${UL1203.masterContract}. It carries TWO distinct scopes, and they are not interchangeable.`,
  },
  {
    type: "p",
    text: `Scope one covers the ${SCOPE_EX1.certificateWording}: ${SCOPE_EX1.summary}. Class I Group D covers propane, methane and most common hydrocarbons and industrial solvents — not Groups A, B or C, which cover acetylene, hydrogen and ethylene and represent more severe ignition behaviour. The Class II side is the full set of dust groups, including Group E conductive metal dusts.`,
  },
  {
    type: "p",
    text: `Scope two covers the ${SCOPE_EV.certificateWording}: ${SCOPE_EV.summary}. That is materially narrower in three separate ways — no Class I coverage at all, Division 2 only rather than Division 1, and Groups F and G only, which excludes the Group E conductive metal dusts.`,
  },
  {
    type: "p",
    text: "The distinction matters most in metalworking, aerospace and battery applications, where the dust is frequently Group E. Each model page states which scope applies to that specific unit, so it is never inferred from the series name.",
  },
  { type: "h2", id: "conditions-attached-to-the-configuration", text: "Conditions attached to the configuration" },
  {
    type: "p",
    text: "A listing describes a configuration, not just a machine, and departing from that configuration means the unit is no longer in its certified state. Four conditions apply here and each is worth stating plainly.",
  },
  { type: "ul", items: UL1203_CONDITIONS.map((c) => `**${c.title}:** ${c.detail}`) },
  {
    type: "p",
    text: "The accessory condition is the one that catches people out in service rather than at purchase. A hose replaced from general stores, or a tool borrowed from another machine, is a small decision that takes an expensive certified unit outside the scope of its listing without anything visibly changing.",
  },
  { type: "h2", id: "what-the-listing-does-not-assert", text: "What the listing does not assert" },
  {
    type: "p",
    text: "This is worth being explicit about, because it is where over-reading causes real problems. The listing states that the vacuum may be used in hazardous (classified) locations to recover combustible dust, within the scope named above.",
  },
  { type: "p", text: UL1203_NOT_CERTIFIED },
  {
    type: "p",
    text: "In practice that means three things remain your responsibility. The area classification is assigned by your own electrical or process engineer and accepted by the authority having jurisdiction. The material must actually fall within the groups covered. And the unit must be installed, grounded and maintained in its listed configuration — a certified machine that has been modified, repaired outside that configuration or fitted with substitute accessories is no longer the equipment that was assessed.",
  },
];

/** PrestiVac-specific questions kept from the previous page. */
const CERTIFICATE_FAQS = [
  {
    question: "Is PrestiVac's listing for Class I Groups A, B and C?",
    answer:
      "No. The Class I scope is Group D only. Groups A, B and C cover acetylene, hydrogen and ethylene, which present more severe ignition behaviour and are not within the listing.",
  },
  {
    question: "Are the air-operated AVX units UL 1203 certified?",
    answer:
      "No, and that is a matter of scope rather than a shortfall. UL 1203 is a standard for electrical equipment, and the AVX line has no electrical components. Those units remove the electrical ignition source entirely instead of enclosing it.",
  },
  {
    question: "Can I use my own hoses and tools with a certified unit?",
    answer:
      "Not while keeping the unit in its certified configuration. The listing covers the vacuum together with PrestiVac-supplied hoses and tools, and static-dissipating hose and filters are required. Substituting third-party accessories takes the unit outside the scope of the listing.",
  },
  {
    question: "Who decides the area classification?",
    answer:
      "Your own electrical or process engineer, accepted by the authority having jurisdiction. It is a property of your process and space. An equipment supplier cannot assign it for you, and a specification built on an assumed classification may have to be redone.",
  },
  {
    question: "What does the temperature code mean?",
    answer:
      "It caps the surface temperature the equipment may reach. It matters particularly in dust locations, because settled dust insulates a surface and an insulated surface runs hotter than the same surface would clean.",
  },
];

function withCertificateSections(content: LongFormContent): LongFormContent {
  const closing = content.blocks.findIndex(
    (b) => b.type === "h2" && b.text.startsWith("Discuss Your Hazardous-Location Vacuum Requirements"),
  );
  const at = closing < 0 ? content.blocks.length : closing;
  return {
    ...content,
    blocks: [...content.blocks.slice(0, at), ...CERTIFICATE_BLOCKS, ...content.blocks.slice(at)],
    faqs: [...content.faqs, ...CERTIFICATE_FAQS],
  };
}

const UL1203_CONTENT = withCertificateSections(UL1203_LONG_FORM);

export const UL1203_TOPIC: HazardousLocationTopic = {
  slug: "ul-1203",
  name: "UL 1203",
  title: UL1203_CONTENT.h1,
  eyebrow: "Standards",
  seo: UL1203_CONTENT.seo,
  heroIntro: UL1203_CONTENT.intro,
  keyPoints: [],
  sections: [],
  equipmentNote: [
    `PrestiVac's ${UL1203.standard} listing is Certificate ${UL1203.certificateNumber}, issued by ${UL1203.issuer}. The EX1 HEPA line carries ${SCOPE_EX1.summary}. The EV EX HEPA line carries ${SCOPE_EV.summary} — narrower, and notably excluding Group E conductive metal dusts.`,
    "It applies to specific electric models. The air-operated AVX line is outside the standard's scope, because UL 1203 covers electrical equipment — those units address the ignition-source question by having no electrical components rather than by enclosing them.",
    "Each model page states whether that specific unit is within the listing. Where an application is borderline, bring your area classification and material identification to the conversation.",
  ],
  faqs: UL1203_CONTENT.faqs,
  related: UL1203_CONTENT.related,
  longForm: UL1203_CONTENT,
};

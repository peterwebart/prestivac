import type { LongFormContent } from "@/lib/content/long-form";

/**
 * UL 1203: Understanding Explosion-Proof and Dust-Ignition-Proof Equipment
 *
 * Source: PrestiVac USA content production document (C-03.1), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const UL1203_LONG_FORM: LongFormContent = {
  seo: {
    title: "UL 1203 Explained: Explosion-Proof & Dust-Ignition-Proof Equipment",
    description: "Understand UL 1203, its scope, hazardous-location classifications, equipment markings and what to verify when selecting industrial vacuum equipment.",
  },
  h1: "UL 1203: Understanding Explosion-Proof and Dust-Ignition-Proof Equipment",
  intro: "UL 1203 is a safety standard for specified explosion-proof and dust-ignition-proof electrical equipment used in hazardous (classified) locations. It addresses equipment intended for environments where flammable gases, vapours or combustible dusts may create ignition hazards.",
  blocks: [
    {
      type: "p",
      text: "For industrial facilities, understanding UL 1203 is important when evaluating electrical equipment for hazardous areas. However, the standard's existence does not mean that every industrial vacuum, motor or electrical component is certified to it.",
    },
    {
      type: "p",
      text: "The exact product, certification record, equipment marking and installation conditions must be reviewed before selecting equipment for a hazardous location.",
    },
    {
      type: "table",
      head: ["Term", "What it means", "What buyers should verify"],
      rows: [
        [
          "UL 1203",
          "A safety standard covering specified explosion-proof and dust-ignition-proof electrical equipment",
          "Whether the exact product was evaluated to the applicable requirements",
        ],
        [
          "Explosion-proof",
          "A protection concept for specified hazardous gas or vapour environments",
          "Applicable Class, Division or Zone, gas group and temperature marking",
        ],
        [
          "[Dust-ignition-proof](/glossary#dust-ignition-proof)",
          "A protection concept for specified combustible-dust environments",
          "Applicable dust classification, group and equipment marking",
        ],
        [
          "UL Listed",
          "A certification status indicating that a product has been evaluated by UL for its stated use",
          "The listing record, exact model and conditions of use",
        ],
        [
          "UL Recognized Component",
          "A component certification, not necessarily a complete end-product listing",
          "Whether the final assembled product has the required evaluation",
        ],
        [
          "Class II, Division 1",
          "A North American hazardous-location classification for specified combustible-dust conditions",
          "Whether the equipment marking and certification cover the actual location",
        ],
        [
          "Zone 20, 21 or 22",
          "Dust hazardous-area zone classifications used in the Zone system",
          "The specific Zone and equipment protection marking",
        ],
      ],
    },
    {
      type: "callout",
      text: "**Important:** UL 1203 is a standard, not a blanket approval for all explosion-proof equipment. The exact certification and marking determine where a product may be used.",
    },
    { type: "h2", id: "what-is-ul-1203", text: "What Is UL 1203?" },
    {
      type: "p",
      text: "UL 1203 is titled Explosion-Proof and Dust-Ignition-Proof Electrical Equipment for Use in Hazardous (Classified) Locations.",
    },
    {
      type: "p",
      text: "The standard establishes requirements for specified electrical equipment intended for use in hazardous locations. Its scope includes:",
    },
    {
      type: "ul",
      items: [
        "Explosion-proof equipment for specified Class I hazardous locations.",
        "Dust-ignition-proof equipment for specified Class II hazardous locations.",
        "Equipment evaluated for certain Class I Zone applications.",
        "Dust-ignition-proof equipment for specified Zone 20, Zone 21 and Zone 22 applications.",
      ],
    },
    {
      type: "p",
      text: "The current UL Standards & Engagement catalogue identifies the Sixth Edition, published July 10, 2023, with revisions through May 30, 2024.",
    },
    {
      type: "p",
      text: "The standard must be read together with the [applicable electrical code](/hazardous-locations/nfpa-70-nec), product certification and equipment marking. A reference to UL 1203 alone does not establish that a particular product is approved for a specific installation.",
    },
    { type: "h2", id: "what-does-ul-1203-cover", text: "What Does UL 1203 Cover?" },
    { type: "p", text: "UL 1203 addresses two distinct protection concepts." },
    { type: "h3", text: "Explosion-Proof Equipment" },
    {
      type: "p",
      text: "Explosion-proof equipment is designed and evaluated for specified hazardous gas or vapour environments.",
    },
    {
      type: "p",
      text: "The protection concept involves containing an internal ignition event and preventing it from igniting the surrounding hazardous atmosphere, as established by the applicable design and testing requirements.",
    },
    {
      type: "p",
      text: "The suitability of a particular product depends on its certification, classification, group, temperature marking and conditions of use.",
    },
    { type: "h3", text: "Dust-Ignition-Proof Equipment" },
    {
      type: "p",
      text: "Dust-ignition-proof equipment is intended for specified combustible-dust hazardous locations.",
    },
    {
      type: "p",
      text: "Its design and evaluation address ignition risks associated with combustible dust, including relevant enclosure and temperature considerations.",
    },
    {
      type: "p",
      text: "The applicable dust group and hazardous-location classification must be verified against the product's actual marking and certification documentation.",
    },
    {
      type: "p",
      text: "These two protection concepts are not interchangeable. Equipment evaluated for a gas environment should not automatically be considered suitable for a combustible-dust environment, or vice versa.",
    },
    {
      type: "h2",
      id: "ul-1203-and-hazardous-location-classifications",
      text: "UL 1203 and Hazardous-Location Classifications",
    },
    {
      type: "p",
      text: "Hazardous locations are classified according to the type of hazardous substance and the likelihood of its presence.",
    },
    { type: "h3", text: "Class I — Flammable Gases and Vapours" },
    { type: "p", text: "Class I locations involve flammable gases or vapours." },
    {
      type: "p",
      text: "The applicable equipment requirements depend on the classification, gas group and other conditions of use.",
    },
    { type: "h3", text: "Class II — Combustible Dust" },
    { type: "p", text: "Class II locations involve combustible dust." },
    {
      type: "p",
      text: "The North American system uses Division 1 and Division 2 classifications, with dust groups used to identify relevant material characteristics.",
    },
    {
      type: "p",
      text: "UL 1203's published scope specifically identifies dust-ignition-proof equipment for [Class II, Division 1, Groups E, F and G](/hazardous-locations/class-ii-division-1). Do not assume that a product evaluated to UL 1203 is automatically suitable for every Class II location or [Division 2 application](/hazardous-locations/class-ii-division-2).",
    },
    { type: "h3", text: "Zone 20, Zone 21 and Zone 22 — Combustible Dust" },
    {
      type: "p",
      text: "[The Zone system](/hazardous-locations/atex-vs-north-american) classifies dust hazardous locations according to the likelihood and duration of an explosive dust atmosphere.",
    },
    {
      type: "ul",
      items: [
        "**Zone 20:** An explosive dust atmosphere is present continuously, frequently or for long periods.",
        "**Zone 21:** An explosive dust atmosphere is likely to occur occasionally during normal operation.",
        "**Zone 22:** An explosive dust atmosphere is not likely during normal operation, and if it occurs, it is expected to persist only briefly.",
      ],
    },
    {
      type: "p",
      text: "These descriptions are general explanations. The formal classification must be established through the applicable code and facility assessment.",
    },
    {
      type: "h2",
      id: "ul-1203-vs-ul-listing-what-is-the-difference",
      text: "UL 1203 vs. UL Listing: What Is the Difference?",
    },
    { type: "p", text: "A standard and a product certification are not the same thing." },
    {
      type: "p",
      text: "UL 1203 establishes requirements for equipment within its scope. A product must be evaluated and certified through an appropriate certification process before a manufacturer can accurately make a corresponding certification or listing claim.",
    },
    { type: "p", text: "When reviewing a product, buyers should distinguish between:" },
    {
      type: "ul",
      items: [
        "A manufacturer stating that a product was designed with reference to UL 1203.",
        "A product tested against selected requirements.",
        "A product certified or listed by an authorized certification organization.",
        "A component that is recognized or certified but is not independently approved as a complete product.",
      ],
    },
    {
      type: "p",
      text: "A statement such as \"UL 1203 compliant\" should not be treated as equivalent to a verifiable product listing.",
    },
    {
      type: "p",
      text: "Always request the certification documentation and verify the exact model and configuration.",
    },
    {
      type: "h2",
      id: "what-should-buyers-verify-before-selecting-an-industrial-vacuum",
      text: "What Should Buyers Verify Before Selecting an Industrial Vacuum?",
    },
    {
      type: "p",
      text: "Selecting an industrial vacuum for a hazardous location requires evaluating the complete equipment configuration.",
    },
    { type: "p", text: "The following items should be confirmed:" },
    { type: "h3", text: "1. Exact Product Certification" },
    {
      type: "p",
      text: "Request the certification record for the exact model. Confirm the certification organization, applicable standard, product designation and any limitations.",
    },
    { type: "h3", text: "2. Hazardous-Location Classification" },
    {
      type: "p",
      text: "Confirm whether the application involves Class I, Class II or another classification. For dust applications, verify the Division or Zone and the applicable dust group.",
    },
    { type: "h3", text: "3. Equipment Marking" },
    {
      type: "p",
      text: "Review the product nameplate and certification documentation. Verify that the marking matches the facility's classification and conditions of use.",
    },
    { type: "h3", text: "4. Complete Equipment Configuration" },
    {
      type: "p",
      text: "Do not evaluate only the motor. The complete vacuum configuration may include electrical components, controls, enclosure, collection container, filtration, hoses, accessories and other components that affect suitability.",
    },
    { type: "h3", text: "5. Material Being Collected" },
    {
      type: "p",
      text: "Identify the actual dust or powder. Different materials can have [different combustion and ignition characteristics](/guides/types-of-combustible-dust).",
    },
    {
      type: "p",
      text: "The fact that a vacuum is suitable for one dust application does not establish suitability for another.",
    },
    { type: "h3", text: "6. Installation and Operating Conditions" },
    {
      type: "p",
      text: "Confirm applicable temperature limits, ambient conditions, installation requirements and any restrictions specified by the certification or manufacturer.",
    },
    {
      type: "h2",
      id: "does-ul-1203-apply-to-every-explosion-proof-industrial-vacuum",
      text: "Does UL 1203 Apply to Every Explosion-Proof Industrial Vacuum?",
    },
    {
      type: "p",
      text: "No. The applicable requirements depend on the equipment type, intended use, certification and hazardous-location classification.",
    },
    {
      type: "p",
      text: "[A vacuum marketed as explosion-proof](/products/explosion-proof-vacuums) is not automatically UL 1203 certified. Likewise, a vacuum with a dust-ignition-proof motor does not automatically establish that the complete vacuum is suitable for a particular combustible-dust application.",
    },
    { type: "p", text: "The complete product and its intended use must be evaluated." },
    {
      type: "h2",
      id: "discuss-your-hazardous-location-vacuum-requirements-with-prestiv",
      text: "Discuss Your Hazardous-Location Vacuum Requirements with PrestiVac",
    },
    {
      type: "p",
      text: "Selecting an industrial vacuum for a hazardous location requires matching the equipment to the actual material, facility classification and certification requirements.",
    },
    {
      type: "p",
      text: "PrestiVac can help evaluate your industrial vacuum application and identify the technical information needed for equipment selection.",
    },
    {
      type: "p",
      text: "Contact PrestiVac with your material details, hazardous-location classification and operating requirements.",
    },
    { type: "cta", links: [{ label: "Request a Technical Consultation", href: "/contact" }] },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      question: "What is UL 1203 certification?",
      answer: "UL 1203 is a safety standard for specified explosion-proof and dust-ignition-proof electrical equipment used in hazardous classified locations. A product certification claim must be supported by the applicable certification documentation.",
    },
    {
      question: "What is the latest edition of UL 1203?",
      answer: "The UL Standards & Engagement catalogue identifies the Sixth Edition, published July 10, 2023, with revisions through May 30, 2024. Buyers and manufacturers should verify the current applicable edition and certification requirements when evaluating a product.",
    },
    {
      question: "Does UL 1203 cover combustible dust?",
      answer: "Yes. Its published scope includes dust-ignition-proof equipment for specified Class II, Division 1 groups and dust hazardous Zones 20, 21 and 22.",
    },
    {
      question: "Is UL 1203 the same as explosion-proof certification?",
      answer: "UL 1203 is a standard that covers specified explosion-proof and dust-ignition-proof equipment. The actual certification and equipment marking establish the evaluated product and its permitted use.",
    },
    {
      question: "Does UL 1203 cover Class II Division 2?",
      answer: "Do not assume that a UL 1203 reference establishes suitability for Class II Division 2. The published scope specifically identifies Class II Division 1 Groups E, F and G for dust-ignition-proof equipment. Verify the actual product certification and the requirements applicable to the intended location.",
    },
    {
      question: "Is a UL 1203-certified motor enough to approve an industrial vacuum?",
      answer: "Not necessarily. The complete vacuum configuration and intended application must be evaluated. A motor's certification does not automatically establish the suitability of the complete machine, collection system or accessories.",
    },
    {
      question: "Is UL 1203 the same as ATEX?",
      answer: "No. UL 1203 is a North American equipment standard. ATEX is a European regulatory framework for equipment and protective systems intended for potentially explosive atmospheres. Their classifications, conformity processes and markings are not interchangeable.",
    },
    {
      question: "How can I verify whether a vacuum is UL 1203 certified?",
      answer: "Request the certification documentation and verify the certification organization, exact model, standard, hazardous-location marking and limitations. Do not rely only on a website description or general marketing statement.",
    },
  ],
  related: [
    { label: "Dust explosion hazards", href: "/guides/dust-explosion-basics" },
    { label: "Combustible metal dust hazards", href: "/materials/combustible-metal-dust" },
    { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
    { label: "Class II Division 2 requirements", href: "/hazardous-locations/class-ii-division-2" },
    { label: "ATEX and North American classifications", href: "/hazardous-locations/atex-vs-north-american" },
    { label: "Explosion proof vs dust ignition proof", href: "/guides/explosion-proof-vs-dust-ignition-proof" },
    { label: "Class II Groups E, F & G", href: "/hazardous-locations/class-ii-groups-e-f-g" },
  ],
  references: [
    {
      title: "UL 1203 Ed. 6-2023: Explosion-Proof and Dust-Ignition-Proof Electrical Equipment for Use in Hazardous (Classified) Locations",
      publisher: "ANSI Webstore",
      href: "https://webstore.ansi.org/standards/ul/ul1203ed2023",
    },
    {
      title: "29 CFR 1910.399 — Definitions applicable to Subpart S (Electrical)",
      publisher: "OSHA",
      href: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.399",
    },
    {
      title: "29 CFR 1910.307 — Hazardous (classified) locations",
      publisher: "OSHA",
      href: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.307",
    },
  ],
};

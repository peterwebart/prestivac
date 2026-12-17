import type { LongFormContent } from "@/lib/content/long-form";

/**
 * ATEX vs. North American Hazardous-Location Classifications
 *
 * Source: PrestiVac USA content production document (C-03.3), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const ATEX_VS_NORTH_AMERICAN_LONG_FORM: LongFormContent = {
  seo: {
    title: "ATEX vs. North American Standards: Hazardous Area Classifications",
    description: "Compare ATEX Zones and equipment categories with North American Class, Division and Zone systems for gas and combustible-dust environments.",
  },
  h1: "ATEX vs. North American Hazardous-Location Classifications",
  intro: "ATEX and North American hazardous-location systems classify environments where flammable gases, vapours or combustible dusts may create explosion hazards. Although both systems address similar risks, they use different regulatory frameworks, classification methods, equipment categories and certification requirements.",
  blocks: [
    {
      type: "p",
      text: "For industrial facilities and equipment buyers, understanding these differences is essential when selecting explosion-protected industrial vacuums and other equipment.",
    },
    {
      type: "p",
      text: "ATEX uses a Zone-based approach for explosive gas and dust atmospheres, together with equipment groups and categories. North American systems use Class and Division classifications, and also recognize a Zone system for certain gas hazardous locations.",
    },
    {
      type: "p",
      text: "ATEX Zone 22 and [North American Class II, Division 2](/hazardous-locations/class-ii-division-2) describe broadly comparable dust-atmosphere conditions, but they are not interchangeable certifications.",
    },
    {
      type: "table",
      head: [
        "Classification",
        "ATEX dust zones",
        "ATEX equipment categories",
        "North American dust classification",
      ],
      rows: [
        [
          "Continuous, frequent or long-duration explosive dust atmosphere",
          "Zone 20",
          "Category 1D",
          "Class II, Division 1 is a broadly comparable concept",
        ],
        [
          "Explosive dust atmosphere may occur occasionally during normal operation",
          "Zone 21",
          "Category 1D or 2D",
          "Class II, Division 1 is a broadly comparable concept",
        ],
        [
          "Explosive dust atmosphere unlikely during normal operation; if it occurs, it persists briefly",
          "Zone 22",
          "Category 1D, 2D or 3D",
          "Class II, Division 2 is a broadly comparable concept",
        ],
      ],
    },
    {
      type: "p",
      text: "This is a conceptual comparison of dust-atmosphere frequency and equipment categories, not a certification-equivalence table. The legal classification, equipment marking and permitted installation must be checked independently.",
    },
    {
      type: "p",
      text: "The ATEX equipment categories and zone-selection principles are set out in EU Directives 2014/34/EU and 1999/92/EC.",
    },
    { type: "h2", id: "what-is-atex", text: "1. What Is ATEX?" },
    {
      type: "p",
      text: "ATEX refers to the [European regulatory framework](/hazardous-locations/atex) for equipment and protective systems intended for use in potentially explosive atmospheres.",
    },
    { type: "p", text: "Two EU directives are particularly important:" },
    { type: "h3", text: "ATEX Equipment Directive — 2014/34/EU" },
    {
      type: "p",
      text: "[Directive 2014/34/EU covers](https://eur-lex.europa.eu/eli/dir/2014/34/oj) equipment and protective systems intended for potentially explosive atmospheres. It establishes essential health and safety requirements and conformity-assessment procedures for products placed on the EU market.",
    },
    {
      type: "p",
      text: "It applies to relevant equipment, protective systems and certain safety, control and regulating devices.",
    },
    { type: "h3", text: "ATEX Workplace Directive — 1999/92/EC" },
    {
      type: "p",
      text: "[Directive 1999/92/EC addresses](https://eur-lex.europa.eu/eli/dir/1999/92/oj) the protection of workers who may be exposed to risks from explosive atmospheres.",
    },
    {
      type: "p",
      text: "It establishes workplace requirements, including the classification of hazardous areas into Zones and the selection of appropriate equipment.",
    },
    {
      type: "p",
      text: "These directives have different purposes: one concerns equipment placed on the market, while the other addresses workplace risk management.",
    },
    { type: "h2", id: "understanding-atex-zones", text: "2. Understanding ATEX Zones" },
    {
      type: "p",
      text: "ATEX classifies hazardous areas according to how frequently an explosive atmosphere is expected to occur and how long it may remain present.",
    },
    {
      type: "p",
      text: "Gas and vapour areas use Zones 0, 1 and 2. Combustible-dust areas use Zones 20, 21 and 22.",
    },
    { type: "h3", text: "ATEX Gas and Vapour Zones" },
    {
      type: "table",
      head: ["Zone", "General definition"],
      rows: [
        [
          "Zone 0",
          "Explosive gas, vapour or mist atmosphere is present continuously, frequently or for long periods.",
        ],
        [
          "Zone 1",
          "Explosive gas, vapour or mist atmosphere is likely to occur occasionally during normal operation.",
        ],
        [
          "Zone 2",
          "Explosive gas, vapour or mist atmosphere is not likely during normal operation and, if it occurs, persists only briefly.",
        ],
      ],
    },
    { type: "h3", text: "ATEX Combustible-Dust Zones" },
    {
      type: "table",
      head: ["Zone", "General definition"],
      rows: [
        ["Zone 20", "Explosive dust atmosphere is present continuously, frequently or for long periods."],
        ["Zone 21", "Explosive dust atmosphere is likely to occur occasionally during normal operation."],
        [
          "Zone 22",
          "Explosive dust atmosphere is not likely during normal operation and, if it occurs, persists only briefly.",
        ],
      ],
    },
    {
      type: "p",
      text: "These classifications are based on the frequency and duration of the explosive atmosphere, not simply the name of the material or the industry.",
    },
    {
      type: "p",
      text: "Dust layers, deposits and accumulations must also be considered because they can contribute to the formation of an explosive atmosphere.",
    },
    { type: "h2", id: "atex-equipment-groups-and-categories", text: "3. ATEX Equipment Groups and Categories" },
    {
      type: "p",
      text: "ATEX equipment classifications identify the intended application and required level of protection.",
    },
    {
      type: "p",
      text: "For industrial equipment used in surface facilities, Equipment Group II is particularly relevant.",
    },
    { type: "h3", text: "Equipment Group II — Surface Industries" },
    {
      type: "p",
      text: "Group II covers equipment intended for use in potentially explosive atmospheres outside underground mines.",
    },
    {
      type: "p",
      text: "The equipment category identifies the level of protection and the environments for which the equipment is intended.",
    },
    {
      type: "table",
      head: [
        "ATEX category",
        "General protection level",
        "Typical dust-zone suitability under the workplace framework",
      ],
      rows: [
        ["1D", "Very high", "Zone 20, 21 and 22"],
        ["2D", "High", "Zone 21 and 22"],
        ["3D", "Normal", "Zone 22"],
      ],
    },
    {
      type: "p",
      text: "The category must be suitable for the intended dust atmosphere and equipment application. A category designation alone is not enough to confirm that a particular vacuum is suitable for a specific dust or operating condition.",
    },
    { type: "h3", text: "Understanding the Letter D" },
    { type: "p", text: "The letter D indicates equipment intended for dust explosive atmospheres." },
    {
      type: "p",
      text: "The letter G indicates equipment intended for gas, vapour or mist explosive atmospheres.",
    },
    { type: "p", text: "For example:" },
    {
      type: "ul",
      items: [
        "1D indicates Category 1 equipment for dust atmospheres.",
        "2D indicates Category 2 equipment for dust atmospheres.",
        "3D indicates Category 3 equipment for dust atmospheres.",
        "2G indicates Category 2 equipment for gas, vapour or mist atmospheres.",
      ],
    },
    { type: "p", text: "A product's full marking must be reviewed. Do not rely on the category alone." },
    {
      type: "h2",
      id: "north-american-hazardous-location-classifications",
      text: "4. North American Hazardous-Location Classifications",
    },
    {
      type: "p",
      text: "North American hazardous-location systems use classifications that identify the type of hazardous substance and the likelihood of its presence.",
    },
    { type: "p", text: "The traditional Class and Division system includes:" },
    { type: "h3", text: "Class I — Flammable Gases and Vapours" },
    { type: "p", text: "Class I locations involve flammable gases or vapours." },
    {
      type: "p",
      text: "The Division system distinguishes between locations where hazardous concentrations may occur under normal operating conditions or under abnormal conditions.",
    },
    { type: "h3", text: "Class II — Combustible Dust" },
    { type: "p", text: "Class II locations involve combustible dust." },
    { type: "p", text: "They are divided into:" },
    {
      type: "ul",
      items: [
        "**Division 1:** Combustible dust may be suspended in the air in ignitable or explosive concentrations under normal operating conditions or under specified equipment-failure conditions.",
        "**Division 2:** Combustible dust is not normally suspended in ignitable or explosive concentrations, but may become airborne following infrequent equipment malfunction or create hazards through accumulation.",
      ],
    },
    { type: "h3", text: "Class III — Ignitable Fibers and Flyings" },
    { type: "p", text: "Class III locations involve ignitable fibers or flyings that may create fire hazards." },
    {
      type: "p",
      text: "These materials are different from the combustible dust classifications covered by Class II.",
    },
    {
      type: "h2",
      id: "atex-vs-north-american-gas-classification-comparison",
      text: "5. ATEX vs. North American: Gas Classification Comparison",
    },
    {
      type: "p",
      text: "For gas and vapour applications, the Zone and Division systems have corresponding concepts.",
    },
    {
      type: "table",
      head: ["ATEX gas zone", "North American Class I Division", "General operating condition"],
      rows: [
        [
          "Zone 0",
          "No direct Division equivalent; Class I Zone 0 is used in the North American Zone system",
          "Explosive atmosphere present continuously, frequently or for long periods",
        ],
        [
          "Zone 1",
          "Class I Division 1 is broadly comparable",
          "Explosive atmosphere may occur occasionally during normal operation",
        ],
        [
          "Zone 2",
          "Class I Division 2 is broadly comparable",
          "Explosive atmosphere is not likely during normal operation and, if present, persists briefly",
        ],
      ],
    },
    {
      type: "p",
      text: "The United States recognizes both Division and Zone classification approaches for Class I locations under [OSHA 29 CFR 1910.307](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.307).",
    },
    {
      type: "p",
      text: "The Zone system is not simply another name for ATEX. North American equipment markings and approval requirements remain applicable.",
    },
    {
      type: "h2",
      id: "atex-vs-north-american-combustible-dust-comparison",
      text: "6. ATEX vs. North American: Combustible-Dust Comparison",
    },
    { type: "p", text: "For dust applications, the broad comparison is:" },
    {
      type: "table",
      head: ["ATEX dust zone", "North American Class II Division", "General operating condition"],
      rows: [
        [
          "Zone 20",
          "Division 1 is broadly comparable",
          "Explosive dust atmosphere present continuously, frequently or for long periods",
        ],
        [
          "Zone 21",
          "Division 1 is broadly comparable",
          "Explosive dust atmosphere may occur occasionally during normal operation",
        ],
        [
          "Zone 22",
          "Division 2 is broadly comparable",
          "Explosive dust atmosphere is unlikely during normal operation and, if it occurs, persists briefly",
        ],
      ],
    },
    {
      type: "p",
      text: "This table compares the general likelihood and duration of an explosive dust atmosphere.",
    },
    { type: "p", text: "It does not establish direct certification equivalence." },
    {
      type: "p",
      text: "In particular, the United States OSHA hazardous-location provisions use the Class and Division system for Class II dust locations. Its alternative Class and Zone provisions apply to Class I gas locations, not as a general Class II dust Zone system.",
    },
    {
      type: "p",
      text: "Canadian installations must also be evaluated under the applicable Canadian Electrical Code, certification and provincial requirements.",
    },
    {
      type: "h2",
      id: "why-atex-zone-22-is-not-automatically-class-ii-division-2",
      text: "7. Why ATEX Zone 22 Is Not Automatically Class II, Division 2",
    },
    {
      type: "p",
      text: "ATEX Zone 22 and Class II, Division 2 are often compared because both describe environments where an explosive dust atmosphere is not expected during normal operation and, if it occurs, is generally short-lived.",
    },
    { type: "p", text: "However, the two systems are not identical." },
    { type: "p", text: "Differences include:" },
    {
      type: "ul",
      items: [
        "Different regulatory frameworks.",
        "Different equipment certification and conformity-assessment procedures.",
        "Different equipment marking requirements.",
        "Different classification and installation rules.",
        "Different product approval and documentation requirements.",
        "Different national and regional electrical-code requirements.",
      ],
    },
    {
      type: "p",
      text: "An ATEX-certified product should not automatically be described as [UL Listed](/hazardous-locations/ul-1203), CSA Certified or approved for a North American hazardous location.",
    },
    {
      type: "p",
      text: "Likewise, a product certified for a North American hazardous location should not automatically be marketed as ATEX compliant.",
    },
    {
      type: "p",
      text: "The applicable product approval must be established for the destination market and intended use.",
    },
    { type: "h2", id: "understanding-equipment-markings", text: "8. Understanding Equipment Markings" },
    {
      type: "p",
      text: "Equipment markings provide information about the intended application and protection characteristics.",
    },
    {
      type: "p",
      text: "Buyers should review the complete marking rather than looking for a single word such as explosion-proof.",
    },
    { type: "h3", text: "Example ATEX Dust Marking" },
    { type: "p", text: "An illustrative marking may include:" },
    { type: "p", text: "II 2D" },
    { type: "p", text: "This indicates:" },
    {
      type: "ul",
      items: [
        "**II:** Equipment Group II, for surface industries.",
        "**2:** Equipment Category 2.",
        "**D:** Intended for dust explosive atmospheres.",
      ],
    },
    {
      type: "p",
      text: "The complete marking may contain additional information about the protection concept, dust protection, maximum surface temperature, ambient temperature and other limitations.",
    },
    { type: "p", text: "This simplified example is not a complete equipment certification marking." },
    { type: "h3", text: "Example North American Dust Marking" },
    { type: "p", text: "A North American equipment marking may identify:" },
    {
      type: "ul",
      items: [
        "Class II.",
        "Applicable Division.",
        "Dust Group.",
        "Operating temperature or temperature range.",
        "Certification organization and associated product identification.",
      ],
    },
    { type: "p", text: "The exact required marking depends on the equipment approval and applicable code." },
    { type: "h3", text: "What Should Buyers Check?" },
    { type: "p", text: "Before purchasing equipment, verify:" },
    {
      type: "ol",
      items: [
        "The certification or listing organization.",
        "The exact model and configuration.",
        "The applicable hazardous-location classification.",
        "The dust or gas group.",
        "The temperature marking.",
        "The permitted operating conditions.",
        "Any limitations stated in the certification documentation.",
      ],
    },
    {
      type: "p",
      text: "A manufacturer's marketing description is not a substitute for certification documentation.",
    },
    {
      type: "h2",
      id: "selecting-an-industrial-vacuum-for-atex-or-north-american-locati",
      text: "9. Selecting an Industrial Vacuum for ATEX or North American Locations",
    },
    {
      type: "p",
      text: "Industrial vacuum selection requires evaluating the actual dust, hazardous-area classification and equipment configuration.",
    },
    {
      type: "p",
      text: "The fact that a vacuum is suitable for an ATEX Zone 22 environment does not automatically establish suitability for a North American Class II, Division 2 location.",
    },
    {
      type: "p",
      text: "Likewise, a vacuum intended for Class II, Division 2 cannot automatically be considered suitable for an ATEX Zone 22 application.",
    },
    { type: "h3", text: "Material Compatibility" },
    { type: "p", text: "Identify the exact material being collected." },
    {
      type: "p",
      text: "[Different dusts can have different combustion, ignition and handling characteristics](/guides/types-of-combustible-dust). A product suitable for one material cannot automatically be assumed suitable for another.",
    },
    { type: "h3", text: "Equipment Certification" },
    { type: "p", text: "Confirm the actual certification or approval for the exact model and configuration." },
    {
      type: "p",
      text: "Request supporting documentation and verify the intended market, classification and limitations.",
    },
    { type: "h3", text: "Complete Vacuum Configuration" },
    { type: "p", text: "Evaluate the complete vacuum, not only its motor." },
    { type: "p", text: "Important components may include:" },
    {
      type: "ul",
      items: [
        "Motor and electrical components.",
        "Controls and switching devices.",
        "Collection container.",
        "Filtration system.",
        "Hoses, fittings and accessories.",
        "Grounding and bonding provisions, where applicable.",
        "Operating and maintenance requirements.",
      ],
    },
    { type: "h3", text: "Filtration and Dust Containment" },
    { type: "p", text: "Filtration efficiency is a separate consideration from hazardous-location protection." },
    {
      type: "p",
      text: "[HEPA filtration may be relevant](/guides/how-to-select-hepa-filtration) to fine-particle collection, but a HEPA filter does not independently establish that a vacuum is suitable for combustible-dust applications.",
    },
    { type: "h3", text: "Application and Installation Conditions" },
    {
      type: "p",
      text: "Confirm where the vacuum will operate, what material it will collect and whether the product approval covers the actual operating conditions.",
    },
    {
      type: "p",
      text: "The facility's hazardous-area assessment and applicable regulations should guide equipment selection.",
    },
    {
      type: "h2",
      id: "which-standard-should-your-facility-follow",
      text: "10. Which Standard Should Your Facility Follow?",
    },
    {
      type: "p",
      text: "The applicable system depends on the country, jurisdiction, installation and equipment market.",
    },
    {
      type: "table",
      head: ["Market or framework", "Relevant framework"],
      rows: [
        [
          "European Union",
          "ATEX Directive 2014/34/EU for equipment and 1999/92/EC for workplace protection",
        ],
        [
          "United States",
          "Applicable OSHA requirements, [NFPA 70](/hazardous-locations/nfpa-70-nec) and relevant product certification requirements",
        ],
        ["Canada", "Canadian Electrical Code, applicable CSA standards and provincial requirements"],
        [
          "International projects",
          "Applicable national regulations, equipment approvals and project specifications",
        ],
      ],
    },
    {
      type: "p",
      text: "A project involving equipment supplied across multiple markets may require separate conformity and certification reviews.",
    },
    { type: "p", text: "Never assume that one certificate automatically satisfies every country's requirements." },
    {
      type: "h2",
      id: "need-help-selecting-an-industrial-vacuum",
      text: "Need Help Selecting an Industrial Vacuum?",
    },
    {
      type: "p",
      text: "Choosing the correct vacuum for a hazardous location requires more than comparing ATEX Zones and North American Divisions.",
    },
    {
      type: "p",
      text: "PrestiVac can help evaluate the technical requirements of your industrial dust collection application.",
    },
    { type: "p", text: "When requesting equipment information, provide:" },
    {
      type: "ul",
      items: [
        "The material or dust being collected.",
        "The country where the equipment will be installed.",
        "The facility's hazardous-area classification.",
        "The applicable Zone, Division and dust group, if established.",
        "The operating conditions and collection requirements.",
        "Any available safety data sheets or engineering documentation.",
      ],
    },
    { type: "cta", links: [{ label: "Contact PrestiVac for a Technical Consultation", href: "/contact" }] },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      question: "What is the difference between ATEX and North American explosion-proof standards?",
      answer: "ATEX is a European regulatory framework for equipment and protective systems used in potentially explosive atmospheres. North American systems use hazardous-location classifications such as Class, Division and, for certain applications, Class and Zone. Both address ignition risks but have different conformity and equipment approval requirements.",
    },
    {
      question: "Is ATEX Zone 22 equivalent to Class II Division 2?",
      answer: "They describe broadly comparable combustible-dust atmosphere conditions. However, they are not interchangeable certifications or legal classifications. Equipment approval must be verified separately for each market.",
    },
    {
      question: "Is ATEX Zone 20 equivalent to Class II Division 1?",
      answer: "They are broadly comparable in terms of the frequency and duration of explosive dust atmospheres. This does not mean that ATEX Zone 20 equipment is automatically approved for Class II Division 1.",
    },
    {
      question: "What is the difference between ATEX 2D and 3D?",
      answer: "Category 2D provides a higher level of protection and is intended for dust explosive atmospheres likely to occur occasionally. Category 3D is intended for areas where explosive dust atmospheres are unlikely during normal operation or occur only infrequently and briefly.",
    },
    {
      question: "Can ATEX-certified equipment be used in the United States?",
      answer: "Not automatically. Equipment must meet the applicable US requirements and have the necessary approval for its intended hazardous location. ATEX certification alone does not establish US product approval.",
    },
    {
      question: "Can UL or CSA-certified equipment be used in Europe?",
      answer: "Not automatically. European market requirements under the applicable ATEX framework must be satisfied. North American certification does not independently establish ATEX conformity.",
    },
    {
      question: "What does the D mean in ATEX equipment markings?",
      answer: "D indicates equipment intended for dust explosive atmospheres. G indicates equipment intended for gas, vapour or mist explosive atmospheres.",
    },
    {
      question: "What does Group II mean in ATEX?",
      answer: "Equipment Group II covers equipment intended for potentially explosive atmospheres outside underground mines. It includes equipment for surface industries such as manufacturing, food processing and chemical production.",
    },
    {
      question: "Does HEPA filtration make an industrial vacuum ATEX certified?",
      answer: "No. HEPA filtration relates to particle capture. ATEX conformity involves the equipment's applicable explosion-protection requirements and conformity-assessment process.",
    },
    {
      question: "Should I choose a vacuum based on the Zone or Division alone?",
      answer: "No. The actual material, dust characteristics, equipment certification, temperature marking, configuration and operating conditions must all be considered.",
    },
  ],
  related: [
    { label: "UL 1203 explosion-proof standard", href: "/hazardous-locations/ul-1203" },
    { label: "Class II Division 2 requirements", href: "/hazardous-locations/class-ii-division-2" },
    { label: "Dust explosion hazards", href: "/guides/dust-explosion-basics" },
    { label: "Combustible metal dust risks", href: "/materials/combustible-metal-dust" },
    { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
    { label: "Flour dust explosion hazards", href: "/materials/flour-dust" },
    { label: "Sulfur dust collection", href: "/materials/sulfur-dust" },
  ],
  references: [
    {
      title: "Directive 2014/34/EU (ATEX equipment directive)",
      publisher: "EUR-Lex",
      href: "https://eur-lex.europa.eu/eli/dir/2014/34/oj",
    },
    {
      title: "Directive 1999/92/EC (ATEX workplace directive)",
      publisher: "EUR-Lex",
      href: "https://eur-lex.europa.eu/eli/dir/1999/92/oj",
    },
    {
      title: "Equipment for potentially explosive atmospheres (ATEX)",
      publisher: "European Commission",
      href: "https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/equipment-potentially-explosive-atmospheres-atex_en",
    },
    {
      title: "29 CFR 1910.307 — Hazardous (classified) locations",
      publisher: "OSHA",
      href: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.307",
    },
  ],
};

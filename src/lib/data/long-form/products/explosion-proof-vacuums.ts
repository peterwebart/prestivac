import type { LongFormContent } from "@/lib/content/long-form";

/**
 * Explosion-Proof Industrial Vacuums for Hazardous Locations
 *
 * Source: PrestiVac USA content production document (C-04), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const EXPLOSION_PROOF_VACUUMS_LONG_FORM: LongFormContent = {
  seo: {
    title: "Explosion-Proof Industrial Vacuums | PrestiVac",
    description: "Explore industrial vacuum solutions for hazardous locations and combustible-dust applications. Compare equipment requirements and request a technical consultation.",
  },
  h1: "Explosion-Proof Industrial Vacuums for Hazardous Locations",
  intro: "Industrial vacuum systems for facilities handling combustible dust, hazardous materials and demanding industrial processes.",
  heroCtas: [
    { label: "Request a Technical Quote", href: "/get-a-quote" },
    { label: "Explore Vacuum Models", href: "#models" },
  ],
  blocks: [
    {
      type: "p",
      text: "PrestiVac manufactures industrial vacuum systems with configurations designed for hazardous-location applications. Our range includes electric and air-operated equipment, HEPA filtration options, stainless steel construction and specialized collection configurations.",
    },
    {
      type: "p",
      text: "The right vacuum depends on the material being collected, the facility's hazardous-area classification and the exact equipment configuration. Our team helps identify the appropriate model and provides the technical documentation needed to evaluate its suitability.",
    },
    {
      type: "h2",
      id: "find-the-right-explosion-proof-vacuum-for-your-application",
      text: "Find the Right Explosion-Proof Vacuum for Your Application",
    },
    { type: "p", text: "Start with three questions:" },
    {
      type: "ol",
      items: [
        "What material are you collecting?",
        "Where will the vacuum operate?",
        "What collection capacity and operating performance do you require?",
      ],
    },
    {
      type: "p",
      text: "PrestiVac's technical team can review your application and identify equipment options based on your requirements.",
    },
    { type: "h3", text: "What Are You Collecting?" },
    {
      type: "ul",
      items: [
        "Combustible metal dust",
        "Flour, grain and food powders",
        "Chemical and industrial powders",
        "[Plastic and polymer dust](/materials/plastic-dust)",
        "[Pharmaceutical powders](/products/pharmaceutical-vacuums)",
        "[Flammable liquids and solvents](/guides/flammable-liquid-recovery)",
        "General industrial debris",
        "Other process materials",
      ],
    },
    { type: "cta", links: [{ label: "Explore Industrial Materials", href: "/materials" }] },
    { type: "h3", text: "What Is the Hazardous-Location Classification?" },
    {
      type: "p",
      text: "Provide the classification assigned by your facility's qualified electrical or process engineering personnel.",
    },
    { type: "p", text: "Examples include:" },
    {
      type: "ul",
      items: [
        "[Class I, Division 1](/hazardous-locations/class-i-division-1)",
        "[Class I, Division 2](/hazardous-locations/class-i-division-2)",
        "[Class II, Division 1](/hazardous-locations/class-ii-division-1)",
        "[Class II, Division 2](/hazardous-locations/class-ii-division-2)",
        "[ATEX Zone 20, 21 or 22](/hazardous-locations/atex-vs-north-american)",
        "Other classified or unclassified environments",
      ],
    },
    {
      type: "p",
      text: "PrestiVac's North American certification scope varies by product line and model. We do not claim ATEX certification. The exact product documentation must be checked against the intended installation.",
    },
    {
      type: "cta",
      links: [{ label: "Read the Hazardous-Location Classification Guide", href: "/hazardous-locations" }],
    },
    {
      type: "h2",
      id: "prestivac-hazardous-location-product-lines",
      text: "PrestiVac Hazardous-Location Product Lines",
    },
    {
      type: "p",
      text: "Different industrial applications require different equipment configurations. PrestiVac offers electric and pneumatic vacuum systems with different collection, filtration and performance options.",
    },
    { type: "h3", text: "EX1 HEPA Series — Electric Industrial Vacuums" },
    {
      type: "p",
      text: "The EX1 HEPA line is covered by the North American certification scope identified under [CSA Certificate 70122393](/hazardous-locations/ul-1203).",
    },
    { type: "p", text: "The published scope includes:" },
    { type: "ul", items: ["Class I, Group D", "Class II, Groups E, F and G", "Temperature Code T3C"] },
    {
      type: "p",
      text: "The exact certified model and configuration must be confirmed before specifying equipment.",
    },
    {
      type: "p",
      text: "The EX1 family includes multiple tank capacities and collection configurations, including standard and removable collection tank options.",
    },
    { type: "p", text: "Potential selection considerations:" },
    {
      type: "ul",
      items: [
        "Electric operation.",
        "HEPA filtration configurations.",
        "Stainless steel construction.",
        "Multiple collection capacities.",
        "Specialized collection configurations.",
      ],
    },
    { type: "cta", links: [{ label: "Explore EX1 Models", href: "#ex1-models" }] },
    { type: "h3", text: "EVX EX HEPA Series — Electric Industrial Vacuums" },
    { type: "p", text: "The EVX EX HEPA line has a narrower published certification scope:" },
    { type: "ul", items: ["Class II, Division 2", "Groups F and G"] },
    {
      type: "p",
      text: "It is not listed in the published scope for Class I or Class II Group E metal dust applications.",
    },
    {
      type: "p",
      text: "The line includes different tank capacities and collection configurations. The exact model and accessories must be verified against the certification documentation.",
    },
    { type: "p", text: "Potential selection considerations:" },
    {
      type: "ul",
      items: [
        "Electric operation.",
        "HEPA filtration configurations.",
        "Stainless steel construction.",
        "Different collection capacities.",
        "Removable collection tank options on selected models.",
      ],
    },
    { type: "cta", links: [{ label: "Explore EVX Models", href: "#evx-models" }] },
    { type: "h3", text: "AVX Series — Air-Operated Industrial Vacuums" },
    {
      type: "p",
      text: "The AVX series uses compressed air to generate vacuum through a pneumatic system. These units do not use an electric motor or electrical drive components.",
    },
    {
      type: "p",
      text: "Air-operated construction may be relevant when evaluating applications where electrical equipment is a concern.",
    },
    {
      type: "p",
      text: "However, the absence of electrical components does not automatically establish suitability for every combustible-dust or hazardous-location application. Material compatibility, static control, construction, accessories and operating conditions must still be assessed.",
    },
    {
      type: "p",
      text: "AVX units are not included in the UL 1203 listing simply by virtue of their pneumatic drive.",
    },
    { type: "p", text: "Potential selection considerations:" },
    {
      type: "ul",
      items: [
        "Compressed-air operation.",
        "Different collection capacities.",
        "HEPA configurations on selected models.",
        "Stainless steel construction.",
        "Application-specific accessories.",
      ],
    },
    { type: "cta", links: [{ label: "Explore AVX Models", href: "/products/pneumatic-vacuums" }] },
    {
      type: "h2",
      id: "certification-scope-compare-before-you-specify",
      text: "Certification Scope: Compare Before You Specify",
    },
    { type: "p", text: "Certification is not identical across every PrestiVac product line." },
    {
      type: "table",
      head: ["Product line", "Published hazardous-location scope", "Important limitation"],
      rows: [
        [
          "EX1 HEPA",
          "Class I, Group D; Class II, Groups E, F and G; T3C",
          "Confirm exact model and configuration",
        ],
        [
          "EVX EX HEPA",
          "Class II, Division 2, Groups F and G",
          "No Class I or Group E coverage in the published scope",
        ],
        [
          "AVX pneumatic",
          "Not within the UL 1203 listing",
          "Pneumatic operation is not a substitute for application approval",
        ],
      ],
    },
    {
      type: "p",
      text: "The certification information above summarizes the published scope. Request the applicable certificate and model-specific documentation before purchase.",
    },
    {
      type: "callout",
      text: "**Important:** Do not assume that two models in the same family have identical approvals, accessories or performance specifications.",
    },
    { type: "h2", id: "model-selection-and-configurations", text: "Model Selection and Configurations" },
    { type: "p", text: "PrestiVac offers multiple models and configurations across its product families." },
    { type: "p", text: "Available configuration options may include:" },
    {
      type: "ul",
      items: [
        "Different collection tank capacities.",
        "[Standard and removable collection tank systems](/products/drum-vacuums).",
        "HEPA filtration options.",
        "Specialized filtration configurations.",
        "Air-operated and electric drive systems.",
        "Application-specific hoses, tools and accessories.",
      ],
    },
    { type: "h3", text: "Model comparison" },
    {
      type: "p",
      text: "The rows below are examples from the current catalogue. Capacity, airflow, vacuum and filter specifications are confirmed on each model's factory datasheet; the scope column summarizes the published certificate and must be checked against the exact configuration.",
    },
    {
      type: "table",
      head: ["Model", "Series", "Power", "Capacity", "Filtration", "Certification scope", "Datasheet"],
      rows: [
        [
          "[EX1-5 HEPA](/products/models/ex1-5-hepa)",
          "EX1",
          "Electric",
          "Confirm on datasheet",
          "HEPA",
          "Class I, Group D; Class II, Groups E, F and G; T3C",
          "[Request](/support)",
        ],
        [
          "[EX1-15 RCT](/products/models/ex1-15-rct)",
          "EX1",
          "Electric",
          "Confirm on datasheet",
          "Confirm configuration",
          "Same published EX1 line scope; confirm exact model",
          "[Request](/support)",
        ],
        [
          "[EVX-5 EX HEPA](/products/models/evx-5-ex-hepa)",
          "EVX",
          "Electric",
          "Confirm on datasheet",
          "HEPA",
          "Class II, Division 2, Groups F and G",
          "[Request](/support)",
        ],
        [
          "[AVX-5 EX](/products/models/avx-5-ex)",
          "AVX",
          "Compressed air",
          "Confirm on datasheet",
          "Confirm configuration",
          "Not within the UL 1203 listing",
          "[Request](/support)",
        ],
      ],
    },
    { type: "h3", text: "What Does the Model Designation Mean?" },
    {
      type: "p",
      text: "Model suffixes identify configuration differences. They should not be interpreted as certification claims without checking the corresponding product documentation.",
    },
    { type: "p", text: "Examples include:" },
    {
      type: "ul",
      items: [
        "**HEPA:** Filtration configuration.",
        "**RCT:** [Removable Collection Tank](/glossary#removable-collection-tank).",
        "**MR:** Configuration designation; confirm the model datasheet.",
        "**IS:** Configuration designation; do not assume it means [intrinsically safe certification](/hazardous-locations/intrinsically-safe-vacuums).",
        "**EX:** Explosion-proof construction designation; verify the exact certification scope separately.",
      ],
    },
    {
      type: "p",
      text: "The exact meaning and specification of each configuration must be confirmed against the factory datasheet.",
    },
    {
      type: "h2",
      id: "what-should-you-consider-when-selecting-an-explosion-proof-vacuu",
      text: "What Should You Consider When Selecting an Explosion-Proof Vacuum?",
    },
    { type: "h3", text: "1. Material Characteristics" },
    { type: "p", text: "The material determines important aspects of vacuum selection." },
    { type: "p", text: "Consider:" },
    {
      type: "ul",
      items: [
        "Chemical composition.",
        "Particle size and physical characteristics.",
        "Combustibility and reactivity.",
        "Moisture sensitivity.",
        "[Potential electrostatic concerns](/guides/esd-anti-static-vacuums).",
        "Required collection and disposal method.",
      ],
    },
    {
      type: "p",
      text: "A vacuum suitable for flour dust cannot automatically be assumed suitable for aluminum or other combustible metal powders.",
    },
    { type: "h3", text: "2. Hazardous-Area Classification" },
    { type: "p", text: "Identify the classification of the exact operating location." },
    {
      type: "p",
      text: "The product's certification must cover the applicable class, division or zone, material group and other relevant conditions.",
    },
    {
      type: "p",
      text: "Do not select equipment based only on the general statement that a facility handles combustible dust.",
    },
    { type: "h3", text: "3. Filtration Requirements" },
    {
      type: "p",
      text: "The filtration system should be selected according to the particle characteristics, required containment and application.",
    },
    {
      type: "p",
      text: "[HEPA filtration efficiency is a separate consideration](/products/hepa-vacuums) from hazardous-location certification.",
    },
    { type: "h3", text: "4. Collection Capacity" },
    {
      type: "p",
      text: "Choose a collection configuration appropriate for the expected material volume and cleaning frequency.",
    },
    {
      type: "p",
      text: "Available options differ by model. Request the relevant datasheet to compare exact capacities and configurations.",
    },
    { type: "h3", text: "5. Airflow and Vacuum Performance" },
    { type: "p", text: "Airflow and vacuum pressure influence performance in different applications." },
    {
      type: "p",
      text: "The appropriate balance depends on the material, hose diameter, hose length, accessories and required pickup conditions.",
    },
    {
      type: "p",
      text: "Use model-specific factory data rather than assuming that every model in a product family has identical performance.",
    },
    { type: "h3", text: "6. Electrical or Pneumatic Operation" },
    {
      type: "p",
      text: "[Electric and pneumatic systems have different operating requirements](/guides/electric-vs-pneumatic-vacuums).",
    },
    {
      type: "p",
      text: "For pneumatic equipment, consider compressed-air availability, air consumption, supply pressure and operating conditions.",
    },
    {
      type: "p",
      text: "For electric equipment, verify the motor and complete product certification against the facility classification.",
    },
    {
      type: "p",
      text: "Neither power source automatically makes a vacuum suitable for every hazardous application.",
    },
    { type: "h3", text: "7. Accessories and Complete Configuration" },
    {
      type: "p",
      text: "[Hoses, tools, filters and other accessories](/products/accessories) are part of the specified equipment configuration.",
    },
    {
      type: "p",
      text: "Substituting unapproved components may change the performance or take the equipment outside the documented configuration.",
    },
    {
      type: "h2",
      id: "industries-using-explosion-proof-industrial-vacuums",
      text: "Industries Using Explosion-Proof Industrial Vacuums",
    },
    {
      type: "p",
      text: "PrestiVac equipment is used across a range of industrial environments where material recovery and housekeeping require specialized equipment.",
    },
    { type: "p", text: "Potential applications include:" },
    {
      type: "ul",
      items: [
        "[Metalworking and foundries](/industries/metalworking).",
        "[Food and agricultural processing](/industries/food-beverage).",
        "[Chemical manufacturing](/industries/chemical).",
        "[Pharmaceutical production](/industries/pharmaceutical).",
        "[Battery manufacturing](/industries/battery).",
        "Plastics and polymer processing.",
        "Woodworking.",
        "[Aerospace and automotive manufacturing](/industries/aerospace).",
      ],
    },
    {
      type: "p",
      text: "The equipment required depends on the actual material and facility conditions, not just the industry.",
    },
    {
      type: "h2",
      id: "materials-and-dusts-we-help-facilities-evaluate",
      text: "Materials and Dusts We Help Facilities Evaluate",
    },
    { type: "p", text: "Different materials require different collection strategies." },
    { type: "p", text: "Explore our material resources:" },
    {
      type: "ul",
      items: [
        "[Combustible Metal Dust](/materials/combustible-metal-dust)",
        "[Aluminum Dust](/materials/aluminum-dust)",
        "[Zinc Dust](/materials/zinc-dust)",
        "[Nickel Dust](/materials/nickel-dust)",
        "[Flour Dust](/materials/flour-dust)",
        "[Sulfur Dust](/materials/sulfur-dust)",
        "[Concrete and Cement Dust](/materials/concrete-cement-dust)",
      ],
    },
    {
      type: "p",
      text: "These educational resources do not establish that a particular vacuum is suitable for the material. Equipment selection must be confirmed separately.",
    },
    { type: "h2", id: "why-work-directly-with-prestivac", text: "Why Work Directly with PrestiVac?" },
    {
      type: "p",
      text: "PrestiVac designs and manufactures industrial vacuum systems for demanding industrial applications.",
    },
    { type: "p", text: "Working directly with the manufacturer provides access to:" },
    {
      type: "ul",
      items: [
        "Product and configuration information.",
        "[Model-specific technical documentation](/support).",
        "Filtration and collection options.",
        "Replacement parts and accessories.",
        "Application review and equipment selection.",
        "Custom engineering discussions.",
      ],
    },
    {
      type: "p",
      text: "The objective is to identify equipment that fits the material, process, operating conditions and documented hazardous-location requirements.",
    },
    {
      type: "h2",
      id: "request-a-quote-for-an-explosion-proof-industrial-vacuum",
      text: "Request a Quote for an Explosion-Proof Industrial Vacuum",
    },
    { type: "p", text: "Tell us what you need to collect and where the equipment will operate." },
    { type: "p", text: "To help our technical team evaluate your application, include:" },
    {
      type: "ul",
      items: [
        "Material or dust name.",
        "Available safety data sheet.",
        "Hazardous-area classification.",
        "Dust group, if established.",
        "Required collection capacity.",
        "Expected operating hours.",
        "Electric or pneumatic preference.",
        "Required filtration and accessories.",
      ],
    },
    {
      type: "p",
      text: "Our team will review the information, identify possible equipment configurations and confirm which technical documents apply.",
    },
    { type: "cta", links: [{ label: "Request an Explosion-Proof Vacuum Quote", href: "/get-a-quote" }] },
    { type: "p", text: "PrestiVac — Industrial Vacuum Systems for Demanding Applications." },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [],
  related: [
    { label: "Dust explosion hazards", href: "/guides/dust-explosion-basics" },
    { label: "UL 1203 certification requirements", href: "/hazardous-locations/ul-1203" },
    { label: "Class II Division 2 vacuum requirements", href: "/hazardous-locations/class-ii-division-2" },
    { label: "ATEX vs North American classifications", href: "/hazardous-locations/atex-vs-north-american" },
    { label: "Industrial metal dust collection", href: "/materials/combustible-metal-dust" },
    { label: "Explosion-proof drum vacuums", href: "/products/drum-vacuums" },
    { label: "Model datasheets and manuals", href: "/support" },
  ],
  references: [],
};

import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Is Sulfur Flammable? Understanding Sulfur Dust Hazards
 *
 * Source: PrestiVac USA content production document (Batch 1, C-02), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const sulfurDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "sulfur-dust",
  name: "Sulfur Dust",
  groupCrumb: { label: "Chemical Dusts", anchor: "chemical-dusts" },
  studySlug: "sulfur-dust-specialty-chemical-plant",
  recommended: ["explosion-proof-vacuums", "pneumatic-vacuums", "hepa-vacuums", "accessories"],
  content: {
    seo: {
      title: "Is Sulfur Flammable? Sulfur Dust Fire & Explosion Risks",
      description: "Is sulfur flammable? Learn why fine sulfur dust can form explosive mixtures in air, how static and ignition sources add risk, and how to select a sulfur dust vacuum.",
    },
    h1: "Is Sulfur Flammable? Understanding Sulfur Dust Hazards",
    intro: "Yes. Sulfur is a combustible material, and finely dispersed sulfur dust can form an explosive mixture when mixed with air and exposed to an ignition source. Industrial sulfur handling therefore requires careful attention to dust generation, static electricity, ignition sources, housekeeping and material recovery. The appropriate industrial vacuum system must be selected according to the sulfur's physical characteristics and the hazards of the specific process.",
    blocks: [
      { type: "h2", id: "is-sulfur-dust-explosive", text: "Is Sulfur Dust Explosive?" },
      {
        type: "p",
        text: "Yes. Fine sulfur particles suspended in air can create a [combustible dust explosion hazard](/guides/dust-explosion-basics) under suitable conditions.",
      },
      {
        type: "p",
        text: "The [International Chemical Safety Card for sulfur](https://inchem.org/documents/icsc/icsc/eics1166.htm) identifies the potential for finely dispersed sulfur particles to form explosive mixtures in air. It also identifies electrostatic charge accumulation as a concern during operations such as swirling, pouring and pneumatic transport.",
      },
      {
        type: "p",
        text: "The hazard is particularly relevant to facilities that grind, mill, transfer, convey, package or recover sulfur powder.",
      },
      {
        type: "p",
        text: "The actual explosibility and ignition characteristics depend on factors such as particle size, moisture content, concentration and process conditions. A material-specific hazard assessment and appropriate testing may be necessary.",
      },
      { type: "h2", id: "why-is-sulfur-dust-dangerous", text: "Why Is Sulfur Dust Dangerous?" },
      { type: "p", text: "Sulfur presents several considerations for industrial operations." },
      { type: "h3", text: "1. Combustible Dust Formation" },
      {
        type: "p",
        text: "Handling and processing sulfur can generate fine particles that become suspended in the surrounding air.",
      },
      { type: "p", text: "Fine sulfur dust can ignite and deflagrate when the necessary conditions are present." },
      { type: "h3", text: "2. Static Electricity" },
      { type: "p", text: "Sulfur powder can accumulate electrostatic charge during handling and transfer." },
      {
        type: "p",
        text: "Insulating equipment, ungrounded containers, hoses and material transfer points can introduce additional electrostatic considerations.",
      },
      {
        type: "p",
        text: "[Grounding, bonding and conductive equipment](/guides/grounding-and-bonding) should be evaluated as part of the complete material-handling system.",
      },
      { type: "h3", text: "3. Ignition Sources" },
      {
        type: "p",
        text: "Heat, sparks, flames, friction and electrostatic discharge can present [ignition hazards](/guides/sources-of-ignition).",
      },
      {
        type: "p",
        text: "The suitability of equipment must be evaluated for the specific area and sulfur-handling application.",
      },
      { type: "h3", text: "4. Combustion Products" },
      { type: "p", text: "Sulfur combustion can produce sulfur oxides, including sulfur dioxide." },
      {
        type: "p",
        text: "Sulfur dioxide is an irritating and potentially dangerous gas. Consequently, fire prevention, emergency planning and appropriate material-handling procedures are important considerations.",
      },
      { type: "h3", text: "5. Dust Accumulation" },
      {
        type: "p",
        text: "Sulfur deposits can accumulate on machinery, floors, structural surfaces, ducts and equipment.",
      },
      {
        type: "p",
        text: "Disturbing settled dust can generate airborne particles, potentially creating additional hazards.",
      },
      { type: "h2", id: "where-is-sulfur-dust-generated", text: "Where Is Sulfur Dust Generated?" },
      { type: "p", text: "Industrial sulfur is handled in several forms, including powder, granules and prills." },
      { type: "p", text: "Fine particles can be generated during:" },
      {
        type: "ul",
        items: [
          "Sulfur grinding and milling.",
          "Powder blending.",
          "Material transfer and conveying.",
          "Bag filling and emptying.",
          "Packaging operations.",
          "Fertilizer production.",
          "Agro[chemical manufacturing](/industries/chemical).",
          "Rubber vulcanization.",
          "Chemical processing.",
          "Sulfur recovery and handling operations.",
        ],
      },
      {
        type: "p",
        text: "Even processes handling relatively coarse sulfur products should consider the fine particles generated through abrasion and material movement.",
      },
      {
        type: "h2",
        id: "how-to-collect-sulfur-dust-with-an-industrial-vacuum",
        text: "How to Collect Sulfur Dust with an Industrial Vacuum",
      },
      { type: "p", text: "Recovering sulfur dust requires more than selecting a vacuum with sufficient suction." },
      {
        type: "p",
        text: "The complete system should be evaluated for the material, application, operating environment and potential ignition sources.",
      },
      { type: "p", text: "Important selection considerations include:" },
      { type: "h3", text: "Grounding and Bonding" },
      {
        type: "p",
        text: "Evaluate electrical continuity throughout the recovery system, including the vacuum, collection container, hose and accessories where applicable.",
      },
      {
        type: "p",
        text: "Conductive components and suitable grounding arrangements may be necessary to control electrostatic charge.",
      },
      { type: "h3", text: "Vacuum Power Source" },
      {
        type: "p",
        text: "[Electric and pneumatic industrial vacuum configurations](/guides/electric-vs-pneumatic-vacuums) should be evaluated according to the [hazardous-area classification](/hazardous-locations/combustible-dust-classification) and the specific equipment design.",
      },
      {
        type: "p",
        text: "An air-operated vacuum is not automatically safe simply because it has no electric motor. The complete unit, accessories and installation still require application-specific assessment.",
      },
      { type: "h3", text: "Filtration" },
      {
        type: "p",
        text: "Select filtration based on particle size, required containment, exhaust characteristics and the intended application.",
      },
      { type: "p", text: "Filter efficiency alone does not establish combustible-dust suitability." },
      { type: "h3", text: "Collection Containers" },
      { type: "p", text: "Consider how sulfur is collected, transferred, stored and disposed of." },
      {
        type: "p",
        text: "Containers and transfer procedures should be appropriate for the material and designed to avoid uncontrolled dust release and electrostatic hazards.",
      },
      { type: "h3", text: "Accessories and Hoses" },
      {
        type: "p",
        text: "[Hoses, nozzles, collection tools and connections](/products/accessories) should be evaluated as part of the complete system.",
      },
      {
        type: "p",
        text: "A conductive hose alone does not establish that the complete vacuum assembly provides adequate static control.",
      },
      {
        type: "h2",
        id: "pneumatic-vs-electric-industrial-vacuums-for-sulfur",
        text: "Pneumatic vs Electric Industrial Vacuums for Sulfur",
      },
      {
        type: "p",
        text: "Both electric and pneumatic industrial vacuum systems may be considered for sulfur applications, subject to the actual equipment design and hazardous-area requirements.",
      },
      {
        type: "table",
        head: ["Consideration", "Electric vacuum", "Pneumatic vacuum"],
        rows: [
          ["Power source", "Electrical supply", "Compressed air"],
          [
            "Motor/electrical components",
            "Present",
            "Configuration-dependent; some designs avoid electrical components",
          ],
          ["Static control", "Requires system evaluation", "Requires system evaluation"],
          [
            "Installation",
            "Electrical requirements must be assessed",
            "Air supply and compressed-air requirements must be assessed",
          ],
          [
            "Selection",
            "Based on classification and configuration",
            "Based on classification and configuration",
          ],
        ],
      },
      { type: "p", text: "The correct choice depends on the complete system, not just the power source." },
      {
        type: "p",
        text: "PrestiVac's technical team can review the application and determine which available configurations merit consideration.",
      },
      { type: "h2", id: "industries-that-handle-sulfur-dust", text: "Industries That Handle Sulfur Dust" },
      { type: "h3", text: "Chemical Processing" },
      {
        type: "p",
        text: "Sulfur powder may be handled during chemical manufacturing, blending, storage and material transfer.",
      },
      { type: "h3", text: "Agriculture and Agrochemicals" },
      {
        type: "p",
        text: "Sulfur is used in agricultural and agrochemical products. Powder handling and packaging operations may generate fine particles.",
      },
      { type: "h3", text: "Plastics and Rubber Manufacturing" },
      {
        type: "p",
        text: "Sulfur is used in [rubber vulcanization processes](/industries/plastics-rubber). Material handling and production operations should account for dust and contamination control.",
      },
      { type: "h3", text: "Oil and Gas" },
      {
        type: "p",
        text: "Sulfur recovery, processing, storage and handling operations can involve sulfur in different physical forms.",
      },
      { type: "h3", text: "Powder Blending and Packaging" },
      {
        type: "p",
        text: "Facilities handling powdered sulfur may need dedicated material recovery and housekeeping equipment.",
      },
      {
        type: "h2",
        id: "how-to-choose-an-industrial-vacuum-for-sulfur-dust",
        text: "How to Choose an Industrial Vacuum for Sulfur Dust",
      },
      { type: "p", text: "Before specifying a sulfur dust vacuum, establish the following:" },
      {
        type: "table",
        head: ["Selection factor", "Information required"],
        rows: [
          ["Material", "Elemental sulfur or sulfur-containing mixture"],
          ["Physical form", "Powder, granules or prills"],
          ["Particle size", "Actual particle-size distribution"],
          ["Process", "Grinding, conveying, blending or packaging"],
          ["Dust characteristics", "Available test data and SDS"],
          ["Hazard classification", "Facility-specific classification"],
          ["Power source", "Electric or compressed air"],
          ["Static control", "Grounding, bonding and conductive components"],
          ["Filtration", "Required particle containment"],
          ["Collection", "Container type and transfer procedure"],
          ["Environment", "Indoor, outdoor or process enclosure"],
          ["Operation", "Intermittent or continuous duty"],
        ],
      },
      {
        type: "p",
        text: "Where appropriate, provide the current Safety Data Sheet and available dust-testing information to the engineering team.",
      },
      {
        type: "p",
        text: "Do not select equipment based solely on the fact that the material is described as sulfur.",
      },
      {
        type: "h2",
        id: "industrial-sulfur-dust-recovery-solutions",
        text: "Industrial Sulfur Dust Recovery Solutions",
      },
      {
        type: "p",
        text: "Sulfur handling applications require equipment selected around the actual material and operating environment.",
      },
      {
        type: "p",
        text: "PrestiVac can review your sulfur dust recovery requirements, discuss appropriate industrial vacuum configurations and help identify the equipment options that warrant further engineering evaluation.",
      },
      {
        type: "cta",
        links: [
          { label: "Request a Quote", href: "/get-a-quote" },
          { label: "Explore Explosion-Proof Vacuum Solutions", href: "/products/explosion-proof-vacuums" },
        ],
      },
    ],
    faqHeading: "Frequently Asked Questions About Sulfur Dust",
    faqs: [
      {
        question: "Is sulfur flammable?",
        answer: "Yes. Sulfur is combustible. Finely dispersed sulfur particles can form an explosive mixture in air when the appropriate concentration and ignition conditions are present.",
      },
      {
        question: "Is sulfur dust explosive?",
        answer: "Yes. Fine sulfur dust can form an explosible atmosphere when dispersed in air. The actual hazard depends on the dust characteristics and process conditions.",
      },
      {
        question: "Can sulfur powder catch fire?",
        answer: "Yes. Sulfur powder is combustible and can ignite when exposed to an appropriate ignition source. Handling procedures should control dust generation and potential ignition sources.",
      },
      {
        question: "Can static electricity ignite sulfur dust?",
        answer: "Electrostatic discharge is a recognized ignition consideration in sulfur powder handling. Grounding, bonding and suitable conductive equipment should be evaluated for the specific process.",
      },
      {
        question: "Does burning sulfur produce toxic gas?",
        answer: "Yes. Sulfur combustion can produce sulfur dioxide and other sulfur oxides. These gases can present serious inhalation hazards.",
      },
      {
        question: "Is sulfur prill safer than sulfur powder?",
        answer: "Prills are generally less readily dispersed than fine powder. However, handling, abrasion and transfer can generate fine sulfur particles. The dust produced by the actual process must be considered when evaluating hazards.",
      },
      {
        question: "Can an industrial vacuum collect sulfur dust?",
        answer: "An industrial vacuum may be suitable when its complete configuration has been evaluated for the sulfur material, hazardous-area classification, filtration, grounding and collection requirements.",
      },
      {
        question: "Is a pneumatic vacuum better for sulfur dust?",
        answer: "Not automatically. Pneumatic systems can eliminate certain electrical components depending on their design, but they still require evaluation of static control, mechanical ignition sources, materials, accessories and the overall hazardous-area requirements.",
      },
      {
        question: "Does HEPA filtration make a vacuum safe for sulfur dust?",
        answer: "No. HEPA filtration addresses particle capture efficiency. It does not establish that the equipment is suitable for combustible dust or a hazardous location.",
      },
      {
        question: "What information is needed to select a sulfur dust vacuum?",
        answer: "The sulfur's physical form, particle size, process, SDS, hazard assessment, area classification, filtration needs, power source and collection method should be established before equipment selection.",
      },
    ],
    related: [
      { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
      { label: "Pneumatic industrial vacuums", href: "/products/pneumatic-vacuums" },
      { label: "HEPA industrial vacuums", href: "/products/hepa-vacuums" },
      { label: "Combustible dust vacuum solutions", href: "/combustible-dust" },
      { label: "Industrial vacuum accessories", href: "/products/accessories" },
      { label: "Combustible metal dust", href: "/materials/combustible-metal-dust" },
      { label: "Carbon Black guide", href: "/materials/carbon-black" },
    ],
    references: [
      {
        title: "International Chemical Safety Card 1166: Sulfur",
        publisher: "ILO/WHO (IPCS INCHEM)",
        href: "https://inchem.org/documents/icsc/icsc/eics1166.htm",
      },
      {
        title: "Combustible Dust: An Explosion Hazard",
        publisher: "OSHA",
        href: "https://www.osha.gov/combustible-dust",
      },
    ],
  },
};

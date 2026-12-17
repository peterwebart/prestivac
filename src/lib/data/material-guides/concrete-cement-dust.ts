import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Is Cement Dust Flammable? Understanding Concrete and Cement Dust
 *
 * Source: PrestiVac USA content production document (Batch 2), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const concreteCementDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "concrete-cement-dust",
  name: "Concrete & Cement Dust",
  groupCrumb: { label: "Mining & Mineral Dusts", anchor: "mining-dusts" },
  recommended: ["hepa-vacuums", "industrial-vacuums", "central-vacuum-systems", "pneumatic-vacuums"],
  content: {
    seo: {
      title: "Is Cement Dust Flammable? Concrete Dust Hazards Explained",
      description: "Is cement dust flammable? Portland cement is noncombustible, but cement and concrete dust can pose serious health hazards. Learn about silica, dust control and industrial vacuum selection.",
    },
    h1: "Is Cement Dust Flammable? Understanding Concrete and Cement Dust",
    intro: "Portland cement is noncombustible. However, cement dust and concrete dust can still create significant workplace health hazards. Airborne dust may irritate the respiratory system, while concrete and some construction materials can contain respirable crystalline silica, which can cause serious lung disease when workers are exposed.",
    blocks: [
      {
        type: "p",
        text: "Understanding the difference between cement powder, concrete dust and silica-containing dust is essential when selecting an industrial dust collection or vacuum system.",
      },
      { type: "h2", id: "is-cement-dust-flammable", text: "Is cement dust flammable?" },
      {
        type: "p",
        text: "No. Portland cement is classified as a noncombustible solid. It does not behave like [combustible organic dusts](/guides/types-of-combustible-dust) such as flour, wood dust or sugar.",
      },
      {
        type: "p",
        text: "However, this answer applies to Portland cement itself. A dust stream generated during concrete cutting, grinding, demolition or construction may contain other materials, including aggregates, coatings, residues or contaminants.",
      },
      {
        type: "p",
        text: "Do not assume that every mixed construction dust has the same properties as pure Portland cement. Identify the materials in the dust stream and assess the actual application.",
      },
      { type: "h2", id: "is-concrete-dust-combustible", text: "Is concrete dust combustible?" },
      {
        type: "p",
        text: "Concrete dust generated from ordinary concrete is not generally treated as a combustible-dust fuel in the same way as many organic powders or certain metal dusts. [OSHA's combustible-dust guidance](/hazardous-locations/osha-combustible-dust) specifically identifies cement among materials that are not combustible in their pure chemical state.",
      },
      {
        type: "p",
        text: "Nevertheless, concrete dust can be hazardous for reasons unrelated to fire or explosion. Its particle size, silica content, composition and airborne concentration all matter.",
      },
      {
        type: "p",
        text: "If the recovered material contains other substances—such as combustible coatings, plastics, wood, chemicals or metal fines—those constituents must be evaluated separately.",
      },
      {
        type: "h2",
        id: "what-is-the-difference-between-cement-dust-and-concrete-dust",
        text: "What is the difference between cement dust and concrete dust?",
      },
      {
        type: "p",
        text: "The terms are often used interchangeably, but they do not describe exactly the same material.",
      },
      {
        type: "p",
        text: "Cement dust is generated from cement powder or cement-handling operations. Portland cement is a finely ground hydraulic binder.",
      },
      {
        type: "p",
        text: "Concrete dust is generated when hardened concrete is cut, drilled, ground, polished, demolished or otherwise disturbed. It can contain cementitious material, sand, aggregate and other constituents.",
      },
      {
        type: "p",
        text: "[Respirable crystalline silica](/materials/silica-dust) is a particularly important concern when working with concrete, mortar, masonry and other silica-containing materials. The respirable fraction consists of particles small enough to penetrate deep into the lungs.",
      },
      { type: "p", text: "The exact composition depends on the material and the process." },
      {
        type: "h2",
        id: "what-are-the-health-hazards-of-cement-and-concrete-dust",
        text: "What are the health hazards of cement and concrete dust?",
      },
      { type: "h3", text: "1. Respiratory irritation" },
      {
        type: "p",
        text: "Inhaling airborne cement or concrete dust can irritate the nose, throat and respiratory system. Repeated or substantial exposure should be controlled through appropriate workplace measures.",
      },
      { type: "h3", text: "2. Respirable crystalline silica" },
      {
        type: "p",
        text: "Concrete, mortar and many construction materials contain crystalline silica. Cutting, grinding, drilling and similar operations can release respirable silica particles.",
      },
      {
        type: "p",
        text: "Repeated exposure to respirable crystalline silica can cause silicosis and is associated with other serious health effects, including lung cancer.",
      },
      {
        type: "p",
        text: "Do not assume that every cement or concrete dust sample contains the same silica concentration. The material, aggregate and operation influence the exposure.",
      },
      { type: "h3", text: "3. Eye irritation and injury" },
      {
        type: "p",
        text: "Airborne particles can irritate or injure the eyes. Cement dust may also cause serious eye damage, particularly when exposure is substantial.",
      },
      { type: "h3", text: "4. Skin irritation and chemical burns" },
      {
        type: "p",
        text: "Cement is alkaline. Contact with wet cement or cement-containing mixtures can cause skin irritation and chemical burns. Dry cement dust can also irritate the skin, especially when trapped against the body or clothing.",
      },
      { type: "h3", text: "5. Secondary contamination" },
      {
        type: "p",
        text: "Dust can settle on floors, equipment, tools, work surfaces and clothing. Poor housekeeping can allow settled material to become airborne again when disturbed.",
      },
      {
        type: "p",
        text: "A suitable dust-control and cleanup procedure should address both airborne emissions and accumulated deposits.",
      },
      {
        type: "h2",
        id: "where-is-cement-and-concrete-dust-generated",
        text: "Where is cement and concrete dust generated?",
      },
      {
        type: "table",
        head: ["Industrial activity", "Typical dust source"],
        rows: [
          ["Cement transfer", "Powder handling, loading and unloading"],
          ["Cement batching", "Mixing and material transfer"],
          ["Concrete cutting", "Sawing and surface cutting"],
          ["Concrete grinding", "Surface preparation and finishing"],
          ["Drilling and coring", "Drilled concrete and masonry"],
          ["Demolition", "Broken concrete and masonry debris"],
          ["Concrete polishing", "Fine surface particles and residues"],
          ["Precast manufacturing", "Concrete handling and finishing"],
          ["Cement packaging", "Bag filling, transfer and cleanup"],
        ],
      },
      {
        type: "p",
        text: "The dust composition and exposure conditions vary between these operations. A vacuuming solution for settled floor dust may not be appropriate for capturing dust directly at a cutting or grinding tool.",
      },
      {
        type: "h2",
        id: "how-should-concrete-and-cement-dust-be-controlled",
        text: "How should concrete and cement dust be controlled?",
      },
      {
        type: "p",
        text: "An effective dust-control approach begins with identifying the material, understanding the operation and selecting controls appropriate to the exposure.",
      },
      { type: "p", text: "Depending on the application, controls may include:" },
      {
        type: "ul",
        items: [
          "Local exhaust ventilation at the point of dust generation.",
          "Tool-integrated dust extraction.",
          "[Appropriate industrial vacuuming for settled dust and cleanup](/products/industrial-vacuums).",
          "[Suitable filtration selected for the required particle capture](/guides/how-to-select-hepa-filtration).",
          "Work practices that minimize dust dispersion.",
          "Housekeeping procedures that prevent accumulated dust from becoming airborne.",
          "Exposure assessment and respiratory protection where required.",
        ],
      },
      {
        type: "p",
        text: "For silica-generating operations, follow the applicable occupational exposure requirements and task-specific control measures. A general-purpose vacuum should not be assumed to provide adequate silica exposure control.",
      },
      {
        type: "h2",
        id: "choosing-an-industrial-vacuum-for-concrete-and-cement-dust",
        text: "Choosing an industrial vacuum for concrete and cement dust",
      },
      {
        type: "p",
        text: "The right vacuum depends on the application. Cement powder transfer, concrete grinding, demolition cleanup and general plant housekeeping create different dust loads and operating conditions.",
      },
      {
        type: "table",
        head: ["Selection factor", "What to consider"],
        rows: [
          ["Material", "Portland cement, concrete, mortar, masonry or mixed debris"],
          [
            "Silica exposure",
            "Whether respirable crystalline silica is present and the exposure-control requirements",
          ],
          ["Particle characteristics", "Fine powder, coarse particles, aggregate or mixed debris"],
          ["Dust volume", "Continuous process generation or intermittent cleanup"],
          ["Filtration", "Filtration appropriate to particle size and exposure-control objective"],
          ["Filter cleaning", "Maintenance requirements and dust loading"],
          ["Collection capacity", "Expected recovery volume and container handling"],
          ["Application", "Source extraction, production cleanup or facility housekeeping"],
          [
            "Equipment suitability",
            "Compatibility with the operating environment and duty cycleImportant: A HEPA filter rating by itself does not prove that a vacuum meets a specific silica-control requirement or is suitable for every concrete dust application. Confirm the complete equipment configuration and its intended use.",
          ],
        ],
      },
      {
        type: "h2",
        id: "cement-dust-vacuuming-what-should-industrial-buyers-look-for",
        text: "Cement dust vacuuming: what should industrial buyers look for?",
      },
      {
        type: "p",
        text: "When evaluating an industrial vacuum for cement or concrete dust, consider the following:",
      },
      { type: "h3", text: "Fine-powder filtration" },
      {
        type: "p",
        text: "Cement powder and concrete grinding dust can contain fine particles. The filtration system should be selected according to the particle characteristics, expected dust loading and required exposure controls.",
      },
      { type: "h3", text: "Filter maintenance" },
      {
        type: "p",
        text: "Fine mineral dust can load filters quickly. Consider how the vacuum handles filter cleaning, maintenance access and dust disposal.",
      },
      { type: "h3", text: "Collection capacity" },
      {
        type: "p",
        text: "Cement and concrete residues can be heavy. The collection container should be appropriate for the expected material volume and weight.",
      },
      { type: "h3", text: "Source capture versus general cleanup" },
      {
        type: "p",
        text: "Capturing dust at the tool or transfer point is different from collecting settled material from floors and equipment. Select a system designed for the intended task.",
      },
      { type: "h3", text: "Safe dust disposal" },
      {
        type: "p",
        text: "Recovered material should be handled and disposed of according to its composition and applicable requirements. Mixed construction dust may contain additional contaminants that affect handling and disposal.",
      },
      {
        type: "h2",
        id: "industries-that-generate-cement-and-concrete-dust",
        text: "Industries that generate cement and concrete dust",
      },
      {
        type: "ul",
        items: [
          "[Cement manufacturing and packaging](/industries/construction-materials)",
          "Concrete production and precast manufacturing",
          "Construction and renovation",
          "Concrete cutting and grinding contractors",
          "Demolition and building restoration",
          "Masonry and stone fabrication",
          "Industrial maintenance",
          "Infrastructure and civil engineering",
        ],
      },
      {
        type: "h2",
        id: "need-an-industrial-vacuum-for-concrete-or-cement-dust",
        text: "Need an industrial vacuum for concrete or cement dust?",
      },
      {
        type: "p",
        text: "PrestiVac can help evaluate industrial dust recovery requirements for cement handling, concrete processing, grinding, cutting cleanup and facility maintenance.",
      },
      { type: "p", text: "When requesting a recommendation, provide:" },
      {
        type: "ul",
        items: [
          "The material being collected.",
          "The operation generating the dust.",
          "Whether crystalline silica is present or suspected.",
          "The approximate dust volume and operating duration.",
          "Whether the requirement is source extraction or general cleanup.",
        ],
      },
      {
        type: "p",
        text: "[Contact PrestiVac](/contact) to discuss an industrial vacuum solution for your concrete or cement dust application.",
      },
    ],
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        question: "Is cement dust flammable?",
        answer: "Portland cement is noncombustible. However, dust generated during construction or industrial processing may contain other materials. Evaluate mixed dust streams according to their actual composition.",
      },
      {
        question: "Is concrete dust flammable?",
        answer: "Ordinary concrete dust is not generally considered combustible in the same way as flour, wood or certain metal dusts. OSHA identifies cement among materials that are not combustible in their pure chemical state. Mixed dust must be assessed separately.",
      },
      {
        question: "Is cement combustible?",
        answer: "Portland cement is classified as a noncombustible solid. Its main workplace concerns are exposure to airborne dust and its irritating or corrosive effects on the eyes and skin.",
      },
      {
        question: "Does concrete dust contain silica?",
        answer: "Concrete commonly contains materials that include crystalline silica. Cutting, drilling or grinding can generate respirable crystalline silica. The amount varies with the material and operation.",
      },
      {
        question: "Is concrete dust dangerous to breathe?",
        answer: "It can be. Concrete dust may contain respirable crystalline silica and other fine particles. Exposure can cause serious health effects, so appropriate dust controls and exposure assessment are important.",
      },
      {
        question: "Can cement dust cause silicosis?",
        answer: "Silicosis is caused by inhalation of respirable crystalline silica. Some cement-related and concrete-processing operations can expose workers to silica-containing dust, but the silica content and exposure must be assessed for the specific material and task.",
      },
      {
        question: "Can I use a regular shop vacuum for concrete dust?",
        answer: "Do not assume a regular shop vacuum is suitable. Its filtration, sealing, filter-cleaning system and overall design may not provide the required control for fine concrete or silica-containing dust. Select equipment based on the task and applicable exposure requirements.",
      },
      {
        question: "What type of vacuum is used for cement dust?",
        answer: "Industrial vacuums with filtration and collection configurations selected for fine mineral dust may be used for appropriate cement-handling and cleanup applications. Source capture, silica exposure requirements, filter loading and recovered material volume should guide selection.",
      },
      {
        question: "Does HEPA filtration make a vacuum suitable for silica dust?",
        answer: "Not by itself. HEPA filtration is one component of a complete system. The vacuum's design, seals, airflow, filter maintenance, accessories and intended application must also be considered. Verify the equipment against the applicable requirements before use.",
      },
    ],
    related: [
      { label: "Industrial vacuum systems", href: "/products/industrial-vacuums" },
      { label: "HEPA filtration guide", href: "/guides/how-to-select-hepa-filtration" },
      { label: "HEPA vacuums", href: "/products/hepa-vacuums" },
      { label: "Construction materials industry", href: "/industries/construction-materials" },
      { label: "Silica Dust guide", href: "/materials/silica-dust" },
      { label: "Silo & Bin Cleaning guide", href: "/applications/silo-cleaning" },
      { label: "All mining & mineral dusts", href: "/materials#mining-dusts" },
    ],
    references: [
      {
        title: "NIOSH Pocket Guide to Chemical Hazards: Portland cement",
        publisher: "NIOSH",
        href: "https://www.cdc.gov/niosh/npg/npgd0521.html",
      },
      {
        title: "International Chemical Safety Card 1425: Portland cement",
        publisher: "ILO/WHO (IPCS INCHEM)",
        href: "https://www.inchem.org/documents/icsc/icsc/eics1425.htm",
      },
      {
        title: "Protecting Workers from Combustible Dust Explosion Hazards (Fact Sheet)",
        publisher: "OSHA",
        href: "https://www.osha.gov/Publications/OSHA3878.pdf",
      },
    ],
  },
};

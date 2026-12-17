import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Combustible Metal Dust: Hazards, Prevention and Industrial Vacuuming
 *
 * Source: PrestiVac USA content production document (Batch 4), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const combustibleMetalDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "combustible-metal-dust",
  name: "Combustible Metal Dust",
  groupCrumb: { label: "Metal Dusts", anchor: "metal-dusts" },
  recommended: ["explosion-proof-vacuums", "wet-dry-systems", "pneumatic-vacuums", "custom-engineered-systems"],
  content: {
    seo: {
      title: "Combustible Metal Dust: Fire, Explosion Risks & Vacuuming",
      description: "Learn how combustible metal dust creates fire and explosion hazards, which metals require assessment, and what to consider when selecting an industrial metal dust vacuum.",
    },
    h1: "Combustible Metal Dust: Hazards, Prevention and Industrial Vacuuming",
    intro: "Combustible metal dust can create serious fire, flash-fire and explosion hazards when finely divided particles become airborne and encounter an ignition source. Metals such as aluminum, magnesium, titanium, zinc and iron can present combustible-dust hazards in certain forms and conditions. The risk depends on the exact metal or alloy, particle characteristics, concentration, moisture, contaminants and processing operation.",
    blocks: [
      {
        type: "p",
        text: "Facilities that grind, polish, machine, transfer, manufacture or recover metal powders should assess the material before choosing dust collection equipment. A vacuum suitable for ordinary industrial dust is not automatically suitable for combustible metal dust.",
      },
      { type: "h2", id: "what-is-combustible-metal-dust", text: "What is combustible metal dust?" },
      {
        type: "p",
        text: "Combustible metal dust is finely divided metallic material that can ignite or burn under appropriate conditions. Depending on the metal and its physical characteristics, it may also form an explosible dust cloud.",
      },
      { type: "p", text: "Metal dust can be generated during:" },
      {
        type: "ul",
        items: [
          "Grinding and abrasive finishing.",
          "Sanding and polishing.",
          "Cutting and machining.",
          "Drilling and deburring.",
          "Metal powder production.",
          "Powder metallurgy.",
          "[Additive manufacturing](/industries/additive-manufacturing) and metal 3D printing.",
          "Metal recycling and recovery.",
          "Handling and transferring fine metal powders.",
        ],
      },
      {
        type: "p",
        text: "Metal particulate does not always look like fine household powder. Metal dust hazards can involve powders, fines, flakes, turnings, swarf, sponge and other particulate forms.",
      },
      {
        type: "p",
        text: "The exact material and process must be evaluated rather than relying on appearance alone.",
      },
      {
        type: "h2",
        id: "which-metals-can-create-combustible-dust-hazards",
        text: "Which metals can create combustible dust hazards?",
      },
      {
        type: "p",
        text: "Several metals can present combustible-dust hazards when processed into suitable particulate forms.",
      },
      {
        type: "table",
        head: ["Metal or material", "Potential industrial applications"],
        rows: [
          [
            "[Aluminum](/materials/aluminum-dust)",
            "Machining, grinding, polishing, powder production and additive manufacturing",
          ],
          ["[Magnesium](/materials/magnesium-dust)", "Alloy processing, machining and powder handling"],
          [
            "[Titanium](/materials/titanium-dust)",
            "[Aerospace manufacturing](/industries/aerospace), machining and additive manufacturing",
          ],
          ["[Zinc](/materials/zinc-dust)", "Powder production, metal processing and recovery"],
          ["[Iron](/materials/iron-dust)", "Grinding, machining, powder metallurgy and recycling"],
          ["[Chromium](/materials/chromium-dust)", "Metal processing and powder handling"],
          ["[Nickel](/materials/nickel-dust)", "Alloy processing, powder metallurgy and machining"],
          ["[Zirconium](/materials/zirconium-dust)", "Specialty metal processing and powder applications"],
          ["Tantalum", "Specialty manufacturing and powder metallurgy"],
          ["Niobium", "Alloy production and powder processing"],
        ],
      },
      {
        type: "p",
        text: "This is an indicative list, not a statement that every grade, particle size or compound of these elements has identical combustible properties.",
      },
      {
        type: "p",
        text: "Metal oxides, alloys, coatings and mixed-material dusts can behave differently from the corresponding elemental metal. Review the exact SDS and obtain material-specific testing or qualified assessment where necessary.",
      },
      { type: "h2", id: "why-can-metal-dust-explode", text: "Why can metal dust explode?" },
      {
        type: "p",
        text: "A combustible-dust explosion can occur when five conditions come together. These are commonly described as the [dust explosion pentagon](/guides/dust-explosion-basics):",
      },
      {
        type: "ol",
        items: [
          "**Fuel:** Combustible metal dust.",
          "**Oxygen:** An oxidizing atmosphere.",
          "**Ignition source:** Sufficient heat, spark or other ignition energy.",
          "**Dispersion:** Dust suspended in air at an appropriate concentration.",
          "**Confinement:** An enclosed or partially enclosed space in which pressure can develop.",
        ],
      },
      {
        type: "p",
        text: "The presence of metal dust alone does not mean an explosion will occur. However, processing equipment, collection systems, ducts, enclosed spaces and buildings can create conditions that need to be evaluated.",
      },
      {
        type: "p",
        text: "A fire or deflagration can also disturb accumulated dust. This may create additional airborne dust and increase the consequences of an incident.",
      },
      {
        type: "h2",
        id: "why-are-metal-dust-fires-especially-challenging",
        text: "Why are metal dust fires especially challenging?",
      },
      {
        type: "p",
        text: "Metal dust fires can behave differently from fires involving ordinary combustible materials.",
      },
      { type: "p", text: "Depending on the metal, particulate form and conditions:" },
      {
        type: "ul",
        items: [
          "Some metal dusts can ignite with relatively low energy.",
          "Certain metal fires can reach extremely high temperatures.",
          "Some metals react with water or moisture and release flammable hydrogen gas.",
          "Burning metal may produce hazardous metal oxides.",
          "Certain metal fires require specialized extinguishing agents and response procedures.",
        ],
      },
      {
        type: "p",
        text: "For these reasons, metal dust hazards should not be addressed using generic combustible-dust assumptions alone.",
      },
      {
        type: "p",
        text: "Emergency response and fire-control procedures must be developed for the specific metal and facility. Never assume that water or an ordinary fire extinguisher is appropriate for a metal fire.",
      },
      {
        type: "h2",
        id: "what-is-the-difference-between-metal-dust-and-metal-powder",
        text: "What is the difference between metal dust and metal powder?",
      },
      {
        type: "p",
        text: "The terms are often used interchangeably in industrial settings, but the material's physical characteristics are more important than the label.",
      },
      {
        type: "p",
        text: "Metal powder commonly refers to deliberately manufactured particulate used in production, coatings, metallurgy or additive manufacturing.",
      },
      {
        type: "p",
        text: "Metal dust often describes particulate generated during grinding, machining, polishing, cutting and other processing operations.",
      },
      {
        type: "p",
        text: "Metal fines are smaller particles that may be generated or separated during manufacturing and material recovery.",
      },
      {
        type: "p",
        text: "Metal swarf and turnings are machining residues that can vary in size, shape and surface area.",
      },
      {
        type: "p",
        text: "All of these forms should be assessed according to their actual properties. Larger particles are not automatically free of risk: handling can create finer particles, and some materials can present hazards in forms beyond conventional fine dust.",
      },
      { type: "h2", id: "what-makes-metal-dust-more-hazardous", text: "What makes metal dust more hazardous?" },
      { type: "p", text: "Several factors influence the fire and explosion behavior of metal particulate." },
      { type: "h3", text: "Particle size and distribution" },
      {
        type: "p",
        text: "Particle size can significantly influence combustion behavior. Finer particles generally have greater surface area relative to their mass and may react more rapidly.",
      },
      {
        type: "p",
        text: "The particle-size distribution should be established for the material and process rather than estimated visually.",
      },
      { type: "h3", text: "Metal composition and alloying elements" },
      {
        type: "p",
        text: "Pure metals, alloys, coated particles and mixed metal dusts can have different properties.",
      },
      {
        type: "p",
        text: "For example, aluminum alloy dust should not automatically be assigned the same characteristics as pure aluminum powder. Contaminants and process residues may also change the hazard profile.",
      },
      { type: "h3", text: "Moisture and chemical reactivity" },
      {
        type: "p",
        text: "Some metal powders react with water or moisture and release hydrogen. Others may have different moisture-related hazards.",
      },
      {
        type: "p",
        text: "Moisture compatibility must be assessed for the exact material before selecting a collection or housekeeping method.",
      },
      { type: "h3", text: "Dust concentration and dispersion" },
      {
        type: "p",
        text: "The amount of dust suspended in air and the conditions that allow it to disperse can affect the potential for ignition and deflagration.",
      },
      { type: "h3", text: "Ignition sources" },
      {
        type: "p",
        text: "Potential ignition sources vary by operation and may include hot surfaces, mechanical sparks, friction, electrical equipment and other sources of sufficient energy.",
      },
      {
        type: "p",
        text: "A qualified combustible-dust assessment should identify relevant ignition sources and evaluate the overall process.",
      },
      {
        type: "h2",
        id: "where-is-combustible-metal-dust-generated",
        text: "Where is combustible metal dust generated?",
      },
      {
        type: "table",
        head: ["Industry or process", "Typical metal dust source"],
        rows: [
          ["Aerospace manufacturing", "Titanium and aluminum alloy machining"],
          ["[Automotive manufacturing](/industries/automotive)", "Aluminum, magnesium and steel processing"],
          ["Metal fabrication", "Grinding, cutting, sanding and polishing"],
          ["Additive manufacturing", "Fine metal powders and process residues"],
          ["Powder metallurgy", "Handling and processing of metal powders"],
          ["[Foundries](/industries/foundry)", "Metal processing and finishing residues"],
          ["[Battery manufacturing](/industries/battery)", "Metal-bearing powders and production residues"],
          ["Metal recycling", "Mixed metal fines and recovered particulate"],
          ["Specialty alloy production", "Nickel, chromium, niobium and other metal powders"],
          ["Industrial maintenance", "Grinding, surface preparation and equipment cleanup"],
        ],
      },
      {
        type: "p",
        text: "The dust produced by each process may have different properties. A dust assessment should identify the actual material, not just the industry or machine type.",
      },
      {
        type: "h2",
        id: "how-should-combustible-metal-dust-be-controlled",
        text: "How should combustible metal dust be controlled?",
      },
      {
        type: "p",
        text: "A combustible metal dust control program should be based on a documented assessment of the material, process and facility.",
      },
      { type: "p", text: "Depending on the application, controls may include:" },
      {
        type: "ul",
        items: [
          "Reducing dust generation at the source.",
          "Capturing particulate through appropriately designed local exhaust ventilation.",
          "Evaluating equipment and collection systems for the specific metal dust.",
          "Controlling potential ignition sources.",
          "Preventing unsafe dust accumulation.",
          "Establishing material-specific housekeeping procedures.",
          "Providing appropriate fire protection and emergency response planning.",
          "Training personnel on the hazards of the metal being handled.",
        ],
      },
      {
        type: "p",
        text: "Metal dust housekeeping is particularly important because settled particulate can become airborne when disturbed.",
      },
      {
        type: "p",
        text: "Do not use compressed air or uncontrolled cleaning methods that disperse combustible dust unless a qualified assessment and approved procedure specifically permit the method.",
      },
      {
        type: "h2",
        id: "industrial-vacuuming-for-combustible-metal-dust",
        text: "Industrial vacuuming for combustible metal dust",
      },
      {
        type: "p",
        text: "Industrial vacuuming can be part of a metal dust management program, but selecting the correct equipment is critical.",
      },
      {
        type: "p",
        text: "A standard industrial vacuum should not be assumed suitable for combustible metal dust. The complete vacuum system must be evaluated for the specific material and application.",
      },
      { type: "p", text: "Important considerations include:" },
      { type: "h3", text: "1. Exact material identification" },
      {
        type: "p",
        text: "Confirm whether the dust is aluminum, magnesium, titanium, zinc, iron, nickel, another metal or a mixed material.",
      },
      {
        type: "p",
        text: "Obtain the current SDS and identify the exact grade, alloy, coating and relevant contaminants.",
      },
      { type: "h3", text: "2. Combustible-dust characteristics" },
      {
        type: "p",
        text: "Determine whether material-specific testing is available and whether additional testing or a qualified hazard assessment is needed.",
      },
      {
        type: "p",
        text: "Relevant characteristics may include particle size distribution, explosibility, ignition sensitivity, moisture sensitivity and other material properties.",
      },
      { type: "h3", text: "3. Vacuum construction and ignition control" },
      { type: "p", text: "Evaluate the entire equipment configuration, including:" },
      {
        type: "ul",
        items: [
          "Electrical components and motor arrangement.",
          "Mechanical components and potential ignition sources.",
          "Conductive or static-dissipative components.",
          "[Grounding and bonding provisions](/guides/grounding-and-bonding).",
          "Airflow path and collection arrangement.",
          "Filter and container configuration.",
          "Any required explosion protection or isolation measures.",
        ],
      },
      {
        type: "p",
        text: "No single feature, such as a pneumatic motor or grounding cable, establishes that the complete vacuum is suitable for a particular combustible metal dust.",
      },
      { type: "h3", text: "4. Filtration and containment" },
      { type: "p", text: "Filtration must be selected for the actual particulate and application." },
      {
        type: "p",
        text: "A HEPA filter rating alone does not establish suitability for combustible metal dust. The complete system's design, seals, collection method, maintenance procedure and material compatibility must be considered.",
      },
      { type: "h3", text: "5. Collection and disposal" },
      {
        type: "p",
        text: "The collection container and recovered material handling process must be appropriate for the metal and its chemical characteristics.",
      },
      {
        type: "p",
        text: "Some metal powders have moisture-reactivity or other special handling requirements. Do not assume that conventional dust disposal procedures are suitable.",
      },
      { type: "h3", text: "6. Maintenance and filter servicing" },
      {
        type: "p",
        text: "Filter cleaning, container emptying and equipment maintenance can expose workers to concentrated metal dust.",
      },
      {
        type: "p",
        text: "These activities should be addressed in the facility's approved procedures and equipment documentation.",
      },
      {
        type: "h2",
        id: "pneumatic-vs-electric-industrial-vacuums-for-metal-dust",
        text: "Pneumatic vs. electric industrial vacuums for metal dust",
      },
      {
        type: "p",
        text: "[A pneumatic vacuum may be worth evaluating](/guides/electric-vs-pneumatic-vacuums) for certain industrial applications, but it is not automatically safe for combustible metal dust.",
      },
      {
        type: "table",
        head: ["Consideration", "Pneumatic vacuum", "Electric vacuum"],
        rows: [
          ["Power source", "Compressed air", "Electrical supply"],
          [
            "Motor-related considerations",
            "No conventional electric motor may be present",
            "Electrical motor and associated components require evaluation",
          ],
          [
            "Other ignition sources",
            "Mechanical, static, hot surfaces and process-related sources still require assessment",
            "Electrical and mechanical sources require assessment",
          ],
          ["Grounding and bonding", "Still requires evaluation", "Still requires evaluation"],
          [
            "Metal dust suitability",
            "Must be established for the complete configuration",
            "Must be established for the complete configuration",
          ],
          [
            "Certification",
            "Must match the actual equipment and application",
            "Must match the actual equipment and application",
          ],
        ],
      },
      {
        type: "p",
        text: "The choice of power source is only one part of the assessment. The entire system must be appropriate for the identified material and operating environment.",
      },
      {
        type: "h2",
        id: "which-industrial-vacuum-is-right-for-combustible-metal-dust",
        text: "Which industrial vacuum is right for combustible metal dust?",
      },
      { type: "p", text: "There is no universal vacuum suitable for every combustible metal." },
      {
        type: "p",
        text: "The correct equipment depends on the exact metal, particle characteristics, process conditions and required protection measures.",
      },
      {
        type: "table",
        head: ["Application factor", "Information to establish"],
        rows: [
          ["Metal type", "Exact metal, alloy, compound or mixture"],
          ["Particle form", "Powder, fines, dust, flakes, swarf or turnings"],
          ["Particle size", "Measured size distribution where available"],
          ["Fire and explosion properties", "Material-specific test data or qualified assessment"],
          ["Moisture sensitivity", "Whether contact with moisture can create additional hazards"],
          ["Dust generation", "Grinding, machining, polishing, powder handling or recovery"],
          ["Filtration", "Required filtration and containment for the application"],
          ["Collection method", "Settled-dust recovery, process extraction or material transfer"],
          ["Equipment requirements", "Electrical, mechanical, grounding and protection measures"],
          ["Waste handling", "Approved storage, handling and disposal procedures"],
        ],
      },
      {
        type: "p",
        text: "PrestiVac can help evaluate the industrial vacuum requirements once the actual material and process are identified.",
      },
      { type: "h2", id: "standards-and-regulatory-considerations", text: "Standards and regulatory considerations" },
      {
        type: "p",
        text: "Combustible metal dust is addressed by technical guidance and standards that consider the specific hazards of metal processing and particulate handling.",
      },
      {
        type: "p",
        text: "In the United States, [NFPA 660 (2025 edition)](/hazardous-locations/nfpa-660) consolidates several previous combustible-dust standards, including [NFPA 484](/hazardous-locations/nfpa-484), the former standalone Standard for Combustible Metals.",
      },
      {
        type: "p",
        text: "NFPA 484's standalone 2022 edition remains relevant as historical standard content, but NFPA identifies NFPA 660 as the consolidated standard. Do not present NFPA 484 as the current separate consolidated standard.",
      },
      {
        type: "p",
        text: "[OSHA provides guidance on combustible-dust hazards](/hazardous-locations/osha-combustible-dust), including metal dust, while Canadian employers must also consider the applicable federal, provincial and territorial occupational health and safety requirements.",
      },
      {
        type: "p",
        text: "The correct requirements depend on the jurisdiction, material, facility and operation. A general reference to a standard does not establish that a particular vacuum is certified, listed or compliant with it.",
      },
      {
        type: "h2",
        id: "industries-that-may-require-combustible-metal-dust-collection",
        text: "Industries that may require combustible metal dust collection",
      },
      {
        type: "ul",
        items: [
          "Aerospace and aviation manufacturing",
          "Automotive and transportation manufacturing",
          "Metal fabrication and machining",
          "Additive manufacturing and 3D printing",
          "Powder metallurgy",
          "Metal recycling",
          "Foundries and casting operations",
          "Specialty alloy manufacturing",
          "Battery and advanced materials production",
          "Industrial maintenance and finishing",
        ],
      },
      {
        type: "h2",
        id: "need-an-industrial-vacuum-for-combustible-metal-dust",
        text: "Need an industrial vacuum for combustible metal dust?",
      },
      {
        type: "p",
        text: "Combustible metal dust applications require more than a standard vacuum specification. The metal, particle characteristics, process and equipment configuration must all be evaluated.",
      },
      { type: "p", text: "PrestiVac can help assess your industrial dust recovery requirements." },
      { type: "p", text: "When contacting PrestiVac, provide:" },
      {
        type: "ul",
        items: [
          "Exact metal or alloy name and grade.",
          "Current Safety Data Sheet.",
          "Process generating the dust.",
          "Particle size or available test results.",
          "Expected dust volume and operating duration.",
          "Whether the requirement is source extraction or settled-dust recovery.",
          "Any known moisture-reactivity or combustible-dust assessment.",
        ],
      },
      {
        type: "p",
        text: "[Contact PrestiVac](/contact) to discuss your combustible metal dust collection application.",
      },
    ],
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        question: "What is combustible metal dust?",
        answer: "Combustible metal dust is metallic particulate that can ignite or burn under appropriate conditions. Certain metal dusts can also form explosible mixtures when dispersed in air. The exact hazard depends on the metal, particle characteristics and operating conditions.",
      },
      {
        question: "Which metals can cause dust explosions?",
        answer: "Metals identified in combustible-dust guidance include aluminum, magnesium, titanium, zinc, iron, chromium, nickel, niobium, tantalum and zirconium. The hazard is material- and process-specific; not every form or compound of these metals has identical properties.",
      },
      {
        question: "Can aluminum dust explode?",
        answer: "Yes. Fine aluminum dust can form explosible mixtures with air under appropriate conditions. Aluminum dust hazards require specific evaluation and controls.",
      },
      {
        question: "Is magnesium dust dangerous?",
        answer: "Yes. Magnesium dust can present significant fire and explosion hazards. Some magnesium materials can also react with moisture. Its handling and collection requirements must be established for the exact material.",
      },
      {
        question: "Can titanium dust catch fire?",
        answer: "Certain titanium dusts and powders can ignite and present serious fire and explosion hazards. The exact material characteristics and process conditions must be evaluated.",
      },
      {
        question: "Can metal dust react with water?",
        answer: "Some metal dusts react with water or moisture and release hydrogen gas. Hydrogen is flammable. The reaction and associated risks depend on the metal and its physical and chemical characteristics.",
      },
      {
        question: "Can I use a regular industrial vacuum for metal dust?",
        answer: "Do not assume a standard industrial vacuum is suitable. The entire equipment configuration must be assessed for the specific metal dust, including ignition control, filtration, collection, maintenance and any required protection measures.",
      },
      {
        question: "Is a pneumatic vacuum safe for combustible metal dust?",
        answer: "Not automatically. A pneumatic power source may remove some electrical motor-related considerations, but it does not eliminate other possible ignition sources or the hazards associated with collecting combustible metal dust. The complete system must be evaluated.",
      },
      {
        question: "Does HEPA filtration make a vacuum safe for metal dust?",
        answer: "No. HEPA filtration addresses particle capture performance; it does not independently establish combustible-dust suitability. Equipment construction, collection design, ignition control, maintenance and material compatibility must also be evaluated.",
      },
      {
        question: "What information is needed to select a metal dust vacuum?",
        answer: "Start with the exact metal or alloy, current SDS, particle characteristics, process description, available combustible-dust test data, expected recovery volume and the intended collection task.",
      },
      {
        question: "What is the difference between NFPA 484 and NFPA 660?",
        answer: "NFPA 484 was the standalone Standard for Combustible Metals. Its content was consolidated into NFPA 660, the Standard for Combustible Dusts and Particulate Solids. NFPA identifies the 2025 edition of NFPA 660 as the current edition.",
      },
    ],
    related: [
      { label: "Zinc dust hazards", href: "/materials/zinc-dust" },
      { label: "Nickel dust hazards", href: "/materials/nickel-dust" },
      { label: "Brass and bronze dust", href: "/materials/brass-bronze-dust" },
      { label: "Sulfur dust hazards", href: "/materials/sulfur-dust" },
      { label: "Flour dust explosion risks", href: "/materials/flour-dust" },
      { label: "Industrial explosion-proof vacuums", href: "/products/explosion-proof-vacuums" },
      { label: "Request an industrial vacuum recommendation", href: "/get-a-quote" },
    ],
    references: [
      {
        title: "Combustible Dust: An Explosion Hazard",
        publisher: "OSHA",
        href: "https://www.osha.gov/combustible-dust",
      },
      {
        title: "OSHA Technical Manual, Section IV, Chapter 6: Combustible Dusts",
        publisher: "OSHA",
        href: "https://www.osha.gov/enforcement/directives/ted-01-00-015-7",
      },
      {
        title: "NFPA 660: Standard for Combustible Dusts and Particulate Solids",
        publisher: "NFPA",
        href: "https://www.nfpa.org/660",
      },
    ],
  },
};

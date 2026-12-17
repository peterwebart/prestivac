import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Is Zinc Flammable? Understanding Zinc Dust and Powder Hazards
 *
 * Source: PrestiVac USA content production document (Batch 3), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const zincDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "zinc-dust",
  name: "Zinc Dust",
  groupCrumb: { label: "Metal Dusts", anchor: "metal-dusts" },
  recommended: ["explosion-proof-vacuums", "hepa-vacuums", "industrial-vacuums", "pneumatic-vacuums"],
  content: {
    seo: {
      title: "Is Zinc Flammable? Zinc Dust Fire & Explosion Hazards",
      description: "Is zinc flammable? Learn why fine zinc powder can ignite, create explosive dust-air mixtures and react with moisture, plus considerations for industrial zinc dust recovery.",
    },
    h1: "Is Zinc Flammable? Understanding Zinc Dust and Powder Hazards",
    intro: "Yes. Fine zinc powder and zinc dust can present serious fire and explosion hazards. Although bulk zinc metal is relatively stable under ordinary conditions, finely divided zinc can ignite in air, form explosive dust-air mixtures and react with moisture to release flammable hydrogen gas. The actual risk depends on particle size, form, surface condition, concentration and handling conditions.",
    blocks: [
      {
        type: "p",
        text: "Industrial facilities that manufacture, process, transfer or recover zinc powder should identify the exact material and use controls designed for [combustible metal dust](/materials/combustible-metal-dust).",
      },
      { type: "h2", id: "is-zinc-flammable", text: "Is zinc flammable?" },
      {
        type: "p",
        text: "Yes. Zinc in finely divided forms, including certain zinc powders and dusts, can be flammable and may present an explosion hazard.",
      },
      {
        type: "p",
        text: "The distinction between bulk zinc and fine zinc particles is important. A solid piece of zinc does not behave like a cloud of suspended zinc powder. Fine particles have a much greater exposed surface area relative to their mass, which can increase their reactivity.",
      },
      {
        type: "p",
        text: "The US [Occupational Safety and Health Administration (OSHA)](/hazardous-locations/osha-combustible-dust) identifies zinc among the metals that can be explosible in dust form under suitable conditions.",
      },
      {
        type: "p",
        text: "Do not assume that zinc is safe to handle as ordinary metal scrap simply because bulk zinc does not readily ignite under normal conditions.",
      },
      { type: "h2", id: "can-zinc-dust-explode", text: "Can zinc dust explode?" },
      {
        type: "p",
        text: "Yes. Certain zinc dusts and powders can form explosive mixtures when dispersed in air at an appropriate concentration and exposed to an effective ignition source.",
      },
      {
        type: "p",
        text: "[A dust explosion requires several conditions](/guides/dust-explosion-basics) to come together:",
      },
      {
        type: "ul",
        items: [
          "Combustible dust.",
          "Oxygen or another oxidizing atmosphere.",
          "Dispersion of dust.",
          "An ignition source.",
          "Confinement or conditions that allow pressure to develop.",
        ],
      },
      {
        type: "p",
        text: "A dust cloud is not required for all fire hazards. Accumulated zinc dust can also present a fire risk, and a primary event can disturb settled deposits and create additional hazards.",
      },
      {
        type: "p",
        text: "The explosion characteristics of a specific zinc powder should not be guessed from its name alone. Particle size, shape, moisture, coatings, purity and processing history can affect its behavior.",
      },
      {
        type: "h2",
        id: "why-is-zinc-powder-more-reactive-than-bulk-zinc",
        text: "Why is zinc powder more reactive than bulk zinc?",
      },
      {
        type: "p",
        text: "Fine zinc particles have a much larger exposed surface area relative to their mass than a solid zinc object.",
      },
      {
        type: "p",
        text: "This can make zinc powder more reactive under certain conditions. Its behavior also depends on the particle characteristics and the surrounding environment.",
      },
      { type: "p", text: "The following distinctions matter:" },
      {
        type: "table",
        head: ["Material form", "Important consideration"],
        rows: [
          ["Bulk zinc metal", "Generally more stable under ordinary handling conditions"],
          ["Zinc powder", "Can present significant fire and explosion hazards"],
          ["Fine zinc dust", "May form combustible or explosive dust-air mixtures"],
          ["Zinc oxide", "A different chemical substance with a different hazard profile"],
          ["Zinc-containing mixed dust", "Must be assessed according to all constituents"],
        ],
      },
      {
        type: "p",
        text: "Do not use zinc oxide safety information as a substitute for zinc metal powder or zinc dust information.",
      },
      {
        type: "h2",
        id: "what-happens-when-zinc-dust-contacts-water-or-moisture",
        text: "What happens when zinc dust contacts water or moisture?",
      },
      {
        type: "p",
        text: "Certain zinc powders and dusts can react with water or damp air and release hydrogen gas.",
      },
      {
        type: "p",
        text: "Hydrogen is flammable and can form explosive mixtures with air. Depending on the material and conditions, the heat generated by the reaction may contribute to ignition.",
      },
      {
        type: "p",
        text: "This is one reason why moisture exposure is an important consideration when evaluating zinc powder handling and storage.",
      },
      {
        type: "p",
        text: "Do not apply ordinary wet-cleaning assumptions to zinc dust. Follow the material-specific SDS, the facility's approved procedures and the advice of qualified fire-protection and safety professionals.",
      },
      { type: "h2", id: "where-is-zinc-dust-generated", text: "Where is zinc dust generated?" },
      { type: "p", text: "Zinc dust and powder may be generated or handled in several industrial processes:" },
      {
        type: "table",
        head: ["Operation", "Potential material"],
        rows: [
          ["Zinc powder production", "Fine metallic zinc powder"],
          ["Metal grinding", "Zinc-containing fines and particulate"],
          ["Zinc coating and finishing", "Zinc-bearing process residues"],
          ["Galvanizing operations", "Zinc-containing ash, residues and particulate"],
          ["Metal recycling", "Mixed zinc-bearing dust and fines"],
          ["Powder metallurgy", "Controlled zinc powder and metal blends"],
          ["Chemical manufacturing", "Zinc powder used as a process material"],
          ["Industrial material transfer", "Spilled or accumulated zinc powder"],
        ],
      },
      {
        type: "p",
        text: "These applications do not necessarily produce the same material. For example, zinc oxide fume generated by heating zinc is not the same as metallic zinc powder.",
      },
      {
        type: "h2",
        id: "is-zinc-oxide-dust-the-same-as-zinc-dust",
        text: "Is zinc oxide dust the same as zinc dust?",
      },
      { type: "p", text: "No." },
      { type: "p", text: "Zinc metal powder and zinc oxide are chemically different materials." },
      {
        type: "p",
        text: "Zinc oxide can be produced when zinc is heated or burned. [NIOSH describes zinc oxide as a noncombustible solid](https://www.cdc.gov/niosh/npg/npgd0675.html) and identifies inhalation of zinc oxide fumes as a potential cause of metal fume fever.",
      },
      { type: "p", text: "Metallic zinc powder, by contrast, can present fire and explosion hazards." },
      {
        type: "p",
        text: "This distinction is especially important in facilities where zinc is heated, melted, welded, processed or recovered. A dust collection system must be evaluated for the actual material being collected, not simply the word \"zinc.\"",
      },
      { type: "h2", id: "what-are-the-hazards-of-zinc-dust", text: "What are the hazards of zinc dust?" },
      { type: "h3", text: "1. Fire and explosion" },
      {
        type: "p",
        text: "Fine zinc powder can ignite and may form explosive mixtures with air. The potential hazard depends on the dust characteristics and operating conditions.",
      },
      { type: "h3", text: "2. Hydrogen generation" },
      {
        type: "p",
        text: "Zinc powder can react with water or damp air and release hydrogen gas. Hydrogen accumulation can create an additional fire and explosion hazard.",
      },
      { type: "h3", text: "3. Inhalation exposure" },
      {
        type: "p",
        text: "Airborne zinc-containing particulate can create respiratory exposure concerns. The specific effects depend on the chemical form and the exposure conditions.",
      },
      { type: "h3", text: "4. Zinc oxide fumes" },
      {
        type: "p",
        text: "Heating or burning zinc can generate zinc oxide fumes. Inhalation of these fumes can cause metal fume fever, which may include fever, chills, muscle aches, nausea, cough and other flu-like symptoms.",
      },
      { type: "h3", text: "5. Contamination and secondary dust" },
      {
        type: "p",
        text: "Deposits on floors, equipment, beams and other surfaces may become airborne when disturbed. Accumulated dust should be addressed through a facility-specific housekeeping and hazard-control program.",
      },
      { type: "h2", id: "how-should-zinc-dust-be-collected", text: "How should zinc dust be collected?" },
      {
        type: "p",
        text: "Zinc powder should not be approached as ordinary housekeeping dust. The collection method must be based on the material's fire and explosion characteristics, the process generating the dust and the facility's applicable safety requirements.",
      },
      { type: "p", text: "Before selecting a vacuum or collection system, establish:" },
      {
        type: "p",
        text: "**Exact material:** Confirm whether the material is zinc metal, zinc oxide, a zinc alloy, a coating residue or a mixed dust.",
      },
      {
        type: "p",
        text: "**Material documentation:** Obtain the current SDS for the exact product or process material.",
      },
      {
        type: "p",
        text: "**Particle characteristics:** Confirm particle size, shape, moisture, surface condition and any coatings or contaminants.",
      },
      {
        type: "p",
        text: "**Combustible-dust assessment:** Determine whether the dust is explosible and what material-specific data are available.",
      },
      {
        type: "p",
        text: "**Moisture compatibility:** Consider the potential for hydrogen generation when zinc powder contacts water or damp air.",
      },
      {
        type: "p",
        text: "**Equipment suitability:** Evaluate the entire system for the identified metal-dust hazard, including electrical and mechanical components, collection method, [grounding and bonding](/guides/grounding-and-bonding), filtration, and any required protection measures.",
      },
      {
        type: "p",
        text: "**Handling and disposal:** Follow the SDS and the facility's approved procedures for recovered material.",
      },
      {
        type: "p",
        text: "A general-purpose industrial vacuum should not be assumed suitable for zinc powder. Nor should [a pneumatic vacuum](/guides/electric-vs-pneumatic-vacuums) automatically be considered safe simply because it has no electric motor.",
      },
      {
        type: "h2",
        id: "choosing-an-industrial-vacuum-for-zinc-dust",
        text: "Choosing an industrial vacuum for zinc dust",
      },
      {
        type: "table",
        head: ["Selection factor", "What must be verified"],
        rows: [
          ["Chemical form", "Metallic zinc, zinc oxide, alloy or mixed dust"],
          ["Particle characteristics", "Size, shape, surface condition and moisture"],
          ["Combustibility", "Material-specific fire and explosion characteristics"],
          ["Hydrogen potential", "Reactivity with water or damp air"],
          ["Filtration", "Compatibility with the dust and intended collection application"],
          ["Collection design", "Suitability for the identified combustible-metal hazard"],
          ["Electrical configuration", "Appropriate design for the operating environment"],
          ["Grounding and bonding", "Required measures for the complete system"],
          ["Disposal", "Approved handling of recovered zinc-bearing material"],
        ],
      },
      {
        type: "p",
        text: "No universal vacuum configuration should be recommended for every zinc dust application. The material and process must be evaluated first.",
      },
      { type: "h2", id: "industries-that-may-handle-zinc-dust", text: "Industries that may handle zinc dust" },
      {
        type: "ul",
        items: [
          "Zinc powder manufacturing",
          "Metal processing and finishing",
          "Galvanizing and coating operations",
          "Powder metallurgy",
          "[Metal recycling and recovery](/industries/recycling)",
          "Chemical manufacturing",
          "Industrial maintenance",
          "Specialty materials production",
        ],
      },
      {
        type: "h2",
        id: "need-an-industrial-vacuum-for-zinc-dust-recovery",
        text: "Need an industrial vacuum for zinc dust recovery?",
      },
      {
        type: "p",
        text: "Zinc powder and dust require careful evaluation before an industrial vacuum is selected.",
      },
      {
        type: "p",
        text: "Provide PrestiVac with the exact material name, SDS, particle characteristics, process description and any available combustible-dust test results.",
      },
      {
        type: "p",
        text: "PrestiVac can then help assess the application and determine whether a suitable industrial dust recovery configuration is available.",
      },
      { type: "p", text: "[Contact PrestiVac](/contact) to discuss your zinc dust collection requirements." },
    ],
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        question: "Is zinc flammable?",
        answer: "Fine zinc powder and dust can be flammable. Bulk zinc metal is generally more stable under ordinary handling conditions, but finely divided zinc can present serious fire and explosion hazards.",
      },
      {
        question: "Is zinc powder explosive?",
        answer: "Certain zinc powders can form explosive mixtures with air when dispersed at suitable concentrations and exposed to an ignition source. The exact hazard depends on the powder's characteristics.",
      },
      {
        question: "Can zinc dust cause an explosion?",
        answer: "Yes. Fine zinc dust can present a dust explosion hazard. Accumulated deposits may also contribute to secondary dust events if disturbed.",
      },
      {
        question: "Does zinc react with water?",
        answer: "Certain forms of zinc powder or dust can react with water or damp air and release hydrogen gas. Hydrogen is flammable, so moisture compatibility is an important part of the hazard assessment.",
      },
      {
        question: "Is zinc oxide combustible?",
        answer: "NIOSH describes zinc oxide as a noncombustible solid. However, zinc oxide and metallic zinc powder are different substances and should not be treated as interchangeable.",
      },
      {
        question: "Is zinc dust toxic?",
        answer: "The health hazards depend on the chemical form, exposure route and concentration. Zinc oxide fumes, for example, can cause metal fume fever. Consult the SDS for the actual zinc material and assess workplace exposure.",
      },
      {
        question: "Can an industrial vacuum collect zinc dust?",
        answer: "Only equipment specifically evaluated and selected for the actual zinc dust and its fire or explosion characteristics should be considered. Ordinary industrial vacuum specifications do not establish suitability for combustible metal powder.",
      },
      {
        question: "Is a pneumatic vacuum safe for zinc powder?",
        answer: "Not automatically. Removing an electric motor does not eliminate ignition sources or resolve the hazards associated with combustible metal dust. The complete vacuum and collection system must be evaluated.",
      },
      {
        question: "What is the difference between zinc powder and zinc oxide?",
        answer: "Zinc powder is metallic zinc in finely divided form and can present significant fire and explosion hazards. Zinc oxide is a different chemical compound, often formed when zinc is heated or burned, and has a different hazard profile.",
      },
    ],
    related: [
      { label: "Combustible metal dust", href: "/materials/combustible-metal-dust" },
      { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
      { label: "How dust explosions occur", href: "/guides/dust-explosion-basics" },
      { label: "Class II Groups E, F & G", href: "/hazardous-locations/class-ii-groups-e-f-g" },
      { label: "Aluminum Dust guide", href: "/materials/aluminum-dust" },
      { label: "Magnesium Dust guide", href: "/materials/magnesium-dust" },
      { label: "Battery deep dive", href: "/industries/battery" },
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
        title: "CAMEO Chemicals: Zinc dust",
        publisher: "NOAA",
        href: "https://cameochemicals.noaa.gov/chemical/4814",
      },
      {
        title: "NIOSH Pocket Guide to Chemical Hazards: Zinc oxide",
        publisher: "NIOSH",
        href: "https://www.cdc.gov/niosh/npg/npgd0675.html",
      },
    ],
  },
};

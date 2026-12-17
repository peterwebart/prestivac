import type { LongFormContent } from "@/lib/content/long-form";

/**
 * What Causes a Dust Explosion? Understanding the Dust Explosion Pentagon
 *
 * Source: PrestiVac USA content production document (C-03), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const DUST_EXPLOSION_BASICS_LONG_FORM: LongFormContent = {
  seo: {
    title: "Dust Explosions: Causes, Risks & Prevention | PrestiVac",
    description: "Learn what causes combustible dust explosions, how the dust explosion pentagon works, and how industrial facilities can reduce dust-related risks.",
  },
  h1: "What Causes a Dust Explosion? Understanding the Dust Explosion Pentagon",
  intro: "Dust explosions occur when combustible particles become suspended in air at a sufficient concentration, encounter an ignition source, and burn rapidly under conditions that allow pressure to build. These hazards can arise in facilities that process or handle powders, metals, food ingredients, chemicals, plastics, wood and other particulate materials.",
  blocks: [
    {
      type: "p",
      text: "Understanding the five elements of a dust explosion helps facility operators identify risks and develop appropriate dust-control strategies. However, not every industrial dust is combustible, and the hazard cannot be determined by appearance alone.",
    },
    { type: "h2", id: "what-is-a-dust-explosion", text: "What Is a Dust Explosion?" },
    {
      type: "p",
      text: "A dust explosion is a rapid combustion event involving combustible particles dispersed in air or another oxidizing atmosphere. When the burning dust cloud is confined, the rapid release of energy can create a dangerous pressure rise.",
    },
    {
      type: "p",
      text: "Materials that do not burn readily in larger solid pieces may behave differently when processed into fine particles. Aluminum and iron, for example, can present combustible-dust hazards under certain conditions.",
    },
    { type: "p", text: "Potentially combustible materials include:" },
    {
      type: "ul",
      items: [
        "Agricultural and food powders, such as [flour](/materials/flour-dust), starch, sugar and grain dust.",
        "Wood, paper and cellulose dust.",
        "Certain plastics, rubber and polymer powders.",
        "Coal and carbonaceous materials.",
        "[Certain metal powders and dusts](/materials/combustible-metal-dust), including aluminum, magnesium, [zinc](/materials/zinc-dust) and titanium.",
        "[Sulfur](/materials/sulfur-dust) and certain chemical or pharmaceutical powders.",
      ],
    },
    {
      type: "p",
      text: "This list is illustrative, not a declaration that every dust made from these materials is explosible. The actual hazard depends on the material's composition and physical characteristics. [OSHA identifies a broad range of materials](https://www.osha.gov/combustible-dust) that may present combustible-dust hazards.",
    },
    {
      type: "h2",
      id: "the-dust-explosion-pentagon-five-elements",
      text: "The Dust Explosion Pentagon: Five Elements",
    },
    {
      type: "p",
      text: "The dust explosion pentagon describes five conditions associated with a combustible dust explosion. The first three form the familiar fire triangle. Dispersion and confinement add the two elements that make a dust explosion possible.",
    },
    { type: "h3", text: "1. Combustible Dust — Fuel" },
    {
      type: "p",
      text: "The dust must be capable of burning. Whether a material presents this hazard depends on its chemical composition and physical form.",
    },
    {
      type: "p",
      text: "Particle size, shape, moisture content and processing history can influence how a particular dust behaves. A bulk material's fire characteristics should not be used as the sole basis for evaluating its dust form.",
    },
    { type: "h3", text: "2. Oxygen — Oxidizer" },
    {
      type: "p",
      text: "Combustion generally requires an oxidizer. In many industrial environments, oxygen in the surrounding air provides this element.",
    },
    {
      type: "p",
      text: "The presence of oxygen alone does not mean an explosion will occur. The other conditions must also be considered.",
    },
    { type: "h3", text: "3. Ignition Source — Heat" },
    {
      type: "p",
      text: "A combustible dust cloud may ignite if it encounters a sufficiently energetic ignition source.",
    },
    { type: "p", text: "Potential sources can include:" },
    {
      type: "ul",
      items: [
        "Open flames and hot work.",
        "Hot surfaces.",
        "Electrical faults or sparks.",
        "[Electrostatic discharge](/guides/esd-anti-static-vacuums).",
        "Friction or mechanical sparks.",
        "Smouldering material or embers.",
      ],
    },
    {
      type: "p",
      text: "[Identifying and controlling ignition sources](/guides/sources-of-ignition) is an important part of a facility's combustible-dust risk assessment.",
    },
    { type: "h3", text: "4. Dispersion — Dust Suspended in Air" },
    {
      type: "p",
      text: "Dust must become dispersed in an oxidizing atmosphere at a concentration that can support rapid combustion.",
    },
    { type: "p", text: "Normal production activities can release or suspend particles, including:" },
    {
      type: "ul",
      items: [
        "Grinding, cutting and machining.",
        "Mixing and blending.",
        "Powder transfer and conveying.",
        "Material loading and unloading.",
        "Bag dumping and packaging.",
        "Cleaning and maintenance activities.",
      ],
    },
    {
      type: "p",
      text: "Dust that has settled on floors, equipment, overhead surfaces or inside concealed spaces can become airborne again if disturbed. This is one reason why dust accumulation deserves attention beyond the immediate production area.",
    },
    { type: "h3", text: "5. Confinement — An Enclosed or Partially Enclosed Space" },
    { type: "p", text: "Confinement allows pressure to build during rapid combustion." },
    {
      type: "p",
      text: "Potential locations include process vessels, bins, ducts, collectors, enclosed equipment and buildings. The degree of confinement and the design of the equipment influence the consequences of an event.",
    },
    {
      type: "p",
      text: "A dust flash fire can also occur without the level of confinement associated with an explosion. Both situations can create serious workplace hazards.",
    },
    { type: "h2", id: "primary-and-secondary-dust-explosions", text: "Primary and Secondary Dust Explosions" },
    {
      type: "p",
      text: "A primary event may occur inside process equipment or in an area where combustible dust is suspended.",
    },
    {
      type: "p",
      text: "The initial event can disturb accumulated dust or damage equipment and release additional material into the surrounding space. If that newly dispersed dust encounters an ignition source, a secondary event may follow.",
    },
    {
      type: "p",
      text: "[Secondary explosions](/glossary#secondary-explosion) can affect a much larger area and cause extensive damage. This is why combustible-dust management must consider:",
    },
    {
      type: "ul",
      items: [
        "Dust inside process equipment.",
        "Dust collection and conveying systems.",
        "Deposits on floors, beams and overhead surfaces.",
        "Hidden and difficult-to-access spaces.",
        "Areas where maintenance or production activities may disturb settled dust.",
      ],
    },
    {
      type: "p",
      text: "A facility's assessment should consider both normal operations and foreseeable equipment failures.",
    },
    {
      type: "h2",
      id: "which-industrial-processes-can-generate-combustible-dust",
      text: "Which Industrial Processes Can Generate Combustible Dust?",
    },
    {
      type: "p",
      text: "Dust hazards can occur in many industries. The specific risk depends on the material, the process and the conditions in which particles are generated or handled.",
    },
    {
      type: "table",
      head: ["Industry or process", "Examples of dust-generating activities"],
      rows: [
        ["Food and agriculture", "Flour handling, grain processing, sugar production and starch transfer"],
        ["Metalworking", "Grinding, polishing, machining and powder handling"],
        ["Chemical manufacturing", "Powder blending, processing and packaging"],
        ["Pharmaceutical production", "Ingredient dispensing, mixing and transfer"],
        ["Plastics manufacturing", "Cutting, grinding and handling polymer powders"],
        ["Woodworking", "Sanding, cutting and material processing"],
        ["Recycling", "Shredding, sorting and handling particulate materials"],
      ],
    },
    {
      type: "p",
      text: "A dust hazard assessment should evaluate the actual material and operating conditions rather than relying only on an industry label.",
    },
    {
      type: "h2",
      id: "how-can-facilities-reduce-dust-explosion-risks",
      text: "How Can Facilities Reduce Dust Explosion Risks?",
    },
    {
      type: "p",
      text: "Combustible-dust risk management requires a coordinated approach. No single vacuum, filter or housekeeping procedure can replace a properly designed facility-wide control program.",
    },
    { type: "h3", text: "1. Identify and Evaluate the Dust" },
    {
      type: "p",
      text: "Determine which materials are handled and whether their dust forms present a combustible hazard.",
    },
    {
      type: "p",
      text: "Review available safety data sheets, process information and relevant test data. Where necessary, qualified professionals should arrange appropriate testing of representative samples.",
    },
    {
      type: "p",
      text: "Do not assume that a material is safe or hazardous solely because it looks similar to another powder.",
    },
    { type: "h3", text: "2. Capture Dust at the Source" },
    {
      type: "p",
      text: "Where appropriate, properly designed and maintained local exhaust ventilation and [dust collection systems](/guides/vacuum-vs-dust-collector) can help prevent particles from escaping into occupied work areas.",
    },
    {
      type: "p",
      text: "Collection equipment must be selected and installed for the material, process and applicable hazard conditions.",
    },
    { type: "h3", text: "3. Control Dust Accumulation" },
    {
      type: "p",
      text: "A documented housekeeping program should address visible deposits as well as overhead and concealed locations.",
    },
    {
      type: "p",
      text: "Cleaning methods must be selected to avoid unnecessarily dispersing dust into the air. Compressed-air cleaning and ordinary equipment should not be assumed suitable for combustible-dust environments.",
    },
    { type: "h3", text: "4. Evaluate Ignition Sources" },
    {
      type: "p",
      text: "Facilities should identify potential ignition sources and assess how they can be eliminated, isolated or controlled.",
    },
    {
      type: "p",
      text: "This may involve equipment selection, [electrical classification](/hazardous-locations/combustible-dust-classification), maintenance procedures, [grounding and bonding](/guides/grounding-and-bonding), and process-specific safeguards.",
    },
    { type: "h3", text: "5. Review Equipment and Building Protection" },
    {
      type: "p",
      text: "Dust-handling equipment and facilities may require engineered explosion prevention, isolation, venting or suppression measures.",
    },
    {
      type: "p",
      text: "These measures must be designed for the actual hazard and installation. A portable industrial vacuum is not a substitute for engineered explosion protection.",
    },
    {
      type: "h2",
      id: "choosing-an-industrial-vacuum-for-combustible-dust",
      text: "Choosing an Industrial Vacuum for Combustible Dust",
    },
    {
      type: "p",
      text: "Industrial vacuums can form part of a facility's dust-control and housekeeping strategy. However, selecting a vacuum for combustible dust requires more than comparing motor power, airflow or filtration efficiency.",
    },
    {
      type: "p",
      text: "The complete vacuum configuration must be evaluated against the material and the conditions of use.",
    },
    { type: "h3", text: "Important Selection Considerations" },
    { type: "h4", text: "Material characteristics" },
    {
      type: "p",
      text: "Identify the exact dust, including its composition, particle characteristics and relevant hazard data. Different materials can require substantially different collection approaches.",
    },
    { type: "h4", text: "Hazardous-location requirements" },
    {
      type: "p",
      text: "Determine the applicable hazardous-location classification and the required equipment protection. A product described as explosion-proof is not automatically suitable for every combustible-dust environment.",
    },
    { type: "h4", text: "Certification and equipment scope" },
    {
      type: "p",
      text: "Review the actual [certification or listing documentation](/hazardous-locations/ul-1203) for the exact model and configuration. Confirm the applicable environment, protection concept, limitations and any conditions of use.",
    },
    { type: "h4", text: "Filtration" },
    {
      type: "p",
      text: "Select filtration appropriate to the particles being collected and the required level of containment. HEPA filtration addresses particle filtration efficiency; it does not independently establish combustible-dust suitability or hazardous-location approval.",
    },
    { type: "h4", text: "Collection method" },
    {
      type: "p",
      text: "The collection container, filter arrangement, seals, accessories and material-handling method all matter. The complete system must be considered rather than evaluating the motor or filter in isolation.",
    },
    { type: "h4", text: "Operating and maintenance procedures" },
    {
      type: "p",
      text: "The facility should establish appropriate operating, inspection, cleaning and maintenance procedures based on the equipment documentation and the dust hazard assessment.",
    },
    {
      type: "h2",
      id: "why-a-standard-shop-vacuum-may-not-be-appropriate",
      text: "Why a Standard Shop Vacuum May Not Be Appropriate",
    },
    {
      type: "p",
      text: "[A conventional shop vacuum](/guides/industrial-vs-shop-vacuums) should not be assumed suitable for combustible-dust collection. Its motor, electrical components, static-control features, filtration, container and overall design may not meet the requirements of the application.",
    },
    {
      type: "p",
      text: "Similarly, an ordinary HEPA vacuum is not automatically suitable for combustible dust. Filtration efficiency and ignition protection are different engineering considerations.",
    },
    {
      type: "p",
      text: "For hazardous applications, equipment selection should be confirmed by qualified personnel using the actual dust data and installation requirements.",
    },
    {
      type: "h2",
      id: "industrial-vacuum-solutions-for-dust-collection",
      text: "Industrial Vacuum Solutions for Dust Collection",
    },
    {
      type: "p",
      text: "PrestiVac offers industrial vacuum equipment for demanding material-recovery and cleaning applications.",
    },
    {
      type: "p",
      text: "For combustible-dust environments, the correct equipment must be selected according to the specific material, facility classification and applicable certification requirements. Product suitability should be confirmed for the exact model and configuration before use.",
    },
    { type: "p", text: "Explore:" },
    {
      type: "ul",
      items: [
        "[Explosion-Proof Industrial Vacuums](/products/explosion-proof-vacuums)",
        "[Industrial Vacuum Systems](/products/industrial-vacuums)",
        "[Industrial Vacuum Applications](/applications)",
        "[Contact PrestiVac for a Technical Consultation](/contact)",
      ],
    },
    {
      type: "h2",
      id: "need-help-selecting-an-industrial-vacuum",
      text: "Need Help Selecting an Industrial Vacuum?",
    },
    {
      type: "p",
      text: "Selecting equipment for combustible dust requires an understanding of the material, the application and the facility's hazardous-location requirements.",
    },
    {
      type: "p",
      text: "Contact PrestiVac to discuss your dust collection or material-recovery application. Provide the material name, available safety data sheet, process description and facility requirements so the appropriate equipment options can be evaluated.",
    },
    { type: "cta", links: [{ label: "Request a Quote or Technical Consultation", href: "/get-a-quote" }] },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      question: "What are the five elements of a dust explosion?",
      answer: "The five elements are combustible dust, oxygen, an ignition source, dispersion of dust particles in an oxidizing atmosphere, and confinement. Together, these elements are known as the dust explosion pentagon.",
    },
    {
      question: "Can ordinary dust cause an explosion?",
      answer: "Not all dust is combustible. Certain materials can become explosible when processed into fine particles and dispersed under suitable conditions. The actual hazard must be evaluated for the specific material and process.",
    },
    {
      question: "Can metal dust explode?",
      answer: "Yes. Certain metal dusts, including aluminum, magnesium, zinc and titanium, can present combustible-dust hazards. Their behaviour depends on the specific metal, particle characteristics and surrounding conditions.",
    },
    {
      question: "Can a dust explosion happen without a fire?",
      answer: "A dust explosion involves rapid combustion. A dust flash fire can occur without the degree of confinement associated with an explosion, but it can still cause severe injuries and property damage.",
    },
    {
      question: "What is the difference between a primary and secondary dust explosion?",
      answer: "A primary event can occur in process equipment or an area containing dispersed combustible dust. It may disturb additional settled dust, which can become airborne and contribute to a secondary event. Secondary events can affect a larger area.",
    },
    {
      question: "Is flour dust explosive?",
      answer: "Flour dust can present a combustible-dust explosion hazard when dispersed in air under suitable conditions. Flour handling, transfer, mixing and processing operations should be evaluated for dust hazards.",
    },
    {
      question: "Is aluminum dust explosive?",
      answer: "Certain aluminum dusts can be explosible. The risk depends on the characteristics of the material and the conditions in which it is generated, handled and dispersed.",
    },
    {
      question: "Does HEPA filtration prevent dust explosions?",
      answer: "No. HEPA filtration is designed to capture airborne particles at a specified efficiency. It does not, by itself, control ignition sources or establish that a vacuum is suitable for combustible-dust collection.",
    },
    {
      question: "Is a pneumatic vacuum automatically safe for combustible dust?",
      answer: "No. A pneumatic motor does not automatically make the complete vacuum suitable for combustible-dust applications. The full configuration, materials, accessories and applicable equipment requirements must be evaluated.",
    },
    {
      question: "How should industrial facilities clean combustible dust?",
      answer: "Facilities should use a documented housekeeping program and cleaning equipment specifically appropriate for the dust hazard. Cleaning methods must avoid creating additional airborne dust clouds. Equipment selection and procedures should be established through a qualified hazard assessment.",
    },
  ],
  related: [
    { label: "Metal dust explosion hazards", href: "/materials/combustible-metal-dust" },
    { label: "Flour dust explosion risks", href: "/materials/flour-dust" },
    { label: "Sulfur dust hazards", href: "/materials/sulfur-dust" },
    { label: "Zinc dust explosion hazards", href: "/materials/zinc-dust" },
    { label: "Nickel dust hazards", href: "/materials/nickel-dust" },
    { label: "Industrial explosion-proof vacuums", href: "/products/explosion-proof-vacuums" },
    { label: "Industrial dust collection", href: "/guides/vacuum-vs-dust-collector" },
  ],
  references: [
    {
      title: "Combustible Dust: An Explosion Hazard",
      publisher: "OSHA",
      href: "https://www.osha.gov/combustible-dust",
    },
    {
      title: "Combustible Dust in Industry: Preventing and Mitigating the Effects of Fire and Explosions (SHIB 07-31-2005)",
      publisher: "OSHA",
      href: "https://www.osha.gov/publications/shib073105",
    },
    {
      title: "Protecting Workers from Combustible Dust Explosion Hazards (Fact Sheet)",
      publisher: "OSHA",
      href: "https://www.osha.gov/Publications/OSHA3878.pdf",
    },
    {
      title: "NFPA 660: Standard for Combustible Dusts and Particulate Solids",
      publisher: "NFPA",
      href: "https://www.nfpa.org/660",
    },
  ],
};

import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Is Brass Toxic? Understanding Brass and Bronze Dust Hazards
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
export const brassBronzeDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "brass-bronze-dust",
  name: "Brass & Bronze Dust",
  groupCrumb: { label: "Metal Dusts", anchor: "metal-dusts" },
  recommended: ["industrial-vacuums", "hepa-vacuums", "wet-dry-systems", "explosion-proof-vacuums"],
  content: {
    seo: {
      title: "Is Brass Toxic? Brass & Bronze Dust Hazards and Control",
      description: "Is brass toxic? Learn how brass and bronze dust exposure, alloy composition, grinding and machining can affect worker safety—and how to control metal dust.",
    },
    h1: "Is Brass Toxic? Understanding Brass and Bronze Dust Hazards",
    intro: "Brass is not automatically toxic in its solid form, but dust and fumes generated when brass is cut, ground, machined, polished, heated or welded can create occupational health hazards. The actual risk depends on the alloy composition, particle characteristics, exposure route and work process. Some brass alloys contain lead or other elements that require additional controls.",
    blocks: [
      {
        type: "p",
        text: "For industrial workplaces, identifying the exact alloy and controlling airborne metal particulate are essential parts of a safe material-handling program.",
      },
      { type: "h2", id: "is-brass-toxic", text: "Is brass toxic?" },
      {
        type: "p",
        text: "Brass in a finished, solid form generally presents a different exposure risk from airborne brass dust or fumes. During machining, grinding, polishing, cutting or other processing, particles containing copper, zinc and potentially lead or other alloying elements may be released.",
      },
      {
        type: "p",
        text: "The question is therefore not simply whether brass is toxic. It is whether the specific brass alloy and the dust or fume produced by the operation can expose workers to hazardous substances.",
      },
      {
        type: "p",
        text: "Always consult the material's Safety Data Sheet (SDS), supplier specifications and workplace exposure assessment before determining the appropriate controls.",
      },
      { type: "h2", id: "what-is-brass-made-of", text: "What is brass made of?" },
      {
        type: "p",
        text: "Brass is a family of copper-zinc alloys. Its composition varies by grade and application. Some grades may also contain lead, tin, iron, manganese, nickel or other elements.",
      },
      {
        type: "p",
        text: "Bronze is a separate family of copper-based alloys, commonly associated with tin, but commercial bronze compositions also vary.",
      },
      {
        type: "p",
        text: "This matters because two materials both described as brass or bronze may have different chemical compositions and exposure considerations.",
      },
      { type: "p", text: "Before selecting dust-control equipment, identify:" },
      {
        type: "ul",
        items: [
          "The exact alloy designation or grade.",
          "The percentage and identity of alloying elements.",
          "Whether lead, nickel or other hazardous constituents are present.",
          "Whether the operation generates coarse chips, fine dust, airborne particulate or metal fumes.",
          "Whether other materials are mixed into the recovered dust.",
        ],
      },
      { type: "h2", id: "what-makes-brass-dust-hazardous", text: "What makes brass dust hazardous?" },
      { type: "p", text: "The potential hazards depend on the alloy and the operation." },
      { type: "h3", text: "1. Inhalation of metal particulate" },
      {
        type: "p",
        text: "Grinding, sanding, polishing and machining can generate airborne particulate. Depending on the alloy and particle characteristics, inhalation may irritate the respiratory system or expose workers to metals with specific occupational health risks.",
      },
      {
        type: "p",
        text: "Fine particles can remain suspended in workplace air and spread beyond the immediate processing area.",
      },
      { type: "h3", text: "2. Lead-containing brass" },
      {
        type: "p",
        text: "Some brass grades contain lead to improve machinability. If a [lead-containing alloy](/materials/lead-dust) is processed, dust and residues may contain lead-bearing particles.",
      },
      {
        type: "p",
        text: "Lead exposure can occur through inhalation or ingestion, including transfer from contaminated hands, clothing, tools and work surfaces. Do not assume that all brass is lead-free.",
      },
      { type: "h3", text: "3. Zinc oxide fumes during high-temperature work" },
      {
        type: "p",
        text: "Heating, melting, brazing or welding brass can produce metal fumes, including [zinc oxide fumes](/materials/zinc-dust). Inhalation of zinc oxide fumes can cause metal fume fever.",
      },
      {
        type: "p",
        text: "This is a different exposure scenario from ordinary room-temperature collection of machining chips or dust. A vacuum selected for settled dust is not automatically suitable for controlling welding or melting fumes.",
      },
      { type: "h3", text: "4. Copper-containing particulate" },
      {
        type: "p",
        text: "Copper is a major component of many brass and bronze alloys. [Copper dust, mist and fumes](/materials/copper-dust) have occupational exposure considerations that depend on the form of copper and the exposure conditions.",
      },
      {
        type: "p",
        text: "The applicable exposure limits may differ between dust and fume. Use the relevant occupational exposure guidance for the actual material and process.",
      },
      { type: "h2", id: "is-brass-dust-combustible-or-explosive", text: "Is brass dust combustible or explosive?" },
      { type: "p", text: "Do not assume that every brass or bronze dust behaves the same way." },
      {
        type: "p",
        text: "The fire and explosion characteristics of metal particulate depend on factors such as alloy composition, particle size, shape, concentration, moisture, contamination and processing conditions.",
      },
      {
        type: "p",
        text: "Some Safety Data Sheets identify particular [finely divided metal dusts](/materials/combustible-metal-dust) as potential fire or explosion hazards, while other solid-alloy products are described as presenting few hazards during normal handling. These statements are not interchangeable and must not be generalized to every brass or bronze grade.",
      },
      {
        type: "p",
        text: "Before treating brass or bronze dust as combustible, obtain material-specific hazard information and, where necessary, testing from a qualified laboratory.",
      },
      {
        type: "p",
        text: "If a [combustible-dust hazard](/combustible-dust) is identified, the dust collection and recovery system must be evaluated for the actual material and the workplace's applicable requirements.",
      },
      {
        type: "h2",
        id: "where-is-brass-and-bronze-dust-generated",
        text: "Where is brass and bronze dust generated?",
      },
      { type: "p", text: "Brass and bronze particulate can be produced in several industrial operations:" },
      {
        type: "table",
        head: ["Operation", "Potential material generated"],
        rows: [
          ["CNC machining", "Metal chips, fines and particulate"],
          ["Grinding", "Fine metal dust and abrasive residues"],
          ["Sanding and polishing", "Fine particulate and surface-finishing residues"],
          ["Deburring", "Metal fragments and smaller particles"],
          ["Foundry operations", "Dust and potentially metal fumes"],
          ["Brazing and welding", "Metal fumes and process residues"],
          ["Metal recycling", "Mixed metal fines, fragments and residues"],
        ],
      },
      {
        type: "p",
        text: "The collection method should reflect the material's physical form and the process that generated it.",
      },
      {
        type: "h2",
        id: "how-should-brass-and-bronze-dust-be-collected",
        text: "How should brass and bronze dust be collected?",
      },
      {
        type: "p",
        text: "An industrial vacuum may be appropriate for collecting settled metal dust, chips and process residues when the equipment is correctly selected for the material and application.",
      },
      { type: "p", text: "Before choosing a system, assess:" },
      {
        type: "p",
        text: "**Material identification:** Confirm the alloy grade and review its SDS. Identify lead, nickel and other relevant constituents.",
      },
      {
        type: "p",
        text: "**Particle characteristics:** Determine whether the material consists of coarse chips, fine particulate, abrasive mixtures or potentially combustible dust.",
      },
      {
        type: "p",
        text: "**Filtration:** Select filtration appropriate to the particle size, exposure-control objective and equipment design. A filter efficiency rating alone does not establish suitability for hazardous or combustible metal dust.",
      },
      {
        type: "p",
        text: "**Collection container:** Consider the quantity, density and physical characteristics of the recovered material, along with safe handling and disposal requirements.",
      },
      {
        type: "p",
        text: "**Equipment suitability:** Confirm the vacuum's construction, electrical configuration, conductive components, grounding or bonding provisions and any applicable [hazardous-location certification](/hazardous-location-vacuums) against the actual operating conditions.",
      },
      {
        type: "p",
        text: "**Fume control:** Where the process generates hot metal fumes, evaluate source-capture ventilation and other controls designed for fume exposure. General-purpose dust recovery equipment should not be treated as a substitute for fume extraction.",
      },
      {
        type: "h2",
        id: "choosing-an-industrial-vacuum-for-brass-dust",
        text: "Choosing an industrial vacuum for brass dust",
      },
      {
        type: "table",
        head: ["Selection factor", "What to verify"],
        rows: [
          ["Alloy composition", "Exact brass or bronze grade and hazardous constituents"],
          ["Dust characteristics", "Particle size, quantity, moisture and contamination"],
          ["Application", "Machining, grinding, polishing, foundry or recycling"],
          ["Filtration", "Appropriate filtration for the identified particulate"],
          ["Collection capacity", "Expected recovery volume and container requirements"],
          ["Electrical and mechanical design", "Suitability for the operating environment"],
          ["Fire and explosion risk", "Material-specific assessment and applicable equipment requirements"],
        ],
      },
      {
        type: "p",
        text: "There is no universal vacuum configuration for all brass and bronze dust. The correct system depends on the material, process and exposure-control requirements.",
      },
      {
        type: "h2",
        id: "industries-that-may-need-brass-and-bronze-dust-recovery",
        text: "Industries that may need brass and bronze dust recovery",
      },
      {
        type: "ul",
        items: [
          "[Metal fabrication and machining](/industries/metalworking)",
          "CNC manufacturing",
          "[Brass and bronze foundries](/industries/foundry)",
          "Metal finishing and polishing",
          "Plumbing and component manufacturing",
          "Metal recycling and recovery",
          "Industrial maintenance facilities",
        ],
      },
      {
        type: "h2",
        id: "need-help-selecting-a-vacuum-for-metal-dust-recovery",
        text: "Need help selecting a vacuum for metal dust recovery?",
      },
      {
        type: "p",
        text: "The right industrial vacuum depends on the alloy, processing operation, dust characteristics and required collection method.",
      },
      {
        type: "p",
        text: "[Contact PrestiVac](/contact) to discuss your brass or bronze dust recovery application. Provide the material grade and SDS, describe the process generating the dust, and include any known exposure or combustible-dust assessment.",
      },
      {
        type: "cta",
        links: [{ label: "Request an industrial vacuum recommendation from PrestiVac", href: "/get-a-quote" }],
      },
    ],
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        question: "Is brass toxic to humans?",
        answer: "Solid brass generally presents a different exposure risk from dust or fumes created during processing. Airborne particulate may contain copper, zinc, lead or other alloying elements. The exact risk depends on the grade and exposure conditions.",
      },
      {
        question: "Is brass dust harmful to breathe?",
        answer: "It can be. Brass dust may contain metal particulate that irritates the respiratory system or presents additional hazards depending on its composition. Review the alloy SDS and assess workplace exposure.",
      },
      {
        question: "Does all brass contain lead?",
        answer: "No. Brass compositions vary. Some grades contain lead, while others are manufactured with different alloying elements. Confirm the exact grade rather than assuming that all brass is lead-containing or lead-free.",
      },
      {
        question: "Can grinding brass create hazardous dust?",
        answer: "Yes. Grinding can generate fine airborne particulate. The composition of the alloy, abrasive materials and resulting particle characteristics should be considered when selecting dust controls.",
      },
      {
        question: "Does welding brass create toxic fumes?",
        answer: "High-temperature processing can release metal fumes, including zinc oxide fumes. Welding, brazing and melting require an exposure-control assessment appropriate to the process.",
      },
      {
        question: "Is brass dust combustible?",
        answer: "The answer depends on the specific alloy and dust characteristics. Do not classify all brass or bronze dust as combustible—or assume it is noncombustible—without material-specific hazard information and testing where needed.",
      },
      {
        question: "Is bronze dust the same as brass dust?",
        answer: "No. Brass and bronze are different families of copper-based alloys. Their compositions and processing hazards can differ, so their SDS information and dust-control requirements should be evaluated separately.",
      },
      {
        question: "Can an industrial vacuum collect brass dust?",
        answer: "An industrial vacuum may be suitable for certain brass dust and metal-recovery applications. The equipment must be selected according to the alloy, particle characteristics, filtration needs and any identified fire, explosion or hazardous-location risks.",
      },
      {
        question: "What filtration is needed for brass dust?",
        answer: "The correct filtration depends on particle size, exposure-control objectives and the vacuum's design. A HEPA rating alone does not establish that a vacuum is suitable for every metal dust or hazardous application.",
      },
    ],
    related: [
      { label: "Combustible metal dust hazards", href: "/materials/combustible-metal-dust" },
      { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
      { label: "Metal dust recovery guide", href: "/guides/vacuum-for-metal-dust" },
      { label: "HEPA filtration guide", href: "/guides/how-to-select-hepa-filtration" },
      { label: "Industrial vacuum systems", href: "/products/industrial-vacuums" },
      { label: "Copper Dust guide", href: "/materials/copper-dust" },
      { label: "Lead Dust guide", href: "/materials/lead-dust" },
    ],
    references: [
      {
        title: "NIOSH Pocket Guide to Chemical Hazards: Copper (dusts and mists, as Cu)",
        publisher: "NIOSH",
        href: "https://www.cdc.gov/niosh/npg/npgd0150.html",
      },
      {
        title: "NIOSH Pocket Guide to Chemical Hazards: Zinc oxide",
        publisher: "NIOSH",
        href: "https://www.cdc.gov/niosh/npg/npgd0675.html",
      },
    ],
  },
};

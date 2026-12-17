import type { LongFormContent } from "@/lib/content/long-form";

/**
 * Industrial Drum Vacuums for Dust and Material Recovery
 *
 * Source: PrestiVac USA content production document (C-05), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const DRUM_VACUUMS_LONG_FORM: LongFormContent = {
  seo: {
    title: "Industrial Drum Vacuums | HEPA & Hazardous-Duty Options",
    description: "Explore industrial drum vacuum configurations for powder, dust and material recovery. Compare HEPA filtration, removable collection tanks and model-specific hazardous-location certification.",
  },
  h1: "Industrial Drum Vacuums for Dust and Material Recovery",
  intro: "Industrial drum vacuum systems help collect, recover and transfer dust, powders and production materials into a suitable collection container. The right configuration depends on the material, collection volume, filtration requirements, operating environment and the way collected material must be removed.",
  heroCtas: [
    { label: "Request a Quote", href: "/get-a-quote" },
    { label: "Find Your Vacuum", href: "/#solution-finder" },
  ],
  blocks: [
    {
      type: "p",
      text: "PrestiVac offers industrial vacuum configurations that include drum-type systems, HEPA filtration and removable collection tanks. For hazardous locations or combustible dust applications, the complete vacuum configuration must be evaluated against the specific [area classification](/hazardous-locations/combustible-dust-classification) and material.",
    },
    {
      type: "p",
      text: "Looking for a drum vacuum for your process? Tell us what you are collecting, how much material you generate and how you need to handle the collected product. Our team can help identify a suitable configuration.",
    },
    {
      type: "h2",
      id: "choose-the-right-drum-vacuum-configuration",
      text: "Choose the right drum vacuum configuration",
    },
    {
      type: "p",
      text: "Not every industrial drum vacuum uses the same collection arrangement. Understanding the difference helps avoid specifying equipment that does not match your process.",
    },
    { type: "h3", text: "Drum-type industrial vacuums" },
    {
      type: "p",
      text: "A drum-type vacuum is designed around a drum-style collection configuration. The EX1 HEPA range includes drum-type models covered by the published CSA certification scope, subject to the exact model and required configuration.",
    },
    {
      type: "p",
      text: "These systems may be appropriate where the application requires industrial dust recovery, HEPA filtration and a model-specific hazardous-location assessment.",
    },
    { type: "h3", text: "Removable Collection Tank (RCT) systems" },
    {
      type: "p",
      text: "[A removable collection tank](/glossary#removable-collection-tank) allows the collection container to be detached from the vacuum for removal and emptying. This can help simplify material handling when the process requires the collected material to be moved away from the operating area.",
    },
    {
      type: "p",
      text: "RCT is a specific configuration designation. It should not be assumed to mean that the vacuum fits a customer-supplied 55-gallon drum or any other standard container.",
    },
    { type: "h3", text: "HEPA drum vacuum configurations" },
    {
      type: "p",
      text: "[HEPA filtration may be required](/products/hepa-vacuums) when fine particulate must be retained rather than exhausted back into the surrounding workspace. Filter performance, test method, upstream filtration and the complete machine configuration should be confirmed for the model being specified.",
    },
    {
      type: "p",
      text: "PrestiVac publishes model-specific filtration information. Confirm the required performance and documentation before selecting a vacuum for regulated, hazardous or high-exposure materials.",
    },
    { type: "h2", id: "prestivac-drum-vacuum-options", text: "PrestiVac drum vacuum options" },
    {
      type: "p",
      text: "The following models are examples from the current PrestiVac catalogue. They are not a universal compatibility list. Confirm the exact model, collection arrangement, accessories and technical documentation with PrestiVac before ordering.",
    },
    {
      type: "table",
      head: ["Model", "Published configuration", "What to confirm"],
      rows: [
        [
          "[EX1-5 HEPA](/products/models/ex1-5-hepa)",
          "Drum-type HEPA vacuum",
          "Collection arrangement, capacity and application suitability",
        ],
        [
          "[EX1-15 HEPA](/products/models/ex1-15-hepa)",
          "Drum-type HEPA vacuum",
          "Collection arrangement, filtration and operating requirements",
        ],
        [
          "[EX1-15 RCT HEPA](/products/models/ex1-15-rct-hepa)",
          "HEPA with removable collection tank",
          "Tank handling, capacity and disposal process",
        ],
        [
          "[EX1-20 RCT HEPA](/products/models/ex1-20-rct-hepa)",
          "HEPA with removable collection tank",
          "Tank handling, capacity and disposal process",
        ],
        [
          "[EX1-25 RCT HEPA](/products/models/ex1-25-rct-hepa)",
          "HEPA with removable collection tank",
          "Tank handling, capacity and disposal process",
        ],
        [
          "[EX1-55 HEPA](/products/models/ex1-55)",
          "Drum-type HEPA vacuum",
          "Exact capacity and collection configuration",
        ],
      ],
    },
    {
      type: "p",
      text: "Model names and suffixes should not be used as substitutes for a current datasheet. Ask PrestiVac to confirm dimensions, actual collection capacity, filter specifications, airflow and vacuum performance for the exact model.",
    },
    {
      type: "h2",
      id: "explosion-proof-drum-vacuums-certification-matters",
      text: "Explosion-proof drum vacuums: certification matters",
    },
    {
      type: "p",
      text: "A drum-type construction or HEPA filter does not, by itself, make an industrial vacuum suitable for a hazardous location.",
    },
    {
      type: "p",
      text: "PrestiVac publishes [CSA Certificate 70122393](/hazardous-locations/ul-1203) for specific vacuum configurations assessed against UL 1203, Fifth Edition. The published EX1 HEPA scope is:",
    },
    { type: "ul", items: ["Class I, Group D", "Class II, Groups E, F and G", "Temperature Code T3C"] },
    {
      type: "p",
      text: "The certificate describes the covered EX1 HEPA equipment as a dry vacuum cleaner of the EX 1-xx HEPA drum type. The certificate also specifies conditions for the equipment configuration and use.",
    },
    {
      type: "p",
      text: "The published listing is not a blanket approval for every PrestiVac vacuum, every accessory combination or every hazardous location. Confirm the exact model and complete configuration against the certificate and the classification of the installation.",
    },
    {
      type: "p",
      text: "For additional information, see [Explosion-Proof Industrial Vacuums](/products/explosion-proof-vacuums) and [Hazardous Location Vacuums](/hazardous-location-vacuums).",
    },
    { type: "h2", id: "how-to-select-an-industrial-drum-vacuum", text: "How to select an industrial drum vacuum" },
    { type: "h3", text: "1. Identify the material" },
    {
      type: "p",
      text: "Start with the exact material being collected. Provide its trade name, composition, safety data sheet and relevant particle characteristics where available.",
    },
    {
      type: "p",
      text: "Fine powders, metal dusts, chemical residues and ordinary production debris can have very different handling requirements. Do not assume that a vacuum suitable for one powder is suitable for another material in the same broad category.",
    },
    { type: "h3", text: "2. Define the collection volume" },
    {
      type: "p",
      text: "Estimate the quantity of material collected per shift, production run or cleaning cycle. Explain whether the vacuum will collect occasional spills, continuous process dust or larger volumes of recoverable product.",
    },
    {
      type: "p",
      text: "The required capacity should be based on actual operating needs, not an assumed equivalence between a model number and container volume.",
    },
    { type: "h3", text: "3. Determine how the material will be removed" },
    { type: "p", text: "Consider what happens after collection:" },
    {
      type: "ul",
      items: [
        "Is the collected material discarded or returned to production?",
        "Does the container need to be removed from the operating area?",
        "Is a removable tank required?",
        "Does the process require a controlled transfer or disposal procedure?",
        "Must the collection container be compatible with an existing material-handling system?",
      ],
    },
    { type: "p", text: "The collection and emptying steps should be evaluated as part of the complete process." },
    { type: "h3", text: "4. Specify filtration requirements" },
    {
      type: "p",
      text: "Identify whether the application requires standard industrial filtration, HEPA filtration or another defined filtration arrangement.",
    },
    {
      type: "p",
      text: "For HEPA applications, confirm the model-specific test method and performance documentation. Also consider pre-filtration, filter loading, maintenance and how collected dust will be handled during filter changes.",
    },
    { type: "h3", text: "5. Confirm the operating environment" },
    {
      type: "p",
      text: "Provide the area classification if the vacuum will operate in a classified location. Include the applicable Class, Division or Zone, gas or dust group, and temperature requirements where known.",
    },
    {
      type: "p",
      text: "The customer's qualified engineering team is responsible for determining the area classification. PrestiVac can then help identify whether a particular model and configuration fall within the documented certification scope.",
    },
    { type: "h3", text: "6. Confirm the complete configuration" },
    {
      type: "p",
      text: "The vacuum, filters, hoses, tools, electrical connection and collection arrangement may all affect suitability. Use the specified components and obtain written confirmation before substituting accessories or changing the configuration.",
    },
    { type: "h2", id: "drum-vacuum-applications", text: "Drum vacuum applications" },
    {
      type: "p",
      text: "Industrial drum vacuum systems may be considered for material recovery and housekeeping in environments such as:",
    },
    {
      type: "ul",
      items: [
        "Powder processing and manufacturing",
        "[Chemical production](/industries/chemical)",
        "[Metalworking and machining](/industries/metalworking)",
        "[Food and ingredient processing](/industries/food-beverage)",
        "[Pharmaceutical manufacturing](/products/pharmaceutical-vacuums)",
        "Plastics, pigments and additive processing",
        "General industrial maintenance",
      ],
    },
    {
      type: "p",
      text: "These are application categories, not blanket suitability statements. Material properties, exposure controls, sanitation requirements and area classification must be assessed for each installation.",
    },
    {
      type: "h2",
      id: "drum-vacuum-vs-removable-collection-tank",
      text: "Drum vacuum vs. removable collection tank",
    },
    {
      type: "table",
      head: ["Requirement", "Drum-type configuration", "Removable collection tank"],
      rows: [
        ["Collection arrangement", "Drum-type vacuum configuration", "Detachable collection tank"],
        [
          "Material removal",
          "Confirm the model's emptying procedure",
          "Tank is designed to detach for removal",
        ],
        [
          "Existing container integration",
          "Confirm compatibility with the exact model",
          "Confirm tank dimensions and handling requirements",
        ],
        [
          "Hazardous-location use",
          "Verify exact model and certified configuration",
          "Verify exact model and certified configuration",
        ],
        [
          "Best selection basis",
          "Machine and collection-system requirements",
          "Material handling and removal requirements",
        ],
      ],
    },
    {
      type: "p",
      text: "The best option depends on how material is collected, moved, emptied and disposed of. Ask PrestiVac to confirm the configuration against your process.",
    },
    { type: "h2", id: "request-a-drum-vacuum-recommendation", text: "Request a drum vacuum recommendation" },
    {
      type: "p",
      text: "Choosing a drum vacuum involves more than selecting a container size. The material, filtration, collection arrangement, operating environment and disposal process all affect the specification.",
    },
    {
      type: "p",
      text: "Send PrestiVac your application details and the team can help identify a suitable model and provide the documentation needed to evaluate it.",
    },
    { type: "cta", links: [{ label: "Request a Quote", href: "/get-a-quote" }] },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      question: "What is an industrial drum vacuum?",
      answer: "An industrial drum vacuum is a vacuum system configured to collect dust, powders or other production material in a drum-style collection arrangement. Specific designs differ in how the collection container connects to the vacuum and how material is removed.",
    },
    {
      question: "What is the difference between a drum vacuum and a drum-top vacuum?",
      answer: "The terms are sometimes used broadly. A drum-top arrangement generally describes a vacuum head or assembly mounted on a collection drum. An industrial drum-type vacuum may use a different integrated configuration. Confirm the physical arrangement and container compatibility with the manufacturer rather than relying on the product label.",
    },
    {
      question: "Does PrestiVac offer explosion-proof drum vacuums?",
      answer: "PrestiVac publishes a CSA certification scope for specific EX1 HEPA drum-type configurations. The published scope includes Class I, Group D; Class II, Groups E, F and G; and Temperature Code T3C. The exact model, accessories and installation conditions must be checked against the certificate.",
    },
    {
      question: "Is every HEPA drum vacuum explosion-proof?",
      answer: "No. HEPA filtration describes a filtration configuration. It does not establish hazardous-location certification. Certification must be verified separately for the exact vacuum model and complete configuration.",
    },
    {
      question: "Does PrestiVac offer a 55-gallon drum vacuum?",
      answer: "The current catalogue includes an EX1-55 HEPA model. Do not assume that the model designation confirms compatibility with a customer-supplied 55-gallon drum. Contact PrestiVac to confirm the actual collection arrangement, dimensions and capacity.",
    },
    {
      question: "Can an industrial drum vacuum collect combustible metal dust?",
      answer: "Suitability depends on the exact metal, particle characteristics, process conditions, area classification and vacuum configuration. Do not select a vacuum based only on a general description such as metal dust or combustible powder. Provide the material safety data and process details for technical review.",
    },
    {
      question: "Can I use a pneumatic drum vacuum in a hazardous location?",
      answer: "A pneumatic drive does not automatically establish hazardous-location certification or suitability for combustible dust. The complete system, including static control, filtration, collection and accessories, must be evaluated for the application.",
    },
    {
      question: "What information should I provide when requesting a quote?",
      answer: "Provide the material name and safety data sheet, approximate collection volume, required filtration, operating environment, area classification if applicable, preferred collection method and any container or process constraints.",
    },
  ],
  related: [
    { label: "Explosion-proof drum vacuums", href: "/products/explosion-proof-vacuums" },
    { label: "HEPA drum vacuum configurations", href: "/products/hepa-vacuums" },
    { label: "Hazardous-location vacuum certification", href: "/hazardous-location-vacuums" },
    { label: "Drum and container filling systems", href: "/applications/drum-filling" },
    { label: "Combustible dust collection", href: "/guides/dust-explosion-basics" },
  ],
  references: [],
};

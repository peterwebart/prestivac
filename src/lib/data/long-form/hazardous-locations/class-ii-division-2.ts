import type { LongFormContent } from "@/lib/content/long-form";

/**
 * Class II, Division 2: Understanding Combustible Dust Hazardous Locations
 *
 * Source: PrestiVac USA content production document (C-03.2), supplied
 * December 2026. Copy is implemented as supplied. Only the brand spelling is
 * normalised ("Prestivac" -> "PrestiVac"); headings, tables, FAQs and every
 * technical qualification are unchanged. Contextual links are added on phrases
 * already present in the copy.
 *
 * Status: awaiting engineering review. Items to verify are listed in
 * docs/content-implementation/ENGINEERING-REVIEW.md. Add `review` only after
 * a named technical reviewer has approved the page.
 */
export const CLASS_II_DIVISION_2_LONG_FORM: LongFormContent = {
  seo: {
    title: "Class II Division 2: Combustible Dust Hazardous Locations",
    description: "Understand Class II Division 2, how it differs from Division 1, dust groups, equipment markings and industrial vacuum selection.",
  },
  h1: "Class II, Division 2: Understanding Combustible Dust Hazardous Locations",
  intro: "Class II, Division 2 is a North American hazardous-location classification for areas where combustible dust is not normally suspended in the air in quantities sufficient to create an ignitable or explosive mixture, but where dust-related hazards can still occur.",
  blocks: [
    {
      type: "p",
      text: "Dust may become airborne following infrequent equipment malfunction. Accumulated dust can also interfere with the safe operation of electrical equipment or become ignitable under abnormal operating conditions.",
    },
    {
      type: "p",
      text: "For industrial facilities, this distinction matters when selecting electrical equipment, industrial vacuums and dust-control systems. Class II, Division 2 does not mean that combustible dust is harmless or that ordinary equipment is automatically suitable.",
    },
    {
      type: "table",
      head: ["Feature", "Class II, Division 1", "Class II, Division 2"],
      rows: [
        [
          "Combustible dust in air",
          "May be present under normal operating conditions in ignitable or explosive concentrations",
          "Not normally present in such concentrations; may occur following infrequent equipment malfunction",
        ],
        [
          "Dust accumulation",
          "May occur as part of the hazardous conditions",
          "Accumulations may create hazards around electrical equipment",
        ],
        [
          "Equipment failure",
          "May create or contribute to an ignitable atmosphere and ignition source",
          "Abnormal operation or failure may ignite accumulated dust or interfere with heat dissipation",
        ],
        [
          "Equipment selection",
          "Must be suitable for the specific classification and dust",
          "Must also be suitable for the specific classification and dust",
        ],
        [
          "General assumption",
          "Higher likelihood of hazardous dust conditions",
          "Lower likelihood of hazardous dust suspension during normal operation; not a dust-free environment",
        ],
      ],
    },
    {
      type: "p",
      text: "The definitions above are based on [OSHA's 29 CFR 1910.399](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.399).",
    },
    {
      type: "h2",
      id: "class-ii-division-2-definition-and-meaning",
      text: "Class II, Division 2: Definition and Meaning",
    },
    {
      type: "p",
      text: "Under OSHA's 29 CFR 1910.399, Class II locations are hazardous because of the presence of combustible dust.",
    },
    {
      type: "p",
      text: "A Class II, Division 2 location is one where combustible dust is not normally suspended in the air in sufficient quantities to create explosive or ignitable mixtures, and dust accumulations are normally insufficient to interfere with the operation of electrical equipment.",
    },
    {
      type: "p",
      text: "However, dust may become suspended following infrequent malfunctioning of handling or processing equipment. Resulting accumulations may also interfere with safe heat dissipation from electrical equipment or become ignitable through abnormal operation or equipment failure.",
    },
    { type: "p", text: "Examples of conditions that may be relevant include:" },
    {
      type: "ul",
      items: [
        "Dust escaping from processing equipment during abnormal operation.",
        "Accumulation of combustible dust on or near electrical equipment.",
        "Areas adjacent to [Class II, Division 1 locations](/hazardous-locations/class-ii-division-1).",
        "Equipment exposed to dust deposits that could affect safe operation.",
      ],
    },
    {
      type: "p",
      text: "The classification must be determined through the applicable facility assessment and electrical code requirements. It should not be assigned based on a general description of the production process.",
    },
    { type: "h2", id: "class-ii-division-1-vs-division-2", text: "Class II, Division 1 vs. Division 2" },
    {
      type: "p",
      text: "The principal difference is the likelihood and conditions under which combustible dust may be suspended in the air.",
    },
    { type: "h3", text: "Class II, Division 1" },
    {
      type: "p",
      text: "A Class II, Division 1 location includes areas where combustible dust may be suspended in the air during normal operating conditions in quantities sufficient to produce ignitable or explosive mixtures.",
    },
    {
      type: "p",
      text: "It also includes certain locations where equipment failure or abnormal operation could create such mixtures and potentially provide an ignition source.",
    },
    { type: "h3", text: "Class II, Division 2" },
    {
      type: "p",
      text: "A Class II, Division 2 location generally has a lower likelihood of dangerous dust concentrations being suspended in the air during normal operation.",
    },
    {
      type: "p",
      text: "However, dust may become airborne because of infrequent equipment malfunction. Accumulated dust may also affect electrical equipment or create an ignition hazard under abnormal conditions.",
    },
    {
      type: "callout",
      text: "**Important:** Division 2 is not equivalent to an unclassified or dust-free area. It remains a hazardous-location classification with equipment and installation requirements.",
    },
    {
      type: "h2",
      id: "what-types-of-facilities-may-have-class-ii-division-2-areas",
      text: "What Types of Facilities May Have Class II, Division 2 Areas?",
    },
    {
      type: "p",
      text: "The classification depends on the actual process, equipment, dust characteristics and facility conditions. It should not be assigned to an entire industry automatically.",
    },
    { type: "p", text: "Potential assessment areas can include:" },
    {
      type: "ul",
      items: [
        "[Grain and food-processing facilities](/industries/food-beverage).",
        "Powder handling and packaging operations.",
        "Chemical manufacturing.",
        "Pharmaceutical production.",
        "Plastics and polymer processing.",
        "Woodworking and material processing.",
        "Metalworking and powder-handling operations.",
        "Warehousing areas near combustible-dust processes.",
      ],
    },
    {
      type: "p",
      text: "The presence of one of these activities does not automatically establish a Division 2 classification. A qualified assessment must consider where dust is generated, how it is contained, where it may accumulate and what could happen during abnormal operation.",
    },
    { type: "h2", id: "dust-groups-in-class-ii-locations", text: "Dust Groups in Class II Locations" },
    {
      type: "p",
      text: "North American Class II classifications use [dust groups](/hazardous-locations/class-ii-groups-e-f-g) to identify relevant combustible-dust characteristics.",
    },
    { type: "p", text: "The traditional group designations include:" },
    {
      type: "table",
      head: ["Group", "General material category"],
      rows: [
        [
          "Group E",
          "[Combustible metal dusts](/materials/combustible-metal-dust), including certain conductive metal dusts",
        ],
        ["Group F", "Carbonaceous dusts, including coal and coke dust"],
        [
          "Group G",
          "Other combustible dusts, including certain grain, flour, starch, plastic and chemical dusts",
        ],
      ],
    },
    {
      type: "p",
      text: "These descriptions are general examples, not a substitute for determining the actual dust group and applicable equipment requirements.",
    },
    {
      type: "p",
      text: "Material composition matters. A dust containing multiple substances may require a more detailed evaluation than its common trade name suggests.",
    },
    {
      type: "h2",
      id: "equipment-requirements-for-class-ii-division-2",
      text: "Equipment Requirements for Class II, Division 2",
    },
    {
      type: "p",
      text: "Electrical equipment installed in hazardous locations must be appropriate for the classification and the hazards of the specific material.",
    },
    {
      type: "p",
      text: "[OSHA's 29 CFR 1910.307](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.307) addresses electrical installations in hazardous classified locations. It recognizes several protection techniques for equipment in Class II, Division 2 locations, including:",
    },
    {
      type: "ul",
      items: [
        "[Dust-ignition-proof equipment](/glossary#dust-ignition-proof), where approved for the location.",
        "Dust-tight equipment, where approved for the location.",
        "Purged and pressurized equipment, where approved.",
        "Other permitted protection techniques that meet the applicable requirements.",
      ],
    },
    {
      type: "p",
      text: "The regulation also permits certain general-purpose equipment or general-purpose enclosures in Division 2 locations when the employer can demonstrate that the equipment does not constitute an ignition source under normal operating conditions.",
    },
    {
      type: "p",
      text: "This is not a blanket exemption for ordinary industrial equipment. Suitability must be demonstrated for the actual equipment and application.",
    },
    {
      type: "h2",
      id: "selecting-an-industrial-vacuum-for-class-ii-division-2",
      text: "Selecting an Industrial Vacuum for Class II, Division 2",
    },
    {
      type: "p",
      text: "Industrial vacuum selection should begin with the material and the facility classification, not simply the product description.",
    },
    {
      type: "p",
      text: "A vacuum marketed as industrial, dust-tight, HEPA or explosion-proof is not automatically suitable for every Class II, Division 2 application.",
    },
    { type: "h3", text: "1. Confirm the Facility Classification" },
    {
      type: "p",
      text: "Obtain the facility's hazardous-area classification documentation. Confirm that the specific work area is classified as Class II, Division 2 and identify the applicable dust group.",
    },
    {
      type: "p",
      text: "Do not assume that the classification of an adjacent room or production area applies to the vacuum's intended operating location.",
    },
    { type: "h3", text: "2. Identify the Material" },
    {
      type: "p",
      text: "Determine the exact material being collected. Review its composition, safety data sheet and available combustible-dust information.",
    },
    { type: "p", text: "Different dusts can have different ignition, combustion and handling characteristics." },
    { type: "h3", text: "3. Review the Complete Vacuum Configuration" },
    { type: "p", text: "Consider the entire machine, including:" },
    {
      type: "ul",
      items: [
        "Motor and electrical components.",
        "Controls and switching equipment.",
        "Enclosure and collection container.",
        "Filtration system.",
        "Hoses, fittings and accessories.",
        "Grounding and bonding provisions, where applicable.",
        "Operating and maintenance requirements.",
      ],
    },
    {
      type: "p",
      text: "A motor's protection marking does not automatically establish that the complete vacuum is suitable.",
    },
    { type: "h3", text: "4. Verify the Equipment Documentation" },
    {
      type: "p",
      text: "Request the manufacturer's [certification or technical documentation](/hazardous-locations/ul-1203) for the exact model and configuration.",
    },
    {
      type: "p",
      text: "Verify the applicable classification, dust group, protection technique, operating limits and conditions of use.",
    },
    { type: "h3", text: "5. Evaluate Filtration Separately" },
    { type: "p", text: "Filtration efficiency and hazardous-location protection are separate considerations." },
    {
      type: "p",
      text: "[HEPA filtration may be appropriate](/guides/how-to-select-hepa-filtration) for controlling fine airborne particles in certain applications, but a HEPA filter alone does not establish combustible-dust suitability or hazardous-location approval.",
    },
    { type: "h3", text: "6. Confirm Operating and Maintenance Procedures" },
    {
      type: "p",
      text: "The facility should have procedures for inspection, cleaning, maintenance and material handling that are appropriate for the actual dust hazard and equipment documentation.",
    },
    {
      type: "p",
      text: "The vacuum should be included in the facility's overall dust-control strategy, not treated as a standalone explosion-protection system.",
    },
    {
      type: "h2",
      id: "is-a-division-1-vacuum-suitable-for-division-2",
      text: "Is a Division 1 Vacuum Suitable for Division 2?",
    },
    {
      type: "p",
      text: "OSHA 29 CFR 1910.307(e) states that equipment approved for a Division 1 location may be installed in a Division 2 location of the same class and group.",
    },
    {
      type: "p",
      text: "However, this should not be interpreted as automatic approval of every Division 1-labelled vacuum in every Division 2 application.",
    },
    {
      type: "p",
      text: "The exact product approval, group, complete configuration and installation conditions must still be verified.",
    },
    {
      type: "h2",
      id: "does-class-ii-division-2-mean-a-regular-vacuum-can-be-used",
      text: "Does Class II, Division 2 Mean a Regular Vacuum Can Be Used?",
    },
    {
      type: "p",
      text: "No. A Division 2 classification does not automatically make a conventional shop vacuum or general-purpose industrial vacuum suitable.",
    },
    {
      type: "p",
      text: "The electrical equipment provisions allow certain general-purpose equipment in Division 2 locations only when the employer can demonstrate that it does not constitute a source of ignition under normal operating conditions.",
    },
    {
      type: "p",
      text: "That determination must account for the actual equipment, dust and application. The equipment's collection system, filtration, construction and operating conditions also require consideration.",
    },
    {
      type: "h2",
      id: "class-ii-division-2-and-dust-collection-important-distinctions",
      text: "Class II, Division 2 and Dust Collection: Important Distinctions",
    },
    {
      type: "p",
      text: "A facility's hazardous-area classification and the suitability of a dust collection system are related but separate engineering questions.",
    },
    {
      type: "p",
      text: "A vacuum may be used for housekeeping, material recovery or source collection. Each application can introduce different considerations, including:",
    },
    {
      type: "ul",
      items: [
        "The dust's combustible characteristics.",
        "Whether the dust is suspended or accumulated.",
        "The location of the vacuum during operation.",
        "Potential ignition sources.",
        "The equipment's certification and configuration.",
        "Whether dust is transported through hoses or collected in a container.",
        "The location and design of the overall dust collection system.",
      ],
    },
    {
      type: "p",
      text: "A facility should not assume that equipment approved for a particular room is automatically suitable for every process connection, collection point or material-handling operation.",
    },
    {
      type: "h2",
      id: "discuss-your-industrial-dust-collection-application-with-prestiv",
      text: "Discuss Your Industrial Dust Collection Application with PrestiVac",
    },
    {
      type: "p",
      text: "Selecting a vacuum for a Class II, Division 2 environment requires matching the equipment to the actual dust, hazardous-area classification and operating conditions.",
    },
    {
      type: "p",
      text: "PrestiVac can help review your application requirements and identify the technical documentation needed for equipment selection.",
    },
    { type: "p", text: "When contacting PrestiVac, provide:" },
    {
      type: "ul",
      items: [
        "The material or dust being collected.",
        "The facility's hazardous-location classification.",
        "The applicable dust group, if established.",
        "The collection process and operating conditions.",
        "Any available safety data sheets or engineering documentation.",
      ],
    },
    { type: "cta", links: [{ label: "Contact PrestiVac for a Technical Consultation", href: "/contact" }] },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      question: "What does Class II, Division 2 mean?",
      answer: "It identifies a hazardous location where combustible dust is not normally suspended in the air in sufficient quantities to create ignitable or explosive mixtures, but dust may become airborne following infrequent equipment malfunction or accumulate around electrical equipment.",
    },
    {
      question: "Is Class II, Division 2 dangerous?",
      answer: "It is still a hazardous-location classification. Combustible dust may accumulate, become airborne under abnormal conditions or create an ignition hazard around electrical equipment.",
    },
    {
      question: "What is the difference between Class II Division 1 and Division 2?",
      answer: "Division 1 includes locations where combustible dust may be suspended in ignitable or explosive concentrations under normal operating conditions or under specified equipment-failure conditions. Division 2 describes locations where such suspended concentrations are not normally expected, although abnormal conditions and dust accumulation can still create hazards.",
    },
    {
      question: "Does Class II Division 2 require explosion-proof equipment?",
      answer: "Not necessarily. Applicable electrical codes recognize different protection techniques for Division 2 equipment. The correct equipment must be selected according to the classification, dust group, applicable requirements and actual conditions of use.",
    },
    {
      question: "Can a regular industrial vacuum be used in a Class II Division 2 area?",
      answer: "Not automatically. Its suitability must be evaluated for the specific dust, operating conditions, equipment construction and applicable electrical requirements.",
    },
    {
      question: "Is a dust-tight vacuum suitable for Class II Division 2?",
      answer: "Not automatically. Dust-tight construction is one recognized protection technique for certain electrical equipment in Division 2 locations, but the complete vacuum and its application must be evaluated.",
    },
    {
      question: "Can Class II Division 1 equipment be used in a Division 2 area?",
      answer: "OSHA 29 CFR 1910.307(e) permits equipment approved for Division 1 to be installed in Division 2 of the same class and group. The exact approval and installation conditions must still be confirmed.",
    },
    {
      question: "What are Groups E, F and G?",
      answer: "They are dust group designations used in the North American Class II hazardous-location system. They identify different categories of combustible dust. The correct group must be established for the actual material and verified against equipment documentation.",
    },
    {
      question: "Does HEPA filtration make a vacuum safe for combustible dust?",
      answer: "No. HEPA filtration addresses particle capture. It does not independently establish ignition protection, hazardous-location approval or suitability for combustible-dust collection.",
    },
    {
      question: "Who determines whether an area is Class II, Division 2?",
      answer: "The classification should be established and documented by qualified personnel using the applicable electrical code, process information, material characteristics and facility conditions.",
    },
  ],
  related: [
    { label: "UL 1203 equipment requirements", href: "/hazardous-locations/ul-1203" },
    { label: "Combustible dust explosion hazards", href: "/guides/dust-explosion-basics" },
    { label: "Metal dust hazards", href: "/materials/combustible-metal-dust" },
    { label: "Flour dust explosion risks", href: "/materials/flour-dust" },
    { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
    { label: "North American and ATEX classifications", href: "/hazardous-locations/atex-vs-north-american" },
    { label: "Class II Div 1 vs Div 2", href: "/hazardous-locations/class-ii-division-1-vs-division-2" },
  ],
  references: [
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

import type { MaterialGuideData } from "@/components/templates/material-guide";

/**
 * Is Nickel Dust Hazardous? Understanding Nickel Exposure and Collection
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
export const nickelDustGuide: MaterialGuideData = {
  format: "long-form",
  slug: "nickel-dust",
  name: "Nickel Dust",
  groupCrumb: { label: "Metal Dusts", anchor: "metal-dusts" },
  recommended: ["explosion-proof-vacuums", "hepa-vacuums", "industrial-vacuums", "central-vacuum-systems"],
  content: {
    seo: {
      title: "Is Nickel Dust Hazardous? Health Risks & Industrial Vacuuming",
      description: "Is nickel dust hazardous? Understand nickel metal and compound exposure, respiratory and skin risks, grinding and machining dust, and industrial nickel dust collection.",
    },
    h1: "Is Nickel Dust Hazardous? Understanding Nickel Exposure and Collection",
    intro: "Yes. Nickel dust can present significant occupational health hazards, and the risk depends on the specific nickel material and exposure conditions. Nickel metal and different nickel compounds do not all have identical hazard classifications. Airborne nickel particulate generated during grinding, machining, welding, casting or processing can expose workers through inhalation, while some nickel compounds are recognized carcinogenic hazards.",
    blocks: [
      {
        type: "p",
        text: "Facilities handling nickel-bearing materials should identify the exact chemical form and control dust and fume exposure using appropriate workplace measures.",
      },
      { type: "h2", id: "is-nickel-dust-toxic", text: "Is nickel dust toxic?" },
      { type: "p", text: "Nickel dust can be hazardous, but the answer depends on what type of nickel is present." },
      {
        type: "p",
        text: "Nickel metal, nickel oxide, nickel salts and other nickel compounds have different chemical and toxicological properties. Their classifications, exposure limits and control requirements may differ.",
      },
      {
        type: "p",
        text: "NIOSH identifies inhalation, ingestion and skin or eye contact as potential exposure routes for nickel metal and other nickel compounds. Its [Pocket Guide](https://www.cdc.gov/niosh/npg/npgd0445.html) also identifies respiratory effects, skin sensitization and potential occupational carcinogenicity.",
      },
      {
        type: "p",
        text: "Some nickel compounds are associated with increased risks of lung and nasal cancer. Do not automatically assign the same carcinogenic classification to every nickel-bearing material.",
      },
      {
        type: "p",
        text: "The exact material identity and current SDS are essential before evaluating nickel dust hazards.",
      },
      { type: "h2", id: "what-is-nickel-dust", text: "What is nickel dust?" },
      {
        type: "p",
        text: "Nickel dust is particulate containing nickel, generated through processes such as grinding, cutting, machining, polishing, crushing, powder handling and metal processing.",
      },
      { type: "p", text: "The material may consist of:" },
      {
        type: "ul",
        items: [
          "Elemental nickel particles.",
          "Nickel alloy particulate.",
          "Nickel oxide or other nickel compounds.",
          "Mixed metal dust containing nickel.",
          "Residues from plating, coating or finishing operations.",
        ],
      },
      {
        type: "p",
        text: "These materials should not be treated as chemically identical. Their composition can influence health hazards, exposure limits, reactivity and collection requirements.",
      },
      {
        type: "h2",
        id: "what-are-the-health-hazards-of-nickel-dust",
        text: "What are the health hazards of nickel dust?",
      },
      { type: "h3", text: "1. Inhalation exposure" },
      {
        type: "p",
        text: "Airborne nickel particulate can be inhaled during grinding, machining, polishing, powder handling and other operations.",
      },
      {
        type: "p",
        text: "The health effects depend on the nickel form, particle characteristics, airborne concentration and duration of exposure.",
      },
      { type: "h3", text: "2. Respiratory effects" },
      {
        type: "p",
        text: "NIOSH identifies respiratory effects associated with nickel exposure, including allergic asthma and pneumonitis.",
      },
      {
        type: "p",
        text: "Fine airborne particles can travel beyond the immediate work area if they are not adequately controlled.",
      },
      { type: "h3", text: "3. Skin sensitization" },
      {
        type: "p",
        text: "Nickel exposure can cause skin sensitization and allergic contact dermatitis in susceptible individuals.",
      },
      {
        type: "p",
        text: "Workers may be exposed through direct contact with nickel-bearing materials, contaminated surfaces, tools, clothing or collected residues.",
      },
      { type: "h3", text: "4. Cancer-related hazards" },
      {
        type: "p",
        text: "Certain nickel compounds are established occupational carcinogenic hazards. Metallic nickel also has a distinct hazard classification and is not interchangeable with nickel compounds.",
      },
      {
        type: "p",
        text: "The [US National Cancer Institute](https://www.cancer.gov/about-cancer/causes-prevention/risk/substances/nickel) explains that occupational exposure to nickel and nickel compounds can occur in mining, smelting, welding, casting and grinding. It identifies increased lung and nasal cancer risks associated with exposure to various nickel compounds.",
      },
      {
        type: "p",
        text: "For workplace decisions, use the exact chemical identity and the applicable classification, exposure limits and regulatory requirements.",
      },
      { type: "h3", text: "5. Metal fumes from high-temperature processes" },
      {
        type: "p",
        text: "Welding, thermal cutting, melting and other high-temperature operations can produce metal fumes rather than only settled dust.",
      },
      {
        type: "p",
        text: "A vacuum selected for collecting floor dust should not automatically be treated as suitable for capturing welding or thermal-process fumes. Source-capture ventilation and other controls may be required.",
      },
      { type: "h2", id: "is-nickel-dust-combustible", text: "Is nickel dust combustible?" },
      { type: "p", text: "Nickel's fire behavior depends on its physical form and material characteristics." },
      {
        type: "p",
        text: "NIOSH describes nickel metal as a combustible solid. It also notes that nickel sponge catalyst may ignite spontaneously in air.",
      },
      {
        type: "p",
        text: "This does not mean every nickel-bearing dust, alloy or compound has the same ignition behavior. Powder characteristics, particle size, surface condition, impurities and process history can influence the hazard.",
      },
      {
        type: "p",
        text: "OSHA notes that [finely divided metal dusts](/materials/combustible-metal-dust) can present fire and deflagration hazards, and that metal dust hazards may require material-specific evaluation.",
      },
      {
        type: "p",
        text: "Do not assume nickel dust is noncombustible simply because a bulk nickel component is stable under ordinary conditions. Equally, do not classify every nickel compound or nickel alloy dust as explosible without evidence.",
      },
      {
        type: "p",
        text: "For a specific process, review the SDS and obtain appropriate [combustible-dust testing or specialist assessment](/guides/dust-hazard-analysis) where needed.",
      },
      { type: "h2", id: "where-is-nickel-dust-generated", text: "Where is nickel dust generated?" },
      {
        type: "table",
        head: ["Operation", "Potential nickel-bearing material"],
        rows: [
          ["Nickel alloy machining", "Metal chips and fine particulate"],
          ["Grinding and polishing", "Fine metal dust"],
          ["Welding and thermal cutting", "Metal fumes and process residues"],
          ["Casting and foundry work", "Dust, fines and potentially fumes"],
          ["Powder metallurgy", "Nickel powder and mixed metal powders"],
          ["Battery material manufacturing", "Nickel-bearing powders and compounds"],
          ["Plating and finishing", "Nickel-bearing residues and process materials"],
          ["Recycling", "Mixed nickel-bearing dust and metal fines"],
        ],
      },
      { type: "p", text: "The exact material and exposure conditions vary considerably between these operations." },
      {
        type: "h2",
        id: "nickel-metal-versus-nickel-compounds-why-the-distinction-matters",
        text: "Nickel metal versus nickel compounds: why the distinction matters",
      },
      {
        type: "p",
        text: "A nickel-containing material should be identified by its actual chemical form rather than by the word \"nickel\" alone.",
      },
      {
        type: "table",
        head: ["Material", "Important consideration"],
        rows: [
          ["Elemental nickel metal", "Has its own occupational exposure and hazard profile"],
          ["Nickel alloys", "Composition varies; other alloying elements may add hazards"],
          ["Nickel oxide", "A nickel compound with its own SDS and classification"],
          ["Nickel salts", "Different solubility and toxicity profiles depending on the compound"],
          ["Mixed nickel-bearing dust", "Must be evaluated according to all relevant constituents"],
          [
            "Nickel fumes",
            "Generated by thermal processes; exposure controls differ from settled-dust collection",
          ],
        ],
      },
      {
        type: "p",
        text: "A generic nickel SDS may not describe the material being processed at a particular facility.",
      },
      { type: "h2", id: "how-should-nickel-dust-be-collected", text: "How should nickel dust be collected?" },
      {
        type: "p",
        text: "Nickel-bearing dust should be collected using a method selected for its exact composition, exposure hazards and process conditions.",
      },
      { type: "p", text: "Before selecting equipment, assess:" },
      {
        type: "p",
        text: "**Material identity:** Determine whether the dust contains elemental nickel, a nickel alloy, nickel oxide, a nickel salt or a mixture.",
      },
      {
        type: "p",
        text: "**SDS and exposure limits:** Review the current SDS and the applicable occupational exposure limits for the identified substance.",
      },
      {
        type: "p",
        text: "**Particle characteristics:** Establish particle size, dust loading, moisture, surface condition and whether the material includes other metals or contaminants.",
      },
      {
        type: "p",
        text: "**Exposure-control objective:** Determine whether the task requires source capture, collection of settled dust, process recovery or general housekeeping.",
      },
      {
        type: "p",
        text: "**Filtration:** Select filtration appropriate to the particulate and required exposure-control objective. A filter rating alone does not establish the suitability of the complete vacuum.",
      },
      {
        type: "p",
        text: "**Equipment design:** Assess the vacuum's seals, airflow path, filter arrangement, collection container, electrical components and other design features.",
      },
      {
        type: "p",
        text: "**Combustibility:** Determine whether the actual dust presents a fire or explosion hazard. If so, the collection system must be evaluated for that specific combustible-metal hazard.",
      },
      {
        type: "p",
        text: "**Waste handling:** Recovered nickel-bearing dust may require special handling or disposal depending on its composition and applicable regulations.",
      },
      {
        type: "h2",
        id: "choosing-an-industrial-vacuum-for-nickel-dust",
        text: "Choosing an industrial vacuum for nickel dust",
      },
      {
        type: "table",
        head: ["Selection factor", "What to verify"],
        rows: [
          ["Chemical form", "Elemental nickel, alloy, oxide, salt or mixed dust"],
          ["Exposure hazard", "Applicable occupational exposure requirements"],
          ["Particle characteristics", "Fine dust, chips, fines or mixed particulate"],
          ["Process", "Grinding, machining, welding, powder handling or recycling"],
          ["Filtration", "Appropriate filtration and containment for the application"],
          ["Filter maintenance", "Safe maintenance and dust-handling procedures"],
          ["Combustibility", "Material-specific fire and explosion assessment"],
          ["Collection capacity", "Recovery volume and material handling"],
          ["Fume control", "Whether source-capture ventilation is needed instead of general dust vacuuming"],
        ],
      },
      {
        type: "p",
        text: "A vacuum suitable for collecting settled nickel-bearing particulate is not necessarily suitable for collecting hot fumes or every type of nickel powder.",
      },
      {
        type: "h2",
        id: "industries-that-may-need-nickel-dust-recovery",
        text: "Industries that may need nickel dust recovery",
      },
      {
        type: "ul",
        items: [
          "[Aerospace and specialty alloy manufacturing](/industries/aerospace)",
          "Stainless steel and alloy processing",
          "Metal fabrication and machining",
          "[Foundries and casting operations](/industries/foundry)",
          "[Battery materials manufacturing](/industries/battery)",
          "Powder metallurgy",
          "Nickel plating and surface finishing",
          "Metal recycling and recovery",
          "Industrial maintenance",
        ],
      },
      {
        type: "h2",
        id: "need-an-industrial-vacuum-for-nickel-dust-collection",
        text: "Need an industrial vacuum for nickel dust collection?",
      },
      {
        type: "p",
        text: "Nickel dust applications require a material-specific evaluation because elemental nickel, nickel alloys and nickel compounds can have different health and fire hazards.",
      },
      { type: "p", text: "To discuss an industrial vacuum application with PrestiVac, provide:" },
      {
        type: "ul",
        items: [
          "The exact nickel material or alloy grade.",
          "The current SDS.",
          "The process generating the dust.",
          "Whether the material is powder, settled dust, chips or fume.",
          "The expected collection volume.",
          "Any available exposure assessment or combustible-dust test results.",
        ],
      },
      { type: "p", text: "[Contact PrestiVac](/contact) to discuss your nickel dust recovery requirements." },
    ],
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        question: "Is nickel dust toxic?",
        answer: "Nickel dust can be hazardous. The specific health risk depends on whether the material is nickel metal, an alloy or a nickel compound, as well as the exposure route and concentration.",
      },
      {
        question: "Is nickel dust carcinogenic?",
        answer: "Certain nickel compounds are established occupational carcinogenic hazards. Metallic nickel has a separate classification. Identify the exact material and consult its current SDS and applicable occupational guidance rather than applying one classification to every nickel-containing dust.",
      },
      {
        question: "Is nickel metal dust combustible?",
        answer: "NIOSH describes nickel metal as a combustible solid. Fine nickel particles and specialized nickel materials may present additional hazards depending on their characteristics. Evaluate the exact dust rather than relying on the behavior of bulk metal.",
      },
      {
        question: "Can grinding nickel create hazardous dust?",
        answer: "Yes. Grinding and machining can release airborne nickel-bearing particulate. The composition of the alloy, particle characteristics and exposure conditions should be assessed.",
      },
      {
        question: "Can welding nickel create toxic fumes?",
        answer: "Welding and other high-temperature processes can generate metal fumes. The fume composition depends on the base metal, consumables, coatings and process. Appropriate source-capture and exposure controls should be evaluated.",
      },
      {
        question: "What is the difference between nickel dust and nickel oxide dust?",
        answer: "Nickel metal dust consists of elemental nickel particles. Nickel oxide dust consists of a chemical compound of nickel and oxygen. Their hazard classifications and exposure considerations are not necessarily the same.",
      },
      {
        question: "Can an industrial vacuum collect nickel dust?",
        answer: "An industrial vacuum may be suitable for certain nickel dust applications, provided its design and configuration are appropriate for the material, exposure-control objective and any identified fire or explosion hazards.",
      },
      {
        question: "Is HEPA filtration enough for nickel dust?",
        answer: "Not by itself. Filtration must be considered as part of a complete collection system, including seals, airflow, filter maintenance, collection containment and the intended application. The actual exposure-control requirements must be verified.",
      },
      {
        question: "Can nickel dust be mixed with other metal dust?",
        answer: "Do not assume that mixed metal dust has the same properties as each individual metal. The mixture's composition and potential interactions should be assessed before choosing a collection method.",
      },
    ],
    related: [
      { label: "Combustible metal dust", href: "/materials/combustible-metal-dust" },
      { label: "Explosion-proof industrial vacuums", href: "/products/explosion-proof-vacuums" },
      { label: "Metal dust recovery guide", href: "/guides/vacuum-for-metal-dust" },
      { label: "HEPA filtration guide", href: "/guides/how-to-select-hepa-filtration" },
      { label: "Industrial vacuum systems", href: "/products/industrial-vacuums" },
      { label: "Class II Groups E, F & G", href: "/hazardous-locations/class-ii-groups-e-f-g" },
      { label: "Graphite Dust guide", href: "/materials/graphite-dust" },
    ],
    references: [
      {
        title: "NIOSH Pocket Guide to Chemical Hazards: Nickel metal and other compounds (as Ni)",
        publisher: "NIOSH",
        href: "https://www.cdc.gov/niosh/npg/npgd0445.html",
      },
      {
        title: "Nickel Compounds",
        publisher: "National Cancer Institute",
        href: "https://www.cancer.gov/about-cancer/causes-prevention/risk/substances/nickel",
      },
      {
        title: "Combustible Dust: An Explosion Hazard",
        publisher: "OSHA",
        href: "https://www.osha.gov/combustible-dust",
      },
    ],
  },
};

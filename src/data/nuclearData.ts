/** A citable source behind an entry's facts. */
export interface SourceRef {
  label: string;
  url: string;
}

/**
 * Provenance shared by every entry: where the facts come from and when they were last checked.
 * `lastChecked` is 'YYYY-MM'. `checkNote` flags anything that could not be re-verified at that review.
 */
export interface Provenance {
  sources: SourceRef[];
  lastChecked: string;
  checkNote?: string;
}

/** Month of the most recent full fact review. Bump it, entry by entry, as each one is re-checked. */
export const LAST_REVIEW = '2026-12';
/** Recommended interval between full reviews, in months. */
export const REVIEW_INTERVAL_MONTHS = 12;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-12' -> 'Dec 2026' */
export function formatChecked(yyyyMm: string): string {
  const [y, m] = yyyyMm.split('-').map(Number);
  return m >= 1 && m <= 12 ? `${MONTHS[m - 1]} ${y}` : yyyyMm;
}

/** True when an entry's last check is older than the review interval. */
export function isStale(yyyyMm: string, now: Date = new Date()): boolean {
  const [y, m] = yyyyMm.split('-').map(Number);
  const monthsElapsed = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  return monthsElapsed > REVIEW_INTERVAL_MONTHS;
}

const SRC = {
  urencoExpansion2025: { label: 'Urenco: further capacity expansion in NL (2025)', url: 'https://www.urenco.com/news/nederland/2025/further-capacity-expansion-at-urencos-site-in-the-netherlands' },
  wnnUrencoDoubles: { label: 'WNN: Urenco doubles Dutch expansion plans', url: 'https://wnn.world-nuclear.org/articles/urenco-doubles-expansion-plans-for-uranium-enrichment-in-the-netherlands' },
  wnaEnrichment: { label: 'WNA: Uranium enrichment', url: 'https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/uranium-enrichment' },
  wnaHaleu: { label: 'WNA: HALEU', url: 'https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/high-assay-low-enriched-uranium-haleu' },
  urencoCapenhurstLeuPlus: { label: 'Urenco: Capenhurst LEU+ first trial (2026)', url: 'https://www.urenco.com/news/global/2026/urenco-plant-produces-leu-in-first-trial' },
  rijksoverheidEpz: { label: 'Rijksoverheid: State acquires Borssele shares (Sept 2026)', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/23/nederlandse-staat-neemt-aandelen-kerncentrale-borssele-over' },
  wnnBorsseleLaw: { label: 'WNN: Amendment paves way for Borssele continued operation', url: 'https://world-nuclear-news.org/articles/legislative-amendment-paves-way-for-continued-operation-of-borssele' },
  eersteKamer36847: { label: 'Eerste Kamer: bill 36847 (bedrijfsduurverlenging)', url: 'https://www.eerstekamer.nl/wetsvoorstel/36847_bedrijfsduurverlenging' },
  epz: { label: 'EPZ (operator)', url: 'https://www.epz.nl' },
  wnnNewBuildDelay: { label: 'WNN: Dutch new-build timeline set to slip', url: 'https://world-nuclear-news.org/articles/delays-appearing-in-dutch-nuclear-new-build-plans' },
  neiFeedStudies: { label: 'NEI Magazine: Netherlands signs FEED study contracts', url: 'https://www.neimagazine.com/news/netherlands-signs-feed-study-contracts/' },
  nrgFacilities: { label: 'NRG|PALLAS (HFR operator)', url: 'https://www.nrgpallas.com/' },
  pallasProgramme: { label: 'NRG|PALLAS: about the PALLAS programme', url: 'https://www.nrgpallas.com/pallas-programme/about-the-programme' },
  wnnHeuTargets: { label: 'WNN: Dutch research reactor ends use of HEU targets', url: 'https://world-nuclear-news.org/articles/dutch-research-reactor-ends-use-of-heu-targets' },
  neiCuriumLu177: { label: 'NEI Magazine: Curium extends irradiation partnership', url: 'https://www.neimagazine.com/news/curium-extends-irradiation-partnership-with-nrg-i-pallas/' },
  curium: { label: 'Curium', url: 'https://www.curiumpharma.com' },
  rivmIsotopes: { label: 'RIVM report 2020-0171 (medical isotopes)', url: 'https://www.rivm.nl/bibliotheek/rapporten/2020-0171.pdf' },
  covra: { label: 'COVRA', url: 'https://www.covra.nl' },
  cyclotronVu: { label: 'BV Cyclotron VU', url: 'https://www.cyclotron.nl' },
  technopolisCyclotrons: { label: 'Technopolis (2022): Medical isotope production using local cyclotrons, Table 5', url: 'https://technopolis-group.com/wp-content/uploads/2022/06/TechnopolisGroupMedicalisotopeproductionusinglocalcyclotrons2022-4.pdf' },
  rivmCyclotrons: { label: 'RIVM report 2023-0233 (cyclotrons in NL, §3.1)', url: 'https://www.rivm.nl/bibliotheek/rapporten/2023-0233.pdf' },
  tennet: { label: 'TenneT', url: 'https://www.tennet.eu' },
} satisfies Record<string, SourceRef>;

/**
 * Facts most likely to go out of date. Re-check these first at every review
 * (they are also listed in the National Briefing so readers can see their age).
 */
export interface WatchlistItem {
  topic: string;
  current: string;
  shownIn: string;
  source: SourceRef;
  lastChecked: string;
}

export const FACT_WATCHLIST: WatchlistItem[] = [
  {
    topic: 'Borssele ownership',
    current: 'State agreed to buy 70% of EPZ (Sept 2026, pending approval); RWE keeps 30%',
    shownIn: 'Borssele dossier · National Briefing',
    source: SRC.rijksoverheidEpz,
    lastChecked: LAST_REVIEW,
  },
  {
    topic: 'Borssele operating life',
    current: '2033 legal closure date removed (2026); aim 2054; new permit still needed (EPZ application expected 2027)',
    shownIn: 'Borssele dossier · National Briefing',
    source: SRC.wnnBorsseleLaw,
    lastChecked: LAST_REVIEW,
  },
  {
    topic: 'New nuclear power plants',
    current: 'NEO NL; design studies with Westinghouse & EDF (Aug 2026); site pending; first unit after 2035',
    shownIn: 'Facility Directory (New Build) · National Briefing',
    source: SRC.wnnNewBuildDelay,
    lastChecked: LAST_REVIEW,
  },
  {
    topic: 'Urenco Almelo capacity',
    current: '~5,000 tSWU/yr; ~+750 tSWU from 2027, second hall from ~2030 (≈+1,500 total)',
    shownIn: 'Urenco dossier · National Briefing',
    source: SRC.urencoExpansion2025,
    lastChecked: LAST_REVIEW,
  },
  {
    topic: 'PALLAS reactor',
    current: 'Under construction in Petten; operation expected in the 2030s',
    shownIn: 'NRG PALLAS dossier · Facility Directory',
    source: SRC.pallasProgramme,
    lastChecked: LAST_REVIEW,
  },
  {
    topic: 'HALEU for research reactors',
    current: 'Sourced abroad (not Almelo); Urenco Capenhurst HALEU expected early 2030s',
    shownIn: 'European partners dossier · fuel pathways',
    source: SRC.wnaHaleu,
    lastChecked: LAST_REVIEW,
  },
];

export interface HubData extends Provenance {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  type: 'hub' | 'peripheral';
  category: 'enrichment' | 'generation' | 'research' | 'waste' | 'upstream' | 'downstream';
  tag: string;
  color: string;
  strokeColor: string;
  glowFilter: string;
  laymanSummary: string;
  shortDesc: string;
  fullDesc: string;
  feedstock: string[];
  outputs: string[];
  annualCapacity: string;
  keyFacts: { label: string; value: string }[];
  coordinates: { x: number; y: number; width: number; height: number };
}

/** Tracks without their own sources fall back to the sources of the facilities they connect. */
export interface FlowTrack extends Partial<Pick<Provenance, 'sources' | 'checkNote'>> {
  lastChecked: string;
  id: string;
  sourceId: string;
  targetId: string;
  flowType: 'fuel' | 'electricity' | 'waste' | 'medical';
  label: string;
  sublabel: string;
  pathD: string;
  /** Centre of the pathway label pill on the map canvas. */
  labelX: number;
  labelY: number;
  color: string;
  glowColor: string;
  markerId: string;
  /** Medical routes only: distinguishes reactor-irradiated isotopes from cyclotron-produced tracers. */
  route?: 'reactor' | 'cyclotron';
  animationSpeed: 'normal' | 'fast' | 'slow';
  laymanSummary: string;
  details: string;
}

export interface AdditionalFacility extends Provenance {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  status: 'Operational' | 'Safe Enclosure (Decommissioning)' | 'In Development / Construction' | 'Decommissioned';
  category: string;
  color: string;
  laymanSummary: string;
  description: string;
  supplyChainLink: string;
  specs: { label: string; value: string }[];
}

export const HUBS: Record<string, HubData> = {
  urenco: {
    id: 'urenco',
    sources: [SRC.urencoExpansion2025, SRC.wnnUrencoDoubles, SRC.wnaEnrichment], lastChecked: LAST_REVIEW,
    name: 'Urenco Nederland',
    subtitle: 'Ultra-Centrifuge Enrichment & Stable Isotopes',
    location: 'Almelo, Overijssel',
    type: 'hub',
    category: 'enrichment',
    tag: 'Centrifuge Separation · 5,000 tSWU/yr',
    color: '#0284c7',
    strokeColor: '#0369a1',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Natural uranium cannot power a standard reactor on its own. Here in Almelo, thousands of ultra-fast spinning cylinders (centrifuges) separate and concentrate the energy-producing Uranium-235 atoms so the fuel can be used in power plants and medical reactors.',
    shortDesc: 'Operates ~5,000 tSWU/yr of gas centrifuge capacity (~8% of world capacity; about +1,500 tSWU/yr being added in two stages, from 2027 and 2030) alongside Urenco Stable Isotopes and Enrichment Technology Company (ETC). Almost all output is exported to power plants worldwide.',
    fullDesc: 'Established under the 1970 Treaty of Almelo (NL, UK, DE), Urenco Nederland (UNL) in Almelo has ~5,000 tSWU/year capacity (~8% of world enrichment capacity; the Urenco Group as a whole holds ~25–30% across NL, UK, DE and US). Urenco works as a toll enricher: utilities around the world own the uranium, send it to Almelo, and receive enriched uranium back for their own fuel factories. Well over 95% of Almelo’s output therefore serves foreign power plants; Borssele’s needs are only a few percent of Almelo’s capacity. Expansion is under way in two stages: ~+750 tSWU/yr (a new hall) from 2027 and a second hall from ~2030, together roughly +1,500 tSWU/yr. Co-located in Almelo are Enrichment Technology Company (ETC, a 50/50 Urenco-Orano JV that manufactures the carbon-fiber ultracentrifuges) and Urenco Stable Isotopes, supplying non-radioactive isotopes (Si-28 for quantum computing, Xe-129 for MRI, Mo-98/Yb-176/Lu-176 precursors for medical isotopes).',
    feedstock: ['Natural Uranium Hexafluoride (UF₆, 0.711% U-235), owned by customer utilities', 'Reprocessed Uranium (RepU)', 'Multi-Mass Non-Uranium Gases (Ge, Si, Xe, Zn)'],
    outputs: ['Enriched UF₆ for power reactors (LEU, up to ~5% U-235), mostly exported', 'Depleted UF₆ Tails (sent for deconversion to U₃O₈)', 'Enriched Stable Isotopes (Medical, Industrial & Quantum)'],
    annualCapacity: '~5,000 tSWU/yr in Almelo (≈+1,500 tSWU in two stages, 2027 & 2030)',
    keyFacts: [
      { label: 'Technology', value: 'ETC TC-12 & TC-21 Gas Centrifuges' },
      { label: 'Capacity & Share', value: 'Almelo ~5,000 tSWU/yr (~8% of world); Urenco Group ~25–30%' },
      { label: 'Business Model', value: 'Toll enrichment: >95% of output exported' },
      { label: 'Workforce', value: '~450 Urenco + ~400 ETC employees in Almelo' },
      { label: 'Safeguards', value: 'ANVS, Euratom & IAEA Safeguarded' },
    ],
    coordinates: { x: 100, y: 265, width: 230, height: 175 }
  },
  epz: {
    id: 'epz',
    sources: [SRC.epz, SRC.rijksoverheidEpz, SRC.wnnBorsseleLaw, SRC.eersteKamer36847], lastChecked: LAST_REVIEW,
    name: 'EPZ Borssele (KCB)',
    subtitle: 'Commercial Nuclear Power Station',
    location: 'Borssele, Zeeland',
    type: 'hub',
    category: 'generation',
    tag: 'Pressurized Water Reactor · 485 MWe Net',
    color: '#ca8a04',
    strokeColor: '#a16207',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'The Netherlands’ only commercial nuclear power plant. Inside its thick steel and concrete dome, splitting uranium atoms heats water into high-pressure steam, spinning giant turbines to generate 24/7 carbon-free electricity for roughly 1.3 million Dutch households.',
    shortDesc: 'The Netherlands’ sole operating commercial nuclear power plant: a Siemens/KWU 2-loop PWR (512 MWe gross / 485 MWe net) licensed to use both UO₂ and Mixed Oxide (MOX) fuel.',
    fullDesc: 'Operated by Elektriciteits-Produktiemaatschappij Zuid-Nederland (EPZ; in Sept 2026 the Dutch state agreed to buy the 70% stake held by Zeeland’s province and municipalities, pending approval, while RWE keeps 30%), the Borssele Nuclear Power Station (KCB) has delivered CO₂-free baseload electricity since 1973. Originally designed by Siemens/KWU (512 MWe gross / 485 MWe net, 1,366 MWth), it is licensed since 2011 to load up to 40% Mixed Oxide (MOX) fuel assemblies alongside enriched UO₂ fuel. Spent fuel is shipped to Orano La Hague (France) for chemical reprocessing; separated plutonium is recycled into MOX at Orano Melox, while vitrified high-level waste canisters return to COVRA. Low- and intermediate-level operational waste goes directly to COVRA.',
    feedstock: ['Enriched UO₂ Fuel Assemblies (~4.4% U-235, Framatome Lingen)', 'Mixed Oxide (MOX) Fuel Assemblies (Orano Melox)', 'Western Scheldt Estuary Cooling Water'],
    outputs: ['3.8 – 4.0 TWh/yr Electricity (TenneT 380kV Grid)', 'Irradiated Spent Fuel (to Orano La Hague for reprocessing)', 'Low/Intermediate-Level Operational Waste (directly to COVRA)'],
    annualCapacity: '485 MWe Net / 512 MWe Gross (~3.3% of Dutch electricity)',
    keyFacts: [
      { label: 'Reactor Design', value: 'Siemens/KWU 2-Loop PWR (1,366 MWth)' },
      { label: 'Fuel Core', value: '121 Assemblies (UO₂ + up to 40% MOX)' },
      { label: 'CO₂ Avoided', value: '~1.5 – 1.8 Million metric tons / year' },
      { label: 'Operating Horizon', value: '2033 legal end date removed (2026); aim: 2054, new permit needed' },
    ],
    coordinates: { x: 530, y: 80, width: 230, height: 175 }
  },
  'nrg-pallas': {
    id: 'nrg-pallas',
    sources: [SRC.nrgFacilities, SRC.wnnHeuTargets, SRC.rivmIsotopes], lastChecked: LAST_REVIEW,
    name: 'NRG PALLAS · High Flux Reactor',
    subtitle: 'Step 1 of the Petten Isotope Route: Reactor Irradiation',
    location: 'Petten, North Holland Dunes',
    type: 'hub',
    category: 'research',
    tag: 'Medical Radioisotopes · 45 MWth HFR',
    color: '#7c3aed',
    strokeColor: '#6d28d9',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Instead of making electricity, this reactor in the coastal dunes of Petten bathes small target plates in neutrons, turning ordinary atoms into radioactive ones. The irradiated targets are then handed over to Curium next door on the same campus, which turns them into hospital-ready medicine for over 30,000 patients every day.',
    shortDesc: 'The JRC-owned High Flux Reactor (HFR, 45 MWth), operated by NRG PALLAS, irradiates targets that are processed next door by Curium; the PALLAS replacement reactor is under construction.',
    fullDesc: 'Located in the North Holland dunes, the Petten campus operates the High Flux Reactor (HFR, 45 MWth), owned by the European Commission’s Joint Research Centre (JRC) and operated by NRG PALLAS. LEU fuel elements and uranium target plates (fabricated by Framatome CERCA in France) are irradiated in the HFR core. Most irradiated targets move to the adjacent Curium facility (formerly Mallinckrodt Medical) on the same campus for radiochemical extraction of Molybdenum-99 (for Tc-99m generators) and Lutetium-177; some targets are irradiated for other processors abroad, such as IRE in Belgium. Construction of the 55 MWth PALLAS replacement reactor and Nuclear Health Centre (NHC) is actively underway.',
    feedstock: ['LEU Fuel Elements & Target Plates (Framatome CERCA)', 'Stable Precursor Isotopes (Yb-176 / Lu-176, Mo-98, Ir-191)'],
    outputs: ['Irradiated Targets (handed to Curium Petten for processing)', 'Irradiated isotopes incl. Mo-99, Lu-177, I-131 & Ir-192', 'Materials Testing & Gen-IV / Fusion R&D Data'],
    annualCapacity: 'Supplies ~65% of European & ~30% of global medical isotopes',
    keyFacts: [
      { label: 'Patient Impact', value: '30,000+ patients daily (~10M/yr globally)' },
      { label: 'Ownership & Ops', value: 'EU JRC (HFR Owner) · NRG PALLAS (Operator)' },
      { label: 'Next Step', value: 'Curium Petten (same campus) processes targets' },
      { label: 'Thermal Power', value: '45 MWth HFR (55 MWth PALLAS under build)' },
      { label: 'Isotope Portfolio', value: 'Mo-99/Tc-99m, Lu-177, I-131, Ir-192, P-32' },
    ],
    coordinates: { x: 530, y: 345, width: 230, height: 175 }
  },
  covra: {
    id: 'covra',
    sources: [SRC.covra], lastChecked: LAST_REVIEW,
    name: 'COVRA',
    subtitle: 'National Radioactive Waste Custodian',
    location: 'Nieuwdorp / Vlissingen-Oost, Zeeland',
    type: 'hub',
    category: 'waste',
    tag: '100-Year Passive Stewardship',
    color: '#ea580c',
    strokeColor: '#c2410c',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Radioactive waste from Dutch nuclear facilities, from Borssele, Petten, TU Delft and hospitals, comes to COVRA. (Some mildly radioactive industrial residues are handled elsewhere.) Its famous bright orange bunker (HABOG) cools high-level waste naturally using outside air and is repainted a lighter shade every 20 years until white, visually showing radioactivity fading over 100 years.',
    shortDesc: '100% state-owned custodian isolating Dutch radioactive waste for at least 100 years across specialized buildings (HABOG, VOG/VOG-2, LOG, COG, AVG).',
    fullDesc: 'COVRA (Centrale Organisatie Voor Radioactief Afval) is the 100% state-owned statutory custodian for radioactive waste in the Netherlands (some low-activity industrial NORM residues are exempted or handled elsewhere). Its site at Vlissingen-Oost comprises specialized buildings: HABOG (bright orange high-level waste vault inscribed with E=mc², E=h·c/λ, and E=h·ν, repainted lighter every 20 years until white in 2103), VOG & VOG-2 (bright blue building with Europe’s largest sundial storing deconverted U₃O₈ depleted uranium from Urenco), LOG (low/intermediate-level waste), COG (NORM container storage), and AVG (waste processing). Deep geological disposal is planned around 2130.',
    feedstock: ['Vitrified HLW & Compacted Cladding Canisters (from Orano La Hague)', 'Deconverted U₃O₈ Depleted Uranium Oxide (from Urenco)', 'Spent Research Reactor Fuel (HFR Petten, HOR Delft)', 'LILW from Borssele, Hospitals, RID TU Delft, NRG Petten & Decommissioning'],
    outputs: ['100+ Year Passive Above-Ground Containment', 'Deep Geological Repository Preparation (~2130 target)'],
    annualCapacity: 'Central store for Dutch radioactive waste (funded via capital growth fund)',
    keyFacts: [
      { label: 'Vault Complex', value: 'HABOG (HLW), VOG/VOG-2 (U₃O₈), LOG, COG' },
      { label: 'Resilience', value: 'Gas explosion, earthquake, flood & aircraft proof' },
      { label: 'HABOG Cooling', value: '100% Passive natural air convection (Ar gas canisters)' },
      { label: 'Metamorphosis', value: 'HABOG fades orange-to-white over 100y; VOG-2 sundial' },
    ],
    coordinates: { x: 960, y: 215, width: 230, height: 175 }
  },

  'curium-petten': {
    id: 'curium-petten',
    sources: [SRC.curium, SRC.neiCuriumLu177, SRC.wnnHeuTargets], lastChecked: LAST_REVIEW,
    name: 'Curium Petten',
    subtitle: 'Curium Pharmaceuticals · Step 2 of the Petten Isotope Route: Radiochemical Processing',
    location: 'Petten (same campus as HFR)',
    type: 'hub',
    category: 'research',
    tag: 'Target Processing · Mo-99',
    color: '#7c3aed',
    strokeColor: '#6d28d9',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Located on the same dune campus as the Petten reactor, Curium takes freshly irradiated targets out of the reactor and chemically turns them into hospital-ready medicine.',
    shortDesc: 'Co-located hot-cell plant that processes irradiated HFR targets into Mo-99/Tc-99m generators, radioiodine and Lutetium-177 doses.',
    fullDesc: 'Co-located adjacent to the High Flux Reactor on the Petten campus, Curium (formerly Mallinckrodt Medical) operates hot-cell facilities that chemically dissolve and purify irradiated uranium target plates from HFR to extract Molybdenum-99, assemble Technetium-99m generators, and formulate radioiodine and Lutetium-177 doses for immediate air dispatch.',
    feedstock: ['Irradiated Target Plates from HFR Petten (on-campus transfer)'],
    outputs: ['Ultra-TechneKow® Tc-99m Generators', 'Radioiodine & Lutetium-177 (production lines since 2024)', 'Radiochemical LILW Residues (to COVRA)'],
    annualCapacity: 'Daily dispatch via Schiphol to hospitals worldwide',
    keyFacts: [
      { label: 'Primary Product', value: 'Ultra-TechneKow® Tc-99m Generators' },
      { label: 'Site Integration', value: 'On-campus hot-cell transfer with HFR Petten' },
      { label: 'Logistics', value: 'Daily cold-chain air freight via Schiphol' },
    ],
    coordinates: { x: 960, y: 470, width: 230, height: 105 }
  },
  'cyclotron-network': {
    id: 'cyclotron-network',
    sources: [SRC.technopolisCyclotrons, SRC.rivmCyclotrons, SRC.cyclotronVu], lastChecked: LAST_REVIEW,
    checkNote: 'Site list is from Technopolis (2022, data ~2021); RIVM (2023) confirms 12 producing cyclotrons at 7 organisations but does not name them. Individual sites may have changed since.',
    name: 'Dutch Cyclotron Network',
    subtitle: 'Hospital & Commercial Cyclotrons · No Reactor Needed',
    location: '7 sites across the Netherlands',
    type: 'hub',
    category: 'research',
    tag: '12 Cyclotrons · PET Tracers',
    color: '#db2777',
    strokeColor: '#be185d',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'A completely separate route to medical isotopes that needs no nuclear reactor. About a dozen cyclotrons (particle accelerators) at hospitals and companies across the country fire charged particles at targets to make radioactive tracers, mostly F-18 for PET scans. Because most of these tracers lose half their radioactivity within hours, they are made close to the hospitals that use them.',
    shortDesc: '12 production cyclotrons at 7 organisations (RIVM 2023), mostly making F-18 PET tracers. The largest commercial producer is BV Cyclotron VU in Amsterdam.',
    fullDesc: 'According to RIVM (2023), 12 licensed cyclotrons above 8 MeV produce radioisotopes in the Netherlands, spread over seven organisations, with two more being dismantled. By far the main product is F-18 (half-life ~110 minutes) for PET scans; some sites also make N-13, C-11, O-15 and Zr-89, and the 30 MeV machines produce SPECT isotopes such as I-123, Tl-201, Ga-67 and In-111. According to Technopolis (2022), the sites in Amsterdam (BV Cyclotron VU: three cyclotrons, the largest commercial producer, also making Zr-89 and Rb-81/Kr-81m generators that are exported), Petten (Curium: 30 MeV cyclotrons, separate from its reactor-based Mo-99 work), Eindhoven (AccTec / GE Healthcare) and Groningen (UMCG) supply hospitals nationally, while Alkmaar (Cyclotron Noordwest), Rotterdam (Cyclotron Rotterdam) and Nijmegen (Radboud Translational Medicine) produce for local use. Three further cyclotrons (HollandPTC Delft, UMCG Groningen, Maastro Maastricht) are used only for proton therapy and the AGOR cyclotron in Groningen only for research; they make no isotopes. This route is independent of the HFR reactor in Petten but cannot replace it: cyclotrons mainly make diagnostic isotopes, while Tc-99m and most therapy isotopes still come from reactors.',
    feedstock: ['Enriched target materials, e.g. O-18 water (for F-18) and Xe-124 gas (for I-123)', 'Electricity for the accelerators (no reactor or uranium involved)'],
    outputs: ['F-18 PET tracers (e.g. FDG): by far the main product', 'Other PET isotopes: N-13, C-11, O-15, Zr-89', 'SPECT isotopes from 30 MeV machines: I-123, Tl-201, Ga-67, In-111', 'Activated cyclotron parts at end of life (decommissioning waste)'],
    annualCapacity: '12 production cyclotrons at 7 organisations (RIVM 2023)',
    keyFacts: [
      { label: 'Cyclotrons', value: '12 producing isotopes at 7 organisations (+2 being dismantled)' },
      { label: 'National Suppliers', value: 'Amsterdam (BV Cyclotron VU), Petten (Curium), Eindhoven, Groningen' },
      { label: 'Local Production', value: 'Alkmaar, Rotterdam, Nijmegen' },
      { label: 'Main Product', value: 'F-18 for PET (half-life ~110 min)' },
    ],
    coordinates: { x: 530, y: 590, width: 230, height: 105 }
  },

  // Peripheral / Global nodes
  'global-uranium': {
    id: 'global-uranium',
    sources: [SRC.wnaEnrichment], lastChecked: LAST_REVIEW,
    name: 'Global Uranium Market',
    subtitle: 'Mines, Converters & Customer Utilities',
    location: 'Canada, Kazakhstan, Australia, France & US',
    type: 'peripheral',
    category: 'upstream',
    tag: 'Natural UF₆ in · Enriched UF₆ out',
    color: '#0284c7',
    strokeColor: '#0369a1',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Power companies around the world buy uranium (mined in countries like Canada, Kazakhstan and Australia), have it converted into a gas-forming compound (UF₆), and send it to Almelo. Urenco enriches it as a service, and almost all of it goes back out to fuel factories serving power plants abroad.',
    shortDesc: 'Utilities worldwide own the uranium: mined U₃O₈ is converted to UF₆ in Canada, France or the US, toll-enriched in Almelo, and returned to those customers’ fuel fabricators.',
    fullDesc: 'Uranium ore concentrates (U₃O₈ yellowcake) extracted in Canada (Saskatchewan), Kazakhstan, Australia and elsewhere are shipped to chemical conversion facilities, such as Cameco (Blind River/Port Hope, Canada), Orano Philippe Coste (Tricastin, France), or ConverDyn (USA), where U₃O₈ is purified and fluorinated into UF₆ (solid at room temperature, sublimating to gas above 56.5°C for centrifuge separation) inside certified 48Y cylinders. Urenco does not buy this uranium: it belongs to the customer utilities (in Europe, the US and Asia), who pay Urenco for the enrichment service (SWU) and ship the enriched product on to the fuel fabricators that make their reactor fuel.',
    feedstock: ['Raw Uranium Ore Deposits (U₃O₈ Yellowcake)', 'Anhydrous Hydrogen Fluoride (HF) & Fluorine Gas (F₂)', 'Enriched UF₆ returning from Almelo (for customers’ fuel fabricators)'],
    outputs: ['Natural Uranium Hexafluoride (UF₆, 0.711% U-235 in 48Y cylinders)'],
    annualCapacity: 'International multi-year utility supply & enrichment contracts',
    keyFacts: [
      { label: 'Mining Origins', value: 'Canada (Cameco), Kazakhstan (Kazatomprom), Australia' },
      { label: 'UF₆ Converters', value: 'Orano Tricastin (FR), Cameco Port Hope (CA), ConverDyn' },
      { label: 'Business Model', value: 'Utilities own the uranium; Urenco sells enrichment (SWU)' },
      { label: 'Transport Spec', value: 'Certified 48Y steel cylinders (ASTM C787 standard)' },
    ],
    coordinates: { x: 100, y: 80, width: 230, height: 105 }
  },
  'foreign-fabricators': {
    id: 'foreign-fabricators',
    sources: [SRC.wnaHaleu, SRC.urencoCapenhurstLeuPlus], lastChecked: LAST_REVIEW,
    name: 'European Fuel Cycle Partners',
    subtitle: 'Fabrication, Reprocessing & Deconversion',
    location: 'Germany (Lingen), France (La Hague/Romans), UK',
    type: 'peripheral',
    category: 'upstream',
    tag: 'Fuel, MOX & Reprocessing',
    color: '#0284c7',
    strokeColor: '#0369a1',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Because the Netherlands is a compact country, it partners with neighboring Germany, France, and the UK to turn Urenco’s enriched gas into solid ceramic fuel rods, recycle used fuel into MOX fuel, and convert leftover uranium tails into stable rock-like powder.',
    shortDesc: 'Fabricates UO₂ fuel (Framatome Lingen, DE), MTR fuel/targets (CERCA Romans, FR), reprocesses Borssele’s spent fuel & fabricates MOX (Orano La Hague/Melox, FR), and deconverts tails.',
    fullDesc: 'Because the Netherlands does not operate domestic fuel fabrication, deconversion, or reprocessing plants, its nuclear cycle is tightly coupled with European partners: (1) Framatome ANF in Lingen (Germany) converts enriched UF₆ into UO₂ fuel assemblies for Borssele; (2) Framatome CERCA in Romans-sur-Isère (France) fabricates MTR fuel elements and LEU target plates for HFR Petten and HOR Delft, using ~19.75% enriched uranium (HALEU) sourced outside the Netherlands. Almelo does not enrich to this level, and HALEU supply is scarce worldwide; (3) Orano La Hague (France) receives Borssele’s spent fuel for reprocessing; the separated plutonium is made into MOX fuel at Orano Melox and returned to Borssele, and the remaining high-level waste is vitrified (encased in glass) and shipped back to COVRA; (4) Orano Tricastin (France) and Urenco TMF Capenhurst (UK) deconvert Urenco’s depleted UF₆ tails into stable U₃O₈ powder for COVRA VOG-2.',
    feedstock: ['Enriched UF₆ (up to ~5%) from Urenco & other enrichers, in 30B cylinders', '~19.75% HALEU for research fuel (non-Dutch sources)', 'Depleted UF₆ Tails & Borssele Spent Fuel Assemblies'],
    outputs: ['PWR UO₂ & MOX Fuel Assemblies (for EPZ Borssele)', 'MTR Fuel & LEU Target Plates (for HFR Petten & HOR Delft)', 'Deconverted U₃O₈ Oxide & Vitrified HLW Canisters (to COVRA)'],
    annualCapacity: 'Integrated European closed/semi-closed fuel cycle loops',
    keyFacts: [
      { label: 'Borssele Fuel', value: 'Framatome ANF Lingen (DE) & Orano Melox MOX (FR)' },
      { label: 'Research Fuel', value: 'Framatome CERCA Romans-sur-Isère (FR)' },
      { label: 'Back-End Cycle', value: 'Orano La Hague (Reprocessing) & Tricastin/Capenhurst (U₃O₈)' },
    ],
    coordinates: { x: 100, y: 520, width: 230, height: 105 }
  },
  grid: {
    id: 'grid',
    sources: [SRC.tennet, SRC.epz], lastChecked: LAST_REVIEW,
    name: 'Dutch National Power Grid',
    subtitle: 'TenneT TSO High-Voltage Grid',
    location: 'Netherlands National 380kV/150kV Grid',
    type: 'peripheral',
    category: 'downstream',
    tag: '24/7 Clean Baseload · ~4 TWh/yr',
    color: '#ca8a04',
    strokeColor: '#a16207',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'TenneT’s national 380kV high-voltage network distributes Borssele’s steady, weather-independent electricity across the Netherlands, working side-by-side with North Sea offshore wind farms.',
    shortDesc: 'High-voltage electricity transmission feeding energy-intensive industrial clusters in Zeeland/Rotterdam and Dutch households alongside North Sea offshore wind.',
    fullDesc: 'Electricity generated by EPZ Borssele (485 MWe net / 512 MWe gross) feeds directly into TenneT’s high-voltage 380kV transmission substation at Borssele, the same high-voltage node that integrates gigawatts of North Sea offshore wind energy. Delivering ~4.0 TWh annually of weather-independent zero-carbon baseload power, it provides synchronous inertia and stabilizes the national grid.',
    feedstock: ['485 MWe Net High-Voltage Alternating Current (50 Hz, 380kV)'],
    outputs: ['Industrial & Residential 230V/400V Power (~1.3M households eq.)'],
    annualCapacity: '~3.8 – 4.0 TWh / year (~3.3% of total Dutch electricity)',
    keyFacts: [
      { label: 'System Operator', value: 'TenneT TSO B.V. (National 380kV Grid)' },
      { label: 'Interconnection', value: 'Borssele 380kV High-Voltage Substation' },
      { label: 'Future Expansion', value: 'Planned 2x 1,000–1,650 MWe Gen-III+ units' },
    ],
    coordinates: { x: 960, y: 80, width: 230, height: 105 }
  },
  healthcare: {
    id: 'healthcare',
    sources: [SRC.rivmIsotopes, SRC.nrgFacilities], lastChecked: LAST_REVIEW,
    name: 'Global Healthcare',
    subtitle: 'Hospitals & Oncology Clinics',
    location: '100+ Countries Worldwide',
    type: 'peripheral',
    category: 'downstream',
    tag: 'Diagnostics & Cancer Therapy',
    color: '#7c3aed',
    strokeColor: '#6d28d9',
    glowFilter: 'url(#shadow-card)',
    laymanSummary: 'Hospitals in over 100 countries depend on Dutch medical isotopes every day to run nuclear imaging cameras (SPECT/PET scans) and deliver targeted radiation directly to cancer cells.',
    shortDesc: 'Worldwide medical network relying on Dutch radioisotopes (NRG PALLAS, Curium, Urenco Stable Isotopes, RID Delft) for SPECT/PET diagnostics and targeted cancer therapy.',
    fullDesc: 'Two production routes supply Dutch medical isotopes. Reactor route: radiopharmaceuticals irradiated in HFR Petten and processed next door by Curium are dispatched round-the-clock via Schiphol Airport due to short half-lives (Mo-99 has a 66-hour half-life, decaying into Tc-99m with a 6-hour half-life). In addition, Urenco Almelo supplies enriched stable isotope precursors (Mo-98, Lu-176, Xe-129), Quirem Medical (Deventer) produces Holmium-166 microspheres for liver tumors, and SHINE Europe (Veendam) is developing accelerator-driven isotope production. Cyclotron route: about a dozen cyclotrons at Dutch hospitals and companies (the largest commercial producer being BV Cyclotron VU in Amsterdam) make short-lived PET/SPECT tracers such as F-18 FDG, independent of the Petten reactor; because of their short half-lives these mostly serve Dutch hospitals.',
    feedstock: ['Mo-99/Tc-99m Generators & Lutetium-177 Radioligands', 'Holmium-166 Microspheres & Enriched Stable Isotopes'],
    outputs: ['30,000+ Daily Diagnostic Scans & Targeted Cancer Therapies'],
    annualCapacity: '~10 Million clinical patient procedures annually worldwide',
    keyFacts: [
      { label: 'Diagnostic Workhorse', value: 'Technetium-99m (80% of nuclear medicine scans)' },
      { label: 'Theranostics', value: 'Lu-177 (PSMA/DOTATATE), Ho-166, I-131, Ir-192' },
      { label: 'Dutch Ecosystem', value: 'NRG PALLAS, Curium, Urenco, RID Delft, Quirem, cyclotron network' },
    ],
    coordinates: { x: 960, y: 650, width: 230, height: 105 }
  }
};

export const FLOW_TRACKS: FlowTrack[] = [
  // 1. Global Uranium -> Urenco
  {
    id: 'track-global-urenco',
    lastChecked: LAST_REVIEW,
    sourceId: 'global-uranium',
    targetId: 'urenco',
    flowType: 'fuel',
    label: 'Natural UF₆ feed',
    sublabel: '0.711% U-235 feed in 48Y cylinders',
    pathD: 'M 160 185 L 160 265',
    labelX: 165,
    labelY: 211,
    color: '#0284c7',
    glowColor: '#0369a1',
    markerId: 'arrow-cyan',
    animationSpeed: 'normal',
    laymanSummary: 'Mined uranium, owned by power companies around the world, arrives in Almelo inside heavy steel cylinders containing just 0.71% useful U-235.',
    details: 'Mined uranium (Canada, Kazakhstan, Australia) converted to UF₆ at plants in France/Canada/US arrives in Almelo in 48Y steel cylinders for gas centrifuge separation. The material belongs to Urenco’s customer utilities, not to Urenco.'
  },
  // 1b. Urenco -> Global market: enriched product returns to customers worldwide
  {
    id: 'track-urenco-world',
    sources: [SRC.wnaEnrichment, SRC.urencoExpansion2025], lastChecked: LAST_REVIEW,
    sourceId: 'urenco',
    targetId: 'global-uranium',
    flowType: 'fuel',
    label: 'Exported worldwide',
    sublabel: 'Enriched UF₆ back to customers abroad',
    pathD: 'M 285 265 L 285 185',
    labelX: 268,
    labelY: 241,
    color: '#0284c7',
    glowColor: '#0369a1',
    markerId: 'arrow-cyan',
    animationSpeed: 'normal',
    laymanSummary: 'Almost everything Almelo enriches goes back abroad to power plants around the world. Only a small fraction is ever used in the Netherlands.',
    details: 'Urenco is a toll enricher: customer utilities in Europe, the US and Asia own the uranium and receive the enriched UF₆ (up to ~5% U-235) for their own fuel fabricators. Well over 95% of Almelo’s ~5,000 tSWU/yr serves foreign reactors; Borssele needs only a few percent of that capacity.'
  },
  // 2. Urenco -> Foreign Fuel Fabricators
  {
    id: 'track-urenco-fabricators',
    sources: [SRC.wnaHaleu], lastChecked: LAST_REVIEW,
    sourceId: 'urenco',
    targetId: 'foreign-fabricators',
    flowType: 'fuel',
    label: 'Enriched UF₆ (≤5% U-235)',
    sublabel: 'LEU in 30B cylinders to European fuel makers',
    pathD: 'M 215 440 L 215 520',
    labelX: 215,
    labelY: 480,
    color: '#0284c7',
    glowColor: '#0369a1',
    markerId: 'arrow-cyan',
    animationSpeed: 'normal',
    laymanSummary: 'Some of Almelo’s enriched uranium gas goes to European fuel factories, such as the one in Lingen (Germany) that makes Borssele’s fuel.',
    details: 'Urenco Almelo enriches U-235 to roughly 3.5%–5% for power reactors, shipped in 30B cylinders to European fuel fabricators such as Framatome Lingen (DE). Almelo does not produce the ~19.75% HALEU used in research reactor fuel and targets.'
  },
  // 3. Foreign Fabricators -> EPZ Borssele
  {
    id: 'track-fabricators-epz',
    lastChecked: LAST_REVIEW,
    sourceId: 'foreign-fabricators',
    targetId: 'epz',
    flowType: 'fuel',
    label: 'UO₂ & MOX fuel',
    sublabel: 'Lingen UO₂ & Melox MOX fuel',
    pathD: 'M 330 555 C 430 555, 430 190, 530 190',
    labelX: 430,
    labelY: 372,
    color: '#0284c7',
    glowColor: '#0369a1',
    markerId: 'arrow-cyan',
    animationSpeed: 'normal',
    laymanSummary: 'Solid ceramic fuel rods and recycled MOX fuel assemblies arrive at the Borssele power station.',
    details: 'Framatome ANF Lingen (Germany) fabricates UO₂ assemblies and Orano Melox (France) supplies recycled MOX fuel assemblies for EPZ Borssele’s 121-assembly reactor core.'
  },
  // 4. Foreign Fabricators -> NRG PALLAS
  {
    id: 'track-fabricators-nrg',
    sources: [SRC.wnaHaleu, SRC.urencoCapenhurstLeuPlus], lastChecked: LAST_REVIEW,
    sourceId: 'foreign-fabricators',
    targetId: 'nrg-pallas',
    flowType: 'fuel',
    label: 'MTR fuel & targets',
    sublabel: 'CERCA Romans-sur-Isère (FR) plates',
    pathD: 'M 330 575 C 430 575, 430 440, 530 440',
    labelX: 430,
    labelY: 507,
    color: '#0284c7',
    glowColor: '#0369a1',
    markerId: 'arrow-cyan',
    animationSpeed: 'normal',
    laymanSummary: 'Custom research fuel and target plates are delivered from France to the Petten and TU Delft research reactors.',
    details: 'Framatome CERCA (France) manufactures ~19.75% enriched (HALEU) research reactor fuel elements and uranium target plates for neutron irradiation in HFR Petten (and fuel for HOR Delft). The HALEU comes from outside the Netherlands, not from Almelo, and is scarce worldwide. Urenco Almelo separately supplies stable precursor isotopes.'
  },
  // 5. EPZ Borssele -> Dutch Power Grid
  {
    id: 'track-epz-grid',
    lastChecked: LAST_REVIEW,
    sourceId: 'epz',
    targetId: 'grid',
    flowType: 'electricity',
    label: '4 TWh/yr baseload',
    sublabel: '485 MWe net to TenneT 380kV grid',
    pathD: 'M 760 130 L 960 130',
    labelX: 860,
    labelY: 130,
    color: '#ca8a04',
    glowColor: '#a16207',
    markerId: 'arrow-gold',
    animationSpeed: 'fast',
    laymanSummary: 'Continuous carbon-free electricity flows from Borssele into the Dutch national power grid.',
    details: 'EPZ Borssele generates 512 MWe gross / 485 MWe net continuous zero-carbon electricity (~4.0 TWh/yr), feeding TenneT’s 380kV grid in Zeeland.'
  },
  // 6a. HFR (NRG PALLAS) -> Curium Petten: on-campus handoff
  {
    id: 'track-nrg-curium',
    sources: [SRC.neiCuriumLu177, SRC.wnnHeuTargets], lastChecked: LAST_REVIEW,
    sourceId: 'nrg-pallas',
    targetId: 'curium-petten',
    flowType: 'medical',
    route: 'reactor',
    label: 'Irradiated targets',
    sublabel: 'On-campus transfer HFR ➔ Curium hot cells',
    pathD: 'M 760 440 C 860 440, 860 520, 960 520',
    labelX: 860,
    labelY: 480,
    color: '#7c3aed',
    glowColor: '#6d28d9',
    markerId: 'arrow-violet',
    animationSpeed: 'fast',
    laymanSummary: 'After their time in the reactor, the radioactive target plates are moved next door on the same Petten campus to Curium for processing.',
    details: 'Uranium target plates irradiated in the HFR core are transferred on-campus to the adjacent Curium hot cells, where Mo-99 and other isotopes are chemically extracted and purified.'
  },
  // 6b. Curium Petten -> Global Healthcare
  {
    id: 'track-curium-healthcare',
    lastChecked: LAST_REVIEW,
    sourceId: 'curium-petten',
    targetId: 'healthcare',
    flowType: 'medical',
    route: 'reactor',
    label: 'Mo-99 & Lu-177',
    sublabel: 'Curium Petten ➔ 30,000+ patients/day',
    pathD: 'M 1120 575 L 1120 650',
    labelX: 1120,
    labelY: 612,
    color: '#7c3aed',
    glowColor: '#6d28d9',
    markerId: 'arrow-violet',
    animationSpeed: 'fast',
    laymanSummary: 'Freshly processed medical isotopes are rushed from Petten to hospitals worldwide before they decay.',
    details: 'Curium dispatches Mo-99 (for Tc-99m diagnostic generators), radioiodine and Lu-177 cancer therapies from Petten via Schiphol to hospitals in 100+ countries.'
  },
  // 6c. Dutch cyclotron network -> Healthcare (accelerator route, independent of Petten)
  {
    id: 'track-cyclotron-healthcare',
    sources: [SRC.technopolisCyclotrons],
    lastChecked: LAST_REVIEW,
    sourceId: 'cyclotron-network',
    targetId: 'healthcare',
    flowType: 'medical',
    route: 'cyclotron',
    label: 'Tracers, mostly NL',
    sublabel: 'Short-lived PET tracers, mostly to Dutch hospitals',
    pathD: 'M 760 640 C 860 640, 860 700, 960 700',
    labelX: 860,
    labelY: 670,
    color: '#db2777',
    glowColor: '#be185d',
    markerId: 'arrow-rose',
    animationSpeed: 'fast',
    laymanSummary: 'Imaging tracers made with cyclotrons around the country go to hospitals and imaging centres, mostly in the Netherlands, for PET and SPECT scans. They decay within hours, so they cannot travel far. No reactor is involved.',
    details: 'F-18, the main product, loses half its activity in ~110 minutes, so cyclotron products travel only hours: nationally from the larger sites (Amsterdam, Petten, Eindhoven, Groningen) and locally from the hospital cyclotrons (Alkmaar, Rotterdam, Nijmegen). A few longer-lived products, such as Zr-89 and Rb-81/Kr-81m generators from BV Cyclotron VU, are also exported. This route is separate from the reactor-based Petten route.'
  },
  // 7a. EPZ Borssele -> European partners (Orano La Hague): spent fuel out
  {
    id: 'track-epz-fabricators',
    sources: [SRC.epz], lastChecked: LAST_REVIEW,
    sourceId: 'epz',
    targetId: 'foreign-fabricators',
    flowType: 'waste',
    label: 'Spent fuel ➔ La Hague',
    sublabel: 'Borssele ➔ Orano reprocessing (France)',
    pathD: 'M 530 240 C 395 240, 395 600, 330 600',
    labelX: 418,
    labelY: 425,
    color: '#ea580c',
    glowColor: '#c2410c',
    markerId: 'arrow-orange',
    animationSpeed: 'slow',
    laymanSummary: 'Used fuel from Borssele is shipped to La Hague in France, where the still-useful plutonium is recovered and made into new MOX fuel that comes back to Borssele.',
    details: 'Irradiated fuel assemblies from Borssele are transported to Orano La Hague (France) for reprocessing. Separated plutonium goes to Orano Melox and returns to Borssele as MOX fuel (see the UO₂ & MOX fuel flow), closing the loop. Low- and intermediate-level operational waste from Borssele goes directly to COVRA instead.'
  },
  // 7b. European partners (La Hague) -> COVRA: vitrified HLW returns
  {
    id: 'track-fabricators-covra',
    sources: [SRC.covra], lastChecked: LAST_REVIEW,
    sourceId: 'foreign-fabricators',
    targetId: 'covra',
    flowType: 'waste',
    label: 'Glass-encased waste returns',
    sublabel: 'La Hague ➔ COVRA HABOG vault',
    pathD: 'M 215 625 L 215 745 Q 215 760 230 760 L 925 760 Q 940 760 940 745 L 940 395 Q 940 380 955 380 L 960 380',
    labelX: 645,
    labelY: 760,
    color: '#ea580c',
    glowColor: '#c2410c',
    markerId: 'arrow-orange',
    animationSpeed: 'slow',
    laymanSummary: 'What cannot be recycled at La Hague is sealed in solid glass, poured into steel canisters, and shipped back to the Netherlands for storage in COVRA’s orange HABOG vault.',
    details: 'After reprocessing at Orano La Hague, the remaining high-level fission products are vitrified into borosilicate glass canisters (plus compacted cladding canisters) and returned by contract to COVRA, where they are passively air-cooled in the HABOG vault ahead of deep geological disposal (~2130).'
  },
  // 8. NRG PALLAS -> COVRA
  {
    id: 'track-nrg-covra',
    lastChecked: LAST_REVIEW,
    sourceId: 'nrg-pallas',
    targetId: 'covra',
    flowType: 'waste',
    label: 'Research & medical waste',
    sublabel: 'HFR Petten, RID Delft & hospitals',
    pathD: 'M 760 375 C 860 375, 860 360, 960 360',
    labelX: 850,
    labelY: 368,
    color: '#ea580c',
    glowColor: '#c2410c',
    markerId: 'arrow-orange',
    animationSpeed: 'slow',
    laymanSummary: 'Used research fuel and medical isotope production residues are safely transported to COVRA.',
    details: 'Spent research reactor fuel from HFR Petten and HOR TU Delft (stored in dry canisters inside HABOG) plus intermediate/low-level wastes from Dutch hospitals are stored in COVRA’s LOG and HABOG buildings.'
  },
  // 8b. Curium Petten -> COVRA
  {
    id: 'track-curium-covra',
    lastChecked: LAST_REVIEW,
    sourceId: 'curium-petten',
    targetId: 'covra',
    flowType: 'waste',
    label: 'Radiochemical residues',
    sublabel: 'Curium Petten LILW ➔ COVRA',
    pathD: 'M 1030 470 L 1030 390',
    labelX: 1030,
    labelY: 430,
    color: '#ea580c',
    glowColor: '#c2410c',
    markerId: 'arrow-orange',
    animationSpeed: 'slow',
    laymanSummary: 'Leftovers from processing the irradiated targets are packaged and sent to COVRA for safe storage.',
    details: 'Intermediate/low-level radiochemical residues from Curium’s target processing in Petten are transferred to COVRA for storage.'
  },
  // 9. Urenco -> COVRA
  {
    id: 'track-urenco-covra',
    lastChecked: LAST_REVIEW,
    sourceId: 'urenco',
    targetId: 'covra',
    flowType: 'waste',
    label: 'Deconverted U₃O₈ tails',
    sublabel: 'Via Tricastin/Capenhurst ➔ VOG-2',
    pathD: 'M 330 330 C 430 330, 430 300, 530 300 L 960 300',
    labelX: 645,
    labelY: 300,
    color: '#ea580c',
    glowColor: '#c2410c',
    markerId: 'arrow-orange',
    animationSpeed: 'slow',
    laymanSummary: 'Leftover depleted uranium is converted abroad into stable oxide powder and stored in COVRA’s blue VOG-2 building.',
    details: 'Depleted UF₆ tails from Urenco Almelo are first deconverted at Orano Tricastin (France) or Urenco TMF Capenhurst (UK) into chemically stable solid uranium oxide (U₃O₈) powder, then stored in steel containers inside COVRA’s VOG and VOG-2 vaults.'
  }
];

export const ADDITIONAL_DUTCH_FACILITIES: AdditionalFacility[] = [
  {
    id: 'rid-delft',
    sources: [], lastChecked: LAST_REVIEW, checkNote: 'No source linked yet: facts are from general knowledge and were not re-verified in the Dec 2026 review.',
    name: 'Reactor Institute Delft (RID) & HOR',
    subtitle: '2.3 MWth Pool-Type Research Reactor & OYSTER Cold Neutron Source',
    location: 'Delft, South Holland (TU Delft Campus)',
    status: 'Operational',
    category: 'Academic Research & Isotopes',
    color: '#0284c7',
    laymanSummary: 'TU Delft’s university research reactor trains nuclear engineers, tests next-generation battery materials with cold neutrons, and develops new medical isotopes.',
    description: 'Operated by Delft University of Technology since 1963, the Hoger Onderwijs Reactor (HOR) is the Netherlands’ second operating research reactor alongside HFR Petten. Upgraded under the OYSTER program with a liquid-hydrogen Cold Neutron Source, it specializes in neutron scattering for battery/materials science, positron beam physics, non-destructive testing, and specialized medical isotope research (e.g., Holmium-166 and Lutetium-177 production methods).',
    supplyChainLink: 'Receives LEU fuel elements from Framatome CERCA; transfers spent fuel and operational waste to COVRA HABOG & LOG.',
    specs: [
      { label: 'Thermal Power', value: '2.3 MWth Pool-Type Reactor' },
      { label: 'Key Upgrade', value: 'OYSTER Cold Neutron Source' },
      { label: 'Core Mission', value: 'Academic R&D, Training & Medical Isotopes' }
    ]
  },
  {
    id: 'etc-almelo',
    sources: [SRC.wnaEnrichment], lastChecked: LAST_REVIEW,
    name: 'Enrichment Technology Company (ETC)',
    subtitle: 'Ultracentrifuge Design, Manufacturing & Qualification Hub',
    location: 'Almelo, Overijssel (Co-located with Urenco)',
    status: 'Operational',
    category: 'Enrichment Technology & Manufacturing',
    color: '#0284c7',
    laymanSummary: 'Co-located right next to Urenco in Almelo, this specialized joint venture builds the ultra-high-tech carbon-fiber centrifuge machines used to enrich uranium.',
    description: 'A 50/50 joint venture between Urenco and Orano (France), ETC in Almelo develops and manufactures the carbon-fiber composite gas centrifuges (TC-12, TC-21) deployed in Urenco’s four enrichment plants (Almelo, Capenhurst, Gronau, Eunice) and Orano’s Georges Besse II plant in Tricastin.',
    supplyChainLink: 'Manufactures and installs the centrifuge cascades directly inside Urenco Almelo’s SP5 hall and upcoming 2027–2030 expansion halls.',
    specs: [
      { label: 'Ownership', value: '50% Urenco / 50% Orano JV' },
      { label: 'Workforce', value: '~400 Engineers & Technicians in Almelo' },
      { label: 'Product', value: 'Supercritical Gas Centrifuge Rotors' }
    ]
  },
  {
    id: 'dodewaard-gkn',
    sources: [], lastChecked: LAST_REVIEW, checkNote: 'No source linked yet: facts are from general knowledge and were not re-verified in the Dec 2026 review. The current licence holder in particular should be confirmed.',
    name: 'Dodewaard Nuclear Power Plant (GKN)',
    subtitle: 'First Dutch Commercial Power Reactor (58 MWe BWR) in Safe Enclosure',
    location: 'Dodewaard, Gelderland (Waal River)',
    status: 'Safe Enclosure (Decommissioning)',
    category: 'Historical Generation & Decommissioning',
    color: '#ea580c',
    laymanSummary: 'The Netherlands’ very first nuclear power plant (1969–1997). All nuclear fuel has been removed, and the building is safely sealed until 2045 while residual radioactivity naturally decays.',
    description: 'Operated by Gemeenschappelijke Kernenergiecentrale Nederland (GKN) from 1969 to 1997, Dodewaard was a 58 MWe natural-circulation Boiling Water Reactor (BWR) built to gain domestic nuclear engineering expertise. Following its 1997 shutdown, all spent fuel was sent for reprocessing (with waste returned to COVRA), and in 2005 the plant entered a 40-year Safe Enclosure (Safestor) period under COVRA oversight prior to final greenfield dismantling in 2045.',
    supplyChainLink: 'All spent fuel removed; legacy operational and future 2045 dismantling wastes managed by COVRA.',
    specs: [
      { label: 'Reactor Type', value: '58 MWe Natural-Circulation BWR' },
      { label: 'Operating Era', value: '1969 – 1997 (28 years)' },
      { label: 'Final Dismantling', value: 'Scheduled for 2045 (40y Safestor decay)' }
    ]
  },
  {
    id: 'shine-thorizon',
    sources: [SRC.wnnNewBuildDelay, SRC.neiFeedStudies, SRC.pallasProgramme], lastChecked: LAST_REVIEW,
    name: 'New Build & Next-Gen Ecosystem (PALLAS, Borssele III/IV, SHINE, Thorizon)',
    subtitle: 'Reactor Replacement, Commercial New-Build & Advanced Nuclear R&D',
    location: 'Petten (NH), Borssele (ZL), Veendam (GR) & Amsterdam',
    status: 'In Development / Construction',
    category: 'Future Infrastructure & SMRs',
    color: '#059669',
    laymanSummary: 'Major future projects underway: the new PALLAS medical reactor in Petten, two large new power stations planned (now expected after 2035), SHINE medical isotopes in Groningen, and Thorizon’s molten salt reactor.',
    description: 'The Netherlands is executing a major nuclear renaissance: (1) PALLAS (55 MWth reactor in Petten, under construction, commissioning ~2030s); (2) Two new 1,000–1,650 MWe Gen-III+ power reactors, prepared by the state-owned company NEO NL (founded 2026), which awarded design studies to Westinghouse (AP1000) and EDF (EPR) in Aug 2026 after KHNP withdrew in 2025; the original 2035 start is no longer considered realistic and the site choice is still pending; (3) SHINE Europe in Veendam (Groningen) developing fusion-accelerator Mo-99/Lu-177 production; (4) Thorizon (Amsterdam/NRG Petten) developing the Thorizon One molten salt SMR using long-lived spent fuel and thorium.',
    supplyChainLink: 'Expands Dutch fuel demand, grid baseload capacity (+2–3.3 GWe), and long-term COVRA repository planning.',
    specs: [
      { label: 'Power New-Build', value: '2x Gen-III+ Reactors (~2,000–3,300 MWe)' },
      { label: 'Isotope Expansion', value: 'PALLAS (Petten) + SHINE Europe (Veendam)' },
      { label: 'Gen-IV & Regulated', value: 'Thorizon MSR · ANVS Regulatory Oversight' }
    ]
  }
];

export interface JourneyStep {
  title: string;
  subtitle: string;
  activeHubs: string[];
  activeTracks: string[];
  flowFilter: 'all' | 'fuel' | 'electricity' | 'waste' | 'medical';
  description: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    title: '01. Raw Uranium & Conversion',
    subtitle: 'From Global Mines to Almelo',
    activeHubs: ['global-uranium', 'urenco'],
    activeTracks: ['track-global-urenco'],
    flowFilter: 'fuel',
    description: 'Natural uranium ore mined in Canada, Kazakhstan, and Australia is chemically converted into uranium hexafluoride (UF₆) at conversion plants in France, Canada, or the US, arriving at Urenco Almelo in steel cylinders containing 0.711% U-235. The uranium belongs to power companies around the world, not to Urenco.'
  },
  {
    title: '02. Centrifugal Enrichment',
    subtitle: 'Urenco Almelo (5,000 tSWU/yr) & ETC',
    activeHubs: ['urenco', 'global-uranium', 'foreign-fabricators', 'covra'],
    activeTracks: ['track-urenco-world', 'track-urenco-fabricators', 'track-urenco-covra'],
    flowFilter: 'fuel',
    description: 'Using carbon-fiber gas centrifuges built by co-located ETC, Urenco Nederland concentrates U-235 to roughly 3.5%–5% for power plants. It does this as a service: almost all of the enriched uranium goes back to the customer power companies abroad, with only a small share used for Dutch fuel. Leftover depleted UF₆ tails are deconverted in France or the UK into solid U₃O₈ oxide before storage in COVRA’s VOG-2 vault.'
  },
  {
    title: '03. Clean Baseload Power',
    subtitle: 'EPZ Borssele Feeding the Dutch Grid',
    activeHubs: ['foreign-fabricators', 'epz', 'grid'],
    activeTracks: ['track-fabricators-epz', 'track-epz-grid'],
    flowFilter: 'electricity',
    description: 'Framatome Lingen (Germany) fabricates UO₂ fuel rods and Orano Melox (France) fabricates recycled MOX fuel for EPZ Borssele. Inside the 485 MWe net reactor, controlled nuclear fission delivers ~4 TWh/yr of continuous carbon-free electricity to TenneT’s 380kV national grid.'
  },
  {
    title: '04. Life-Saving Medical Isotopes',
    subtitle: 'Two Routes: Petten Reactor & Cyclotron Network',
    activeHubs: ['foreign-fabricators', 'nrg-pallas', 'curium-petten', 'cyclotron-network', 'healthcare'],
    activeTracks: ['track-fabricators-nrg', 'track-nrg-curium', 'track-curium-healthcare', 'track-cyclotron-healthcare'],
    flowFilter: 'medical',
    description: 'Reactor route (violet): LEU target plates from Framatome CERCA (France) are irradiated in the 45 MWth High Flux Reactor in Petten; next door on the same campus, Curium processes the irradiated targets into Molybdenum-99 and Lutetium-177 for daily dispatch to hospitals in 100+ countries. Cyclotron route (rose, dotted): separately, about a dozen cyclotrons at hospitals and companies across the country (the largest commercial producer being BV Cyclotron VU in Amsterdam), with no reactor involved, make short-lived imaging tracers such as F-18 FDG for PET and SPECT scans, mostly for Dutch hospitals.'
  },
  {
    title: '05. 100-Year Safe Stewardship',
    subtitle: 'COVRA HABOG & VOG-2 Vaults in Zeeland',
    activeHubs: ['epz', 'foreign-fabricators', 'nrg-pallas', 'curium-petten', 'urenco', 'covra'],
    activeTracks: ['track-epz-fabricators', 'track-fabricators-covra', 'track-nrg-covra', 'track-curium-covra', 'track-urenco-covra'],
    flowFilter: 'waste',
    description: 'Dutch nuclear wastes converge at state-owned COVRA. Borssele’s spent fuel first travels to Orano La Hague (France); recovered plutonium returns as MOX fuel, and the remaining high-level waste comes back encased in glass to the passively air-cooled orange HABOG vault. Deconverted U₃O₈ tails rest in VOG-2, and medical/research waste in LOG, ahead of ~2130 deep geological disposal.'
  }
];

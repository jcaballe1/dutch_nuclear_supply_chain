# Dutch Nuclear Atlas

An interactive map of the Dutch nuclear supply chain, written for non-specialists. It follows the material from uranium mines to enrichment in Almelo, power generation in Borssele, medical isotopes from the Petten reactor and the national cyclotron network, and waste storage at COVRA.

The app shows **where material physically goes**, including the flows that leave and re-enter the country:

- Urenco Almelo enriches uranium as a service; almost all of its output is exported to foreign power plants.
- Borssele's spent fuel is reprocessed at La Hague (France). The plutonium returns as MOX fuel, and the high-level waste comes back encased in glass for storage at COVRA.
- The research-reactor fuel (~19.75% enriched uranium, HALEU) comes from abroad, not from Almelo.
- Medical isotopes come by two independent routes: the Petten reactor, and about a dozen cyclotrons that need no reactor.

## Features

- **Flow map** in three columns (upstream → midstream → downstream), with one line style per material: uranium & fuel, electricity, reactor isotopes, cyclotron tracers, and waste & tails.
- **Filters** to show one material flow at a time.
- **Click any facility or line** for a plain-language summary beside the map. A full dossier per facility gives key facts, inputs and outputs, connections and sources.
- **5-chapter guided story** that walks through the supply chain, highlighting each step on the map.
- **Facility Directory** listing all Dutch nuclear sites, including those not on the map (TU Delft reactor, ETC, Dodewaard, new-build projects).
- **National Briefing** on policy context, including a list of the facts most likely to change.
- **Sources and "last checked" dates** on every entry. They turn amber when an entry is more than 12 months old.

Designed for desktop/laptop screens.

## Run locally

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (needed by Vite 8). No API keys or environment variables are needed.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` (a static site; host it anywhere) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check with TypeScript |

Built with React, TypeScript, Vite and Tailwind CSS. The map is a hand-built SVG.

## Project structure

```
src/
  data/nuclearData.ts         All content: facilities, flows, guided story, sources, watchlist
  data/mapGeometry.ts         Country outlines used in the map icons
  components/FlowMapSvg.tsx   The map (facility boxes, flow lines, labels)
  components/SelectionPanel.tsx   Summary of the clicked facility or line (left sidebar)
  components/JourneyPlayer.tsx    Guided story (left sidebar)
  components/HubInspectorModal.tsx    Full facility dossier
  components/FacilityRegistryView.tsx Facility Directory
  components/NationalContextModal.tsx National Briefing
  components/SourceLine.tsx   "Sources · last checked" footer
```

To change what the app says, edit `src/data/nuclearData.ts`; the components only display it. The exceptions are the National Briefing text, which is in `NationalContextModal.tsx`, and the map coordinates, which are in `FlowMapSvg.tsx` and in each entry's `pathD` / `labelX` / `labelY`.

## Scope and accuracy

This is a simplified map, built to balance accuracy against readability. By design, it leaves out:

- Industrial radioactive residues (NORM), sealed sources and Co-60 sterilisation.
- Transport routes.
- Supply-risk detail, such as dependence on Russian uranium services and on reactor materials like zirconium and lithium-7.

Figures were last reviewed in December 2026 against the sources linked in the app. Check the "last checked" date before relying on any figure.

## Keeping the facts current

Every facility (`HUBS`, `ADDITIONAL_DUTCH_FACILITIES`) and every pathway (`FLOW_TRACKS`) in `src/data/nuclearData.ts` carries:

- `sources`: links shown in small print in the summary panel, the dossier and the Facility Directory. Shared links are defined once, in the `SRC` object. Pathways without their own sources point readers to the two facilities they connect.
- `lastChecked`: `'YYYY-MM'` of the last time the entry was verified. Once it is older than `REVIEW_INTERVAL_MONTHS` (12), the app shows it in amber with "(due for review)".
- `checkNote` (optional): flags anything that could not be verified, shown in amber.

### Yearly review (next due: Dec 2027)

1. **Watchlist first.** Re-check each item in `FACT_WATCHLIST`, which is also shown in the National Briefing, section 05: Borssele ownership and operating life, the new-build programme, Urenco Almelo capacity, PALLAS status and HALEU supply. Update `current`, `source` and `lastChecked`.
2. **Propagate changes.** A changed watchlist fact also appears in the dossier text and the National Briefing. Search `nuclearData.ts` and `src/components/NationalContextModal.tsx` for the old wording.
3. **Remaining entries.** Skim each facility and pathway; update facts and add a source where one is missing.
4. **Resolve `checkNote`s** where possible. Currently RID Delft and Dodewaard have no linked source, Dodewaard's licence holder is unconfirmed, and the cyclotron site list dates from 2022.
5. **Date the review honestly.** Entries use the shared constant `lastChecked: LAST_REVIEW`. Before bumping `LAST_REVIEW` to the new month, replace it with the old literal date (e.g. `lastChecked: '2026-12'`) on every entry you did *not* re-check. Those entries then keep showing their real age and turn amber when due.
6. Run `npm run lint` and `npm run build`.

**Rule of thumb for additions:** put something on the map only if it changes where material physically goes, or what a layperson would conclude. Everything else belongs in a dossier, the Facility Directory or the National Briefing.

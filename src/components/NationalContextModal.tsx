import React from 'react';
import { X, CheckCircle2, ShieldCheck, CalendarClock } from 'lucide-react';
import { FACT_WATCHLIST, REVIEW_INTERVAL_MONTHS, formatChecked, isStale } from '../data/nuclearData';

interface NationalContextModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NationalContextModal: React.FC<NationalContextModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] border border-stone-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-200 bg-white flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
              National Briefing
            </span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight font-serif-editorial mt-0.5">
              Dutch Nuclear Energy Policy &amp; Landscape
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
          
          {/* Section 1: Borssele Plant, MOX & New-Build Expansion */}
          <div className="p-4 rounded-xl bg-white border border-stone-200/90 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              01. EPZ Borssele (KCB), MOX Recycling &amp; Commercial New-Build
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              Operated by EPZ (30% RWE; in Sept 2026 the Dutch state agreed to buy the other 70% from Zeeland’s province and municipalities, pending approval), the Siemens/KWU 2-loop PWR at Borssele (512 MWe gross / 485 MWe net) is the Netherlands’ sole operating commercial nuclear power plant (following the 1997 shutdown of the 58 MWe Dodewaard BWR, currently in 40-year Safe Enclosure until 2045). Licensed since 2011 to load up to 40% Mixed Oxide (MOX) fuel (fabricated by Orano Melox alongside UO₂ assemblies from Framatome Lingen), Borssele’s spent fuel is reprocessed at Orano La Hague, with plutonium returning as MOX and vitrified waste returning to COVRA. In 2026 parliament removed the legal 2033 closure date; operation to 2054 is the aim but still needs a new permit. Furthermore, state-owned NEO NL is preparing two new 1,000–1,650 MWe Gen-III+ reactors (design studies with Westinghouse AP1000 and EDF EPR since Aug 2026; KHNP withdrew in 2025), with the first unit now expected after 2035, plus SMR developments (such as Thorizon).
            </p>
          </div>

          {/* Section 2: Medical Radioisotope Leadership & Academic Reactors */}
          <div className="p-4 rounded-xl bg-white border border-stone-200/90 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
              02. Petten (NRG PALLAS &amp; Curium), RID TU Delft &amp; SHINE Veendam
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              Owned by the European Commission’s Joint Research Centre (JRC) and operated by NRG PALLAS, the 45 MWth High Flux Reactor (HFR) in Petten, together with the co-located Curium Pharmaceuticals radiochemical extraction plant, supplies ~65% of European and ~30% of global medical isotopes (Mo-99/Tc-99m, Lu-177, I-131, Ir-192) for 30,000+ patients daily. Construction of the 55 MWth PALLAS replacement reactor is underway in Petten. Complementing Petten is the 2.3 MWth HOR research reactor at Reactor Institute Delft (TU Delft, equipped with the OYSTER Cold Neutron Source) and SHINE Europe’s planned accelerator-driven isotope plant in Veendam (Groningen).
            </p>
          </div>

          {/* Section 3: Urenco, ETC & Stable Isotopes */}
          <div className="p-4 rounded-xl bg-white border border-stone-200/90 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              03. Urenco Almelo, Enrichment Technology Company (ETC) &amp; Stable Isotopes
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              Founded under the 1970 Treaty of Almelo (NL, UK, DE), Urenco Group holds ~25–30% of global enrichment capacity across four plants (Almelo NL, Capenhurst UK, Gronau DE, Eunice USA). Urenco Nederland (UNL) in Almelo provides ~5,000 tSWU/yr (~8% of world capacity), with roughly +1,500 tSWU/yr being added in two stages (from 2027 and ~2030). Urenco enriches uranium owned by its customer utilities, so well over 95% of Almelo’s output is exported to power plants abroad. Almelo does not make the ~19.75% enriched uranium (HALEU) used in research reactors such as Petten’s; that comes from abroad. Co-located in Almelo is Enrichment Technology Company (ETC, a 50/50 Urenco–Orano JV manufacturing TC-12/TC-21 carbon-fiber centrifuges) and Urenco Stable Isotopes, producing enriched stable isotopes for medical precursors, industrial tracing, and Silicon-28 quantum computing chips.
            </p>
          </div>

          {/* Section 4: COVRA Vault Architecture & Deconversion */}
          <div className="p-4 rounded-xl bg-white border border-stone-200/90 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
              04. COVRA: HABOG, VOG-2 Sundial &amp; 100-Year Above-Ground Stewardship
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              State-owned COVRA in Vlissingen-Oost stores the Netherlands’ radioactive waste for at least 100 years ahead of deep geological disposal (~2130). Vitrified HLW from Orano La Hague and spent research reactor fuel are passively air-cooled in the orange HABOG vault, designed with artist William Verstraeten, inscribed with <em>E = mc²</em>, <em>E = h·c/λ</em>, and <em>E = h·ν</em>, and repainted lighter every 20 years until white in 2103. Depleted UF₆ tails from Urenco are first deconverted at Orano Tricastin (FR) or Capenhurst (UK) into stable U₃O₈ oxide and stored in COVRA’s VOG and bright-blue VOG-2 building (featuring Europe’s largest sundial), alongside LOG for low/intermediate-level wastes.
            </p>
          </div>

          {/* Section 5: Facts most likely to change */}
          <div className="p-4 rounded-xl bg-white border border-amber-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-amber-600 shrink-0" />
              05. Facts Most Likely to Change
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              These figures move with politics and projects. Each shows when it was last checked; an amber date means it is due for review (every {REVIEW_INTERVAL_MONTHS} months).
            </p>
            <ul className="divide-y divide-stone-100">
              {FACT_WATCHLIST.map(item => {
                const stale = isStale(item.lastChecked);
                return (
                  <li key={item.topic} className="py-2 text-xs">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-slate-900">{item.topic}</span>
                      <span className={`shrink-0 text-[10.5px] ${stale ? 'font-semibold text-amber-700' : 'text-slate-500'}`}>
                        Checked {formatChecked(item.lastChecked)}{stale && ' · due'}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed mt-0.5">{item.current}</p>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      Shown in: {item.shownIn} ·{' '}
                      <a href={item.source.url} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline">
                        {item.source.label}
                      </a>
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Section 6: Regulatory Oversight */}
          <div className="p-4 rounded-xl bg-stone-100 border border-stone-200 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Independent Regulatory Oversight:</strong> All Dutch nuclear facilities and material transports are licensed and inspected by the independent <strong>Autoriteit Nucleaire Veiligheid en Stralingsbescherming (ANVS)</strong> under the Dutch Nuclear Energy Act (Kernenergiewet), alongside mandatory Euratom Treaty and IAEA safeguards verification.
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-white flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Close Briefing
          </button>
        </div>

      </div>
    </div>
  );
};

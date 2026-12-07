import React from 'react';
import { HUBS, ADDITIONAL_DUTCH_FACILITIES } from '../data/nuclearData';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { SourceLine } from './SourceLine';

interface FacilityRegistryViewProps {
  onSelectHubOnMap: (hubId: string) => void;
  onOpenDetails: (hubId: string) => void;
}

export const FacilityRegistryView: React.FC<FacilityRegistryViewProps> = ({
  onSelectHubOnMap,
  onOpenDetails,
}) => {
  const mainHubs = Object.values(HUBS).filter(h => h.type === 'hub');
  const peripheralNodes = Object.values(HUBS).filter(h => h.type === 'peripheral');

  return (
    <div className="max-w-7xl mx-auto space-y-10 py-8 px-4 sm:px-6 animate-in fade-in duration-200">
      
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-800 block">
            Complete National Inventory
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-serif-editorial">
            Netherlands Nuclear Infrastructure Directory
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Every facility in the Dutch nuclear cycle, from the {mainHubs.length} domestic facilities on the map (including Curium Petten and the national cyclotron network) to co-located industrial &amp; academic sites (RID TU Delft, ETC, Dodewaard) and European fuel cycle partners. Each entry starts with a plain-English summary followed by technical specs.
          </p>
        </div>

        <div className="text-xs text-slate-600 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
          <span>Regulated by <strong>ANVS</strong> · Euratom · IAEA</span>
        </div>
      </div>

      {/* 1. Primary Domestic Hubs */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-200 pb-2">
          <h3 className="text-base font-bold text-slate-900 font-serif-editorial">
            01. Domestic Supply Chain Facilities ({mainHubs.length} Map Nodes)
          </h3>
          <span className="text-xs text-slate-500">Almelo · Petten · Amsterdam · Borssele · Vlissingen-Oost</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mainHubs.map(hub => (
            <div
              key={hub.id}
              className="p-6 rounded-xl bg-white border border-stone-200/90 hover:border-stone-300 transition-all flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{hub.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-600">{hub.tag}</span>
                </div>

                <h4 className="text-xl font-bold text-slate-900 font-serif-editorial mt-1">
                  {hub.name}
                </h4>

                {/* Layman summary */}
                <p className="text-xs sm:text-sm text-slate-700 mt-2.5 leading-relaxed">
                  {hub.laymanSummary}
                </p>

                {/* Quick specs */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-stone-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Annual Scale</span>
                    <span className="font-semibold text-slate-800 tabular-nums">{hub.annualCapacity}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Primary Output</span>
                    <span className="font-semibold text-slate-800 block">{hub.outputs[0]}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-stone-200/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectHubOnMap(hub.id)}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 transition-colors flex items-center gap-1"
                >
                  <span>Highlight on Map</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenDetails(hub.id)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
                >
                  Open Technical Dossier
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Additional Domestic Nuclear Infrastructure (RID Delft, ETC, Dodewaard, Next-Gen) */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-200 pb-2">
          <h3 className="text-base font-bold text-slate-900 font-serif-editorial">
            02. Academic, Co-Located, Decommissioning &amp; Future Dutch Facilities
          </h3>
          <span className="text-xs text-slate-500">TU Delft · ETC Almelo · Dodewaard · New-Build</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADDITIONAL_DUTCH_FACILITIES.map(item => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-white border border-stone-200/90 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">{item.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>

                <h4 className="text-base font-bold text-slate-900 font-serif-editorial mt-1 leading-snug">
                  {item.name}
                </h4>

                {/* Layman explanation */}
                <p className="text-xs text-slate-800 font-medium mt-2 leading-relaxed">
                  {item.laymanSummary}
                </p>

                {/* Technical details */}
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200/80 space-y-2">
                <div className="grid grid-cols-1 gap-1 text-[11px]">
                  {item.specs.map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">{s.label}:</span>
                      <span className="font-semibold text-slate-800 text-right tabular-nums">{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-stone-100 text-[11px] text-slate-600">
                  <strong className="text-slate-800">Supply Chain Role: </strong>
                  {item.supplyChainLink}
                </div>
                <div className="pt-2 border-t border-stone-100">
                  <SourceLine sources={item.sources} lastChecked={item.lastChecked} checkNote={item.checkNote} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Global & Downstream Integration Nodes */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-200 pb-2">
          <h3 className="text-base font-bold text-slate-900 font-serif-editorial">
            03. European Fuel Cycle &amp; Downstream Integration Partners
          </h3>
          <span className="text-xs text-slate-500">{peripheralNodes.length} Peripheral Map Nodes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {peripheralNodes.map(node => (
            <div
              key={node.id}
              className="p-4 rounded-xl bg-white border border-stone-200/90 hover:border-stone-300 transition-all flex flex-col justify-between shadow-xs"
            >
              <div>
                <p className="text-[11px] text-slate-500">{node.location}</p>
                <h4 className="text-sm font-bold text-slate-900 mt-0.5 font-serif-editorial">
                  {node.name}
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {node.laymanSummary}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectHubOnMap(node.id)}
                  className="text-xs font-semibold text-sky-700 hover:underline flex items-center gap-1"
                >
                  <span>Locate on Map</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  onClick={() => onOpenDetails(node.id)}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-950"
                >
                  Full Specs
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

import React from 'react';
import { HUBS, FLOW_TRACKS, HubData } from '../data/nuclearData';
import { X, ArrowRight, ArrowDownRight, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';
import { SourceLine } from './SourceLine';

interface HubInspectorModalProps {
  hubId: string | null;
  onClose: () => void;
  onSelectConnectedHub: (targetHubId: string) => void;
}

export const HubInspectorModal: React.FC<HubInspectorModalProps> = ({
  hubId,
  onClose,
  onSelectConnectedHub,
}) => {
  if (!hubId) return null;
  const hub: HubData = HUBS[hubId];
  if (!hub) return null;

  const incomingTracks = FLOW_TRACKS.filter(t => t.targetId === hub.id);
  const outgoingTracks = FLOW_TRACKS.filter(t => t.sourceId === hub.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] border border-stone-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-stone-200 bg-white flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1 font-medium text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {hub.location}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-600">{hub.tag}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-serif-editorial mt-1">
              {hub.name}
            </h2>
            <p className="text-xs font-medium text-sky-800 mt-0.5">
              {hub.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div key={hub.id} className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 divide-y divide-stone-200/90">
          
          {/* 1. Plain-Language Summary for Laymen */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800">
              In Plain Language: Why It Matters
            </h4>
            <p className="text-sm leading-relaxed text-slate-800 font-medium">
              {hub.laymanSummary}
            </p>
          </div>

          {/* 2. Key Facts Metric Strip */}
          <div className="pt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {hub.keyFacts.map((fact, i) => (
              <div key={i} className="p-3 rounded-xl bg-white border border-stone-200/90 flex flex-col gap-1">
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block">
                  {fact.label}
                </span>
                <span className="text-xs font-bold text-slate-900 leading-snug tabular-nums">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>

          {/* 3. Technical Engineering Overview */}
          <div className="pt-5 space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Engineering &amp; Supply Chain Specification
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
              {hub.fullDesc}
            </p>
          </div>

          {/* 4. Input vs Output Materials */}
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-stone-200/90">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-800 flex items-center gap-1.5 mb-2">
                <ArrowDownRight className="w-3.5 h-3.5" />
                Feedstock &amp; Material Inputs
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {hub.feedstock.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-sky-600 mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-white border border-stone-200/90">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Products &amp; Critical Outputs
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {hub.outputs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5. Connected Pathways Directory (Click to jump straight to connected facility dossier) */}
          <div className="pt-5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Connected Supply Chain Nodes (Click to Inspect)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {incomingTracks.map(t => {
                const partner = HUBS[t.sourceId];
                return (
                  <button
                    key={t.id}
                    onClick={() => onSelectConnectedHub(t.sourceId)}
                    className="p-3 rounded-xl bg-white border border-stone-200 hover:border-sky-600 transition-all text-left flex items-center justify-between group shadow-2xs"
                  >
                    <div>
                      <span className="text-[10px] text-sky-700 block font-mono font-semibold">Incoming · {t.label}</span>
                      <span className="text-xs font-bold text-slate-900 group-hover:text-sky-800">{partner?.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-700 group-hover:translate-x-0.5 transition-all" />
                  </button>
                );
              })}

              {outgoingTracks.map(t => {
                const partner = HUBS[t.targetId];
                return (
                  <button
                    key={t.id}
                    onClick={() => onSelectConnectedHub(t.targetId)}
                    className="p-3 rounded-xl bg-white border border-stone-200 hover:border-emerald-600 transition-all text-left flex items-center justify-between group shadow-2xs"
                  >
                    <div>
                      <span className="text-[10px] text-emerald-700 block font-mono font-semibold">Outgoing · {t.label}</span>
                      <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-800">{partner?.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Provenance */}
          <div className="pt-4">
            <SourceLine sources={hub.sources} lastChecked={hub.lastChecked} checkNote={hub.checkNote} />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-stone-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-sky-700" />
            <span>Regulated by ANVS (Netherlands), Euratom &amp; IAEA Safeguards</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Close Dossier
          </button>
        </div>

      </div>
    </div>
  );
};

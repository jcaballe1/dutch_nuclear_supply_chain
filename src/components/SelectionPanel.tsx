import React from 'react';
import { HUBS, FLOW_TRACKS } from '../data/nuclearData';
import { ArrowRight, ArrowDown, X } from 'lucide-react';
import { SourceLine } from './SourceLine';

interface SelectionPanelProps {
  selectedHubId: string | null;
  selectedTrackId: string | null;
  onClose: () => void;
  onOpenDetails: (hubId: string) => void;
  /** 'card' stands alone in the rail; 'inline' sits inside the guided-story panel. */
  variant?: 'card' | 'inline';
}

/**
 * Plain-language summary of the clicked facility or pathway, shown beside the map
 * (never on top of it). Hovering only highlights; this appears on click.
 */
export const SelectionPanel: React.FC<SelectionPanelProps> = ({
  selectedHubId,
  selectedTrackId,
  onClose,
  onOpenDetails,
  variant = 'card',
}) => {
  const track = selectedTrackId ? FLOW_TRACKS.find(t => t.id === selectedTrackId) : null;
  const hub = !track && selectedHubId ? HUBS[selectedHubId] : null;
  if (!track && !hub) return null;

  const accent = track ? track.color : hub!.color;
  const shell =
    variant === 'card'
      ? 'bg-white border border-stone-200/90 rounded-xl shadow-xs'
      : 'bg-stone-50 border border-stone-200 rounded-lg';

  const header = (kicker: string, title: string) => (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <span className="block text-[11px] text-slate-500">{kicker}</span>
        <h3 className="font-bold text-slate-900 text-[15px] leading-snug font-serif-editorial mt-0.5">{title}</h3>
      </div>
      <button
        onClick={onClose}
        className="p-1 -mr-1 text-slate-400 hover:text-slate-800 rounded hover:bg-stone-100 transition-colors shrink-0"
        aria-label="Close summary"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className={`${shell} overflow-hidden`}>
      <div className="h-1" style={{ backgroundColor: accent }} />
      <div className="p-3.5 space-y-2.5">
        {track ? (
          <>
            {header('Material pathway', track.label)}

            {/* From -> to, each opening its facility dossier */}
            <div className="flex flex-col gap-0.5 text-[11.5px]">
              <button
                onClick={() => HUBS[track.sourceId] && onOpenDetails(track.sourceId)}
                className="font-semibold text-slate-800 hover:text-sky-700 hover:underline text-left"
              >
                {HUBS[track.sourceId]?.name ?? track.sourceId}
              </button>
              <ArrowDown className="w-3 h-3 text-slate-400" aria-hidden="true" />
              <button
                onClick={() => HUBS[track.targetId] && onOpenDetails(track.targetId)}
                className="font-semibold text-slate-800 hover:text-sky-700 hover:underline text-left"
              >
                {HUBS[track.targetId]?.name ?? track.targetId}
              </button>
            </div>

            <p className="text-xs text-slate-800 leading-relaxed">{track.laymanSummary}</p>
            <p className="text-[11px] text-slate-500 leading-relaxed">{track.details}</p>

            <SourceLine
              sources={track.sources ?? []}
              lastChecked={track.lastChecked}
              checkNote={track.checkNote}
              fallbackText="see the dossiers of the two connected facilities"
            />
          </>
        ) : (
          <>
            {header(`${hub!.location}`, hub!.name)}
            <p className="text-[11px] font-medium" style={{ color: hub!.strokeColor }}>
              {hub!.annualCapacity}
            </p>
            <p className="text-xs text-slate-800 leading-relaxed">{hub!.laymanSummary}</p>
            <button
              onClick={() => onOpenDetails(hub!.id)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Open full dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

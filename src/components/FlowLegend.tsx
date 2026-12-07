import React from 'react';

/** A short line drawn exactly like its map pathway (same colour and dash pattern). */
const LineSample: React.FC<{ color: string; dash: string; round?: boolean }> = ({ color, dash, round }) => (
  <svg width="28" height="6" viewBox="0 0 28 6" className="shrink-0" aria-hidden="true">
    <line
      x1="1"
      y1="3"
      x2="27"
      y2="3"
      stroke={color}
      strokeWidth="2.5"
      strokeDasharray={dash}
      strokeLinecap={round ? 'round' : 'butt'}
    />
  </svg>
);

const ITEMS: { label: string; detail: string; color: string; dash: string; round?: boolean }[] = [
  { label: 'Uranium & fuel', detail: 'UF₆, UO₂ & MOX', color: '#0284c7', dash: '7 4' },
  { label: 'Electricity', detail: '485 MWe from Borssele to TenneT', color: '#ca8a04', dash: '9 2' },
  { label: 'Reactor isotopes', detail: 'HFR ➔ Curium, Petten', color: '#7c3aed', dash: '6 4' },
  { label: 'Cyclotron tracers', detail: 'No reactor · ~12 cyclotrons nationwide', color: '#db2777', dash: '0.1 5', round: true },
  { label: 'Waste & tails', detail: 'To COVRA', color: '#ea580c', dash: '5 6' },
];

/** Single-row key under the map; the longer explanations sit in each item's hover text. */
export const FlowLegend: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-2 pt-1 text-xs text-slate-600">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
        {ITEMS.map(item => (
          <div key={item.label} className="flex items-center gap-2" title={item.detail}>
            <LineSample color={item.color} dash={item.dash} round={item.round} />
            <span className="font-medium text-slate-700">{item.label}</span>
          </div>
        ))}
      </div>

      <span className="text-[11px] text-slate-500">
        Click any facility or line for its plain-language story
      </span>
    </div>
  );
};

import React from 'react';
import { RotateCcw, Compass } from 'lucide-react';

interface FlowControlsProps {
  activeFlowFilter: 'all' | 'fuel' | 'electricity' | 'waste' | 'medical';
  onSelectFilter: (filter: 'all' | 'fuel' | 'electricity' | 'waste' | 'medical') => void;
  onResetFocus: () => void;
  hasActiveFocus: boolean;
  isTourActive: boolean;
  onToggleTour: () => void;
  variant?: 'bar' | 'rail';
}

export const FlowControls: React.FC<FlowControlsProps> = ({
  activeFlowFilter,
  onSelectFilter,
  onResetFocus,
  hasActiveFocus,
  isTourActive,
  onToggleTour,
  variant = 'bar',
}) => {
  const isRail = variant === 'rail';
  const filters: { id: 'all' | 'fuel' | 'electricity' | 'waste' | 'medical'; label: string; colorClass: string }[] = [
    { id: 'all', label: 'All Material Flows', colorClass: 'border-slate-900' },
    { id: 'fuel', label: 'Uranium & Fuel', colorClass: 'border-sky-600' },
    { id: 'electricity', label: 'Grid Electricity', colorClass: 'border-yellow-600' },
    { id: 'medical', label: 'Medical Isotopes', colorClass: 'border-violet-600' },
    { id: 'waste', label: 'Waste Stewardship', colorClass: 'border-orange-600' },
  ];

  return (
    <div
      className={
        isRail
          ? 'flex flex-col gap-3 text-xs'
          : 'flex flex-wrap items-center justify-between gap-3 bg-white border border-stone-200/90 p-2 rounded-xl shadow-xs text-xs'
      }
    >
      
      {/* Segmented Flow Filter Buttons (stacked vertically in the rail on wide screens) */}
      <div
        className={
          isRail
            ? 'flex flex-row xl:flex-col gap-1 overflow-x-auto xl:overflow-visible p-0.5 bg-stone-100/90 rounded-lg max-w-full'
            : 'flex items-center gap-1 overflow-x-auto p-0.5 bg-stone-100/90 rounded-lg max-w-full'
        }
      >
        {filters.map(f => {
          const isActive = activeFlowFilter === f.id;
          const activeBorder = isRail ? `border-b-2 xl:border-b-0 xl:border-l-4 ${f.colorClass}` : `border-b-2 ${f.colorClass}`;
          return (
            <button
              key={f.id}
              onClick={() => onSelectFilter(f.id)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 text-xs text-left ${
                isActive
                  ? `bg-white text-slate-950 font-semibold shadow-xs ${activeBorder}`
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Right Action: Clear Selection or Launch 5-Step Guided Story */}
      <div className={isRail ? 'flex flex-col gap-2' : 'flex items-center gap-2 ml-auto shrink-0'}>
        {hasActiveFocus && (
          <button
            onClick={onResetFocus}
            className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-stone-100 transition-colors flex items-center gap-1.5 border border-stone-200 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Selection</span>
          </button>
        )}

        <button
          onClick={onToggleTour}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            isTourActive
              ? 'bg-stone-200 text-slate-900 hover:bg-stone-300'
              : 'bg-sky-700 text-white hover:bg-sky-800 shadow-xs'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>{isTourActive ? 'Close Guided Story' : 'Start 5-Step Guided Story'}</span>
        </button>
      </div>

    </div>
  );
};

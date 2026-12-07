import React, { useEffect, useRef } from 'react';
import { JOURNEY_STEPS, HUBS } from '../data/nuclearData';
import { ChevronLeft, ChevronRight, RotateCcw, ArrowUpRight, X, Compass } from 'lucide-react';
import { SelectionPanel } from './SelectionPanel';

interface JourneyPlayerProps {
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  onExitTour: () => void;
  onOpenDetails?: (hubId: string) => void;
  /** A pathway clicked on the map during the story; its summary shows inside this panel. */
  selectedTrackId?: string | null;
  onClearSelection?: () => void;
}

/**
 * Guided story, laid out to sit in the left rail beside the map so the map stays in view
 * while each chapter highlights its facilities and pathways.
 */
export const JourneyPlayer: React.FC<JourneyPlayerProps> = ({
  currentStepIndex,
  onStepChange,
  onExitTour,
  onOpenDetails,
  selectedTrackId,
  onClearSelection,
}) => {
  const step = JOURNEY_STEPS[currentStepIndex];
  const bodyRef = useRef<HTMLDivElement>(null);

  // Bring a newly clicked pathway (or a new chapter) into view at the top of the scrolling text
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [selectedTrackId, currentStepIndex]);
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === JOURNEY_STEPS.length - 1;
  const chapterTitle = (title: string) => title.split('. ')[1] || title;

  return (
    // Capped to the viewport below the sticky top bar: the chapter text scrolls, navigation stays visible
    <div className="w-full bg-white rounded-xl border border-stone-200/90 shadow-xs flex flex-col xl:max-h-[calc(100vh-11.5rem)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5 border-b border-stone-100">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
          <Compass className="w-3.5 h-3.5" />
          Guided story
          <span className="font-normal text-slate-500">
            · {currentStepIndex + 1} of {JOURNEY_STEPS.length}
          </span>
        </span>
        <button
          onClick={onExitTour}
          className="p-1 text-slate-400 hover:text-slate-800 rounded hover:bg-stone-100 transition-colors"
          aria-label="Close guided story"
          title="Back to the free map"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chapter list */}
      <ol className="px-2 py-2 space-y-0.5 border-b border-stone-100">
        {JOURNEY_STEPS.map((s, idx) => {
          const isActive = idx === currentStepIndex;
          const isPassed = idx < currentStepIndex;
          return (
            <li key={idx}>
              <button
                onClick={() => onStepChange(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-left text-xs transition-colors ${
                  isActive
                    ? 'bg-sky-50 text-slate-950 font-semibold'
                    : isPassed
                    ? 'text-slate-700 hover:bg-stone-50'
                    : 'text-slate-500 hover:bg-stone-50 hover:text-slate-800'
                }`}
              >
                <span
                  className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-[10.5px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-sky-700 text-white'
                      : isPassed
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-stone-100 text-slate-500'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="truncate">{chapterTitle(s.title)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Current chapter (scrolls when long) */}
      <div ref={bodyRef} className="px-4 py-3.5 space-y-2 flex-1 min-h-0 overflow-y-auto">
        {selectedTrackId && onOpenDetails && onClearSelection && (
          <div className="pb-1.5">
            <SelectionPanel
              variant="inline"
              selectedHubId={null}
              selectedTrackId={selectedTrackId}
              onClose={onClearSelection}
              onOpenDetails={onOpenDetails}
            />
          </div>
        )}
        <div>
          <h3 className="text-base font-bold text-slate-900 font-serif-editorial leading-snug">
            {chapterTitle(step.title)}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{step.subtitle}</p>
        </div>
        <p className="text-[13px] text-slate-700 leading-relaxed">{step.description}</p>

        {onOpenDetails && (
          <div className="pt-1.5">
            <span className="block text-[11px] text-slate-500 mb-1.5">Facilities in this chapter</span>
            <div className="flex flex-wrap gap-1.5">
              {step.activeHubs.map(hubId => {
                const hub = HUBS[hubId];
                if (!hub) return null;
                return (
                  <button
                    key={hubId}
                    onClick={() => onOpenDetails(hubId)}
                    className="px-2 py-1 rounded-md bg-white border border-stone-300 hover:border-sky-600 text-[11px] font-medium text-slate-800 hover:text-sky-800 transition-colors flex items-center gap-1"
                  >
                    <span>{hub.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Navigation (always visible) */}
      <div className="px-4 pb-3.5 pt-3 space-y-2.5 border-t border-stone-100 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onStepChange(currentStepIndex - 1)}
            disabled={isFirst}
            className="flex-1 px-3 py-2 rounded-lg text-xs font-medium bg-stone-100 text-slate-700 hover:bg-stone-200 disabled:opacity-35 disabled:hover:bg-stone-100 transition-colors flex items-center justify-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          {isLast ? (
            <button
              onClick={onExitTour}
              className="flex-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors flex items-center justify-center gap-1"
            >
              <span>Finish</span>
            </button>
          ) : (
            <button
              onClick={() => onStepChange(currentStepIndex + 1)}
              className="flex-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors flex items-center justify-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
        {!isFirst && (
          <button
            onClick={() => onStepChange(0)}
            className="w-full text-[11px] text-slate-500 hover:text-slate-900 flex items-center justify-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restart story</span>
          </button>
        )}
      </div>
    </div>
  );
};

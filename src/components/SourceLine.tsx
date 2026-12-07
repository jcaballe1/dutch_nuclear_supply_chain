import React from 'react';
import { BookOpen, AlertTriangle } from 'lucide-react';
import { SourceRef, formatChecked, isStale } from '../data/nuclearData';

interface SourceLineProps {
  sources: SourceRef[];
  lastChecked: string;
  checkNote?: string;
  /** Shown when the entry has no sources of its own (e.g. a pathway inheriting from its facilities). */
  fallbackText?: string;
}

/**
 * Small, unobtrusive provenance footer: where the facts come from and when they were last checked.
 * Turns amber when the last check is older than the review interval, so stale facts are visible.
 */
export const SourceLine: React.FC<SourceLineProps> = ({ sources, lastChecked, checkNote, fallbackText }) => {
  const stale = isStale(lastChecked);

  return (
    <div className="text-[10.5px] leading-relaxed text-slate-500 space-y-1">
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
        <BookOpen className="w-3 h-3 text-slate-400 self-center shrink-0" aria-hidden="true" />
        <span className="font-semibold text-slate-600">Sources:</span>
        {sources.length > 0 ? (
          sources.map((s, i) => (
            <span key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 hover:text-sky-900 hover:underline"
              >
                {s.label}
              </a>
              {i < sources.length - 1 && <span aria-hidden="true">;</span>}
            </span>
          ))
        ) : (
          <span className="italic">{fallbackText ?? 'none linked yet'}</span>
        )}
        <span aria-hidden="true">·</span>
        <span className={stale ? 'font-semibold text-amber-700' : ''}>
          Last checked {formatChecked(lastChecked)}
          {stale && ' (due for review)'}
        </span>
      </div>
      {checkNote && (
        <div className="flex items-start gap-1.5 text-amber-800">
          <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{checkNote}</span>
        </div>
      )}
    </div>
  );
};

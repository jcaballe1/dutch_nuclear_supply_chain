import React from 'react';

interface TopNavProps {
  onHome: () => void;
  onOpenInfo: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onHome, onOpenInfo }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-stone-200/90 px-3 sm:px-4 py-3.5">
      <div className="max-w-[1536px] mx-auto flex items-center justify-between gap-8">
        
        {/* Wordmark (returns to the supply chain map) */}
        <button
          onClick={onHome}
          className="text-lg font-bold tracking-tight text-slate-900 font-serif-editorial whitespace-nowrap shrink-0 hover:text-sky-800 transition-colors text-left"
        >
          Dutch Nuclear Atlas
        </button>

        {/* Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenInfo}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            National Policy &amp; Context
          </button>
        </div>

      </div>
    </header>
  );
};


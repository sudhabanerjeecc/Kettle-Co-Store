import React from 'react';
import { Settings, Eye, Loader, FileQuestion, AlertTriangle, CheckSquare } from 'lucide-react';

export type PDPState = 'normal' | 'loading' | 'empty' | 'error';

interface StateDashboardProps {
  currentState: PDPState;
  onChangeState: (state: PDPState) => void;
  onTriggerToast: () => void;
}

export const StateDashboard: React.FC<StateDashboardProps> = ({
  currentState,
  onChangeState,
  onTriggerToast,
}) => {
  return (
    <div className="w-full border-b border-espresso/15 bg-cream-light py-3 px-4 shadow-sm z-40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title / Badge */}
        <div className="flex items-center gap-2 text-espresso">
          <Settings className="h-4.5 w-4.5 text-copper" />
          <span className="text-xs font-bold uppercase tracking-wider font-sans">
            Kettle & Co. state controls
          </span>
        </div>

        {/* State Toggle Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {/* Normal State */}
          <button
            onClick={() => onChangeState('normal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              currentState === 'normal'
                ? 'bg-espresso text-cream'
                : 'text-espresso bg-espresso/5 hover:bg-espresso/10'
            }`}
            aria-pressed={currentState === 'normal'}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Interactive PDP</span>
          </button>

          {/* Loading State */}
          <button
            onClick={() => onChangeState('loading')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              currentState === 'loading'
                ? 'bg-espresso text-cream'
                : 'text-espresso bg-espresso/5 hover:bg-espresso/10'
            }`}
            aria-pressed={currentState === 'loading'}
          >
            <Loader className="h-3.5 w-3.5 animate-spin" />
            <span>Skeletons (Loading)</span>
          </button>

          {/* Empty State */}
          <button
            onClick={() => onChangeState('empty')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              currentState === 'empty'
                ? 'bg-espresso text-cream'
                : 'text-espresso bg-espresso/5 hover:bg-espresso/10'
            }`}
            aria-pressed={currentState === 'empty'}
          >
            <FileQuestion className="h-3.5 w-3.5" />
            <span>Empty State</span>
          </button>

          {/* Error State */}
          <button
            onClick={() => onChangeState('error')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              currentState === 'error'
                ? 'bg-espresso text-cream'
                : 'text-espresso bg-espresso/5 hover:bg-espresso/10'
            }`}
            aria-pressed={currentState === 'error'}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Error State</span>
          </button>
        </div>

        {/* Trigger Action */}
        <div className="flex items-center">
          <button
            onClick={onTriggerToast}
            disabled={currentState === 'empty' || currentState === 'error'}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold text-cream bg-copper hover:bg-copper-dark disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Test Success Toast</span>
          </button>
        </div>
      </div>
    </div>
  );
};

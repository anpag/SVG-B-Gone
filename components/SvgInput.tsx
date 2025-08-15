
import React from 'react';
import { ConvertIcon } from './icons/ConvertIcon';
import { ClearIcon } from './icons/ClearIcon';

interface SvgInputProps {
  svgInput: string;
  setSvgInput: (value: string) => void;
  onConvert: () => void;
  onClear: () => void;
  isLoading: boolean;
  scale: number;
  setScale: (value: number) => void;
}

const placeholderSvg = `<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" stroke="green" stroke-width="4" fill="yellow" />
</svg>
`;

export const SvgInput: React.FC<SvgInputProps> = ({ svgInput, setSvgInput, onConvert, onClear, isLoading, scale, setScale }) => {
  return (
    <div className="flex flex-col bg-slate-800 rounded-lg border border-slate-700 shadow-lg h-[60vh] lg:h-auto">
      <div className="p-4 border-b border-slate-700 flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-lg font-semibold text-slate-300">SVG Input</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label htmlFor="scale-input" className="text-sm font-medium text-slate-400">
              Scale
            </label>
            <input
              id="scale-input"
              type="number"
              value={scale}
              onChange={(e) => {
                const newScale = parseFloat(e.target.value);
                if (newScale > 0) {
                  setScale(newScale);
                }
              }}
              className="w-20 rounded-md bg-slate-700 p-1.5 text-center text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              min="0.1"
              max="20"
              step="0.1"
              title="Set the output PNG resolution scale factor"
              aria-label="Resolution scale factor"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClear}
              disabled={isLoading || !svgInput}
              className="flex items-center space-x-2 px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Clear Input"
            >
              <ClearIcon className="w-4 h-4" />
              <span>Clear</span>
            </button>
            <button
              onClick={onConvert}
              disabled={isLoading || !svgInput}
              className="flex items-center space-x-2 px-4 py-1.5 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-500 disabled:bg-cyan-800 disabled:cursor-wait transition-colors"
            >
              <ConvertIcon className="w-4 h-4" />
              <span>{isLoading ? 'Converting...' : 'Convert'}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="flex-grow p-1">
        <textarea
          value={svgInput}
          onChange={(e) => setSvgInput(e.target.value)}
          placeholder={placeholderSvg}
          className="w-full h-full p-3 bg-slate-900/50 text-slate-300 font-mono text-sm resize-none rounded-b-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          spellCheck="false"
          aria-label="SVG code input"
        />
      </div>
    </div>
  );
};

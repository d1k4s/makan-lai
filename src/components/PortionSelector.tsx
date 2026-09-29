import React from 'react';
import { Variant } from '../types';

interface PortionSelectorProps {
  variants: Variant[];
  selectedIdx: number;
  onChange: (idx: number) => void;
}

export const PortionSelector: React.FC<PortionSelectorProps> = ({ variants, selectedIdx, onChange }) => {
  return (
    <div className="flex bg-canvas border border-primary/10 rounded-sm p-1 w-full">
      {variants.map((v, idx) => (
        <button
          key={v.weight}
          onClick={() => onChange(idx)}
          className={`flex-1 py-1.5 text-xs font-badge tracking-widest uppercase transition-all rounded-sm ${
            selectedIdx === idx 
              ? 'bg-primary-dark shadow-sm text-emas font-bold' 
              : 'text-text-muted hover:text-text-main font-semibold hover:bg-white'
          }`}
        >
          {v.weight}
        </button>
      ))}
    </div>
  );
};
import React from 'react';
import { WA_NUMBER } from '../data/db';
import { MessageCircle } from 'lucide-react';

export const ElevatedScarcityDock: React.FC<{ totalStock: number }> = ({ totalStock }) => {
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo MakanLai Rafla! Saya ingin ikut PO Batch berjalan. Mohon info menu & sisa slotnya ya.")}`;
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-primary-dark border-t border-emas/30 p-4 pb-6 z-50 flex items-center justify-between shadow-[0_-10px_40px_rgb(0,0,0,0.3)]">
      <div className="flex flex-col">
        <span className="font-badge text-[9px] uppercase tracking-widest2 text-emas font-bold mb-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emas animate-pulse"></span> Batch Aktif
        </span>
        <span className="font-serif text-canvas font-bold text-xl leading-none">Sisa {totalStock} Porsi</span>
      </div>
      <a 
        href={waUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="bg-emas text-primary-dark px-5 py-3.5 font-badge font-bold text-[10px] uppercase tracking-widest2 flex items-center gap-2 hover:bg-canvas transition-colors"
      >
        <span>Pesan</span>
        <MessageCircle size={14} />
      </a>
    </div>
  );
};
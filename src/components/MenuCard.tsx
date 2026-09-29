import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Menu } from '../types';
import { PortionSelector } from './PortionSelector';
import { WA_NUMBER } from '../data/db';
import { MessageCircle } from 'lucide-react';

export const MenuCard: React.FC<{ menu: Menu }> = ({ menu }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedVariant = menu.variants[selectedIdx];
  const isSoldOut = menu.stockLeft <= 0;

  // Taktil 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [5, -5]);
  const rotateY = useTransform(x, [-50, 50], [-5, 5]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  const waText = encodeURIComponent(`Halo MakanLai Rafla! Saya mau pesan *${menu.name}* (${selectedVariant.weight}) untuk PO Batch ini. Mohon info harga & ongkir.`);
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${waText}`;

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col h-full relative group border border-emas/20 bg-canvas overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-primary-dark">
        <img 
          src={menu.imageUrl} 
          alt={menu.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1" 
        />
        
        {/* Scarcity Badge Top Left */}
        <div className="absolute top-0 left-0 bg-primary-dark text-canvas font-badge tracking-widest2 text-[9px] uppercase font-bold px-4 py-2 border-b border-r border-emas/30 z-10">
          {isSoldOut ? 'TERJUAL HABIS' : `SISA ${menu.stockLeft} PORSI`}
        </div>

        {/* Gradient Overlay for Text */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      {/* Content Block */}
      <div className="p-6 flex flex-col flex-grow bg-canvas relative z-10">
        <h3 className="font-serif text-3xl font-bold text-primary-dark leading-[1.1] mb-3 tracking-tight">{menu.name}</h3>
        <p className="text-text-main/70 text-sm leading-relaxed flex-grow font-light">{menu.description}</p>
        
        <div className="mt-8 border-t border-primary/10 pt-6">
          <PortionSelector variants={menu.variants} selectedIdx={selectedIdx} onChange={setSelectedIdx} />
        </div>
        
        <div className="mt-4 flex items-end justify-between mb-6">
          <span className="font-sans font-bold text-2xl tracking-tighter text-text-main">{formatPrice(selectedVariant.price)}</span>
        </div>

        <a 
          href={isSoldOut ? '#' : waUrl}
          target={isSoldOut ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-between px-6 py-4 font-badge font-bold text-[10px] uppercase tracking-widest2 transition-all ${
            isSoldOut 
              ? 'bg-canvas text-text-muted cursor-not-allowed border-t border-primary/10' 
              : 'bg-primary-dark text-emas hover:bg-emas hover:text-primary-dark'
          }`}
          onClick={(e) => {
            if (isSoldOut) e.preventDefault();
          }}
        >
          <span>{isSoldOut ? 'Stok Kosong' : 'Pesan Sekarang'}</span>
          <MessageCircle size={14} className={isSoldOut ? 'opacity-50' : 'opacity-100'} />
        </a>
      </div>
    </motion.div>
  );
};
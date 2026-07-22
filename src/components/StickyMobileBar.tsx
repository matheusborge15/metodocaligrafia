import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface StickyMobileBarProps {
  onGoToOffer: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onGoToOffer }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-sky-100 p-3 shadow-2xl flex items-center justify-between gap-3 animate-fade-in">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
          70% OFF Hoje
        </span>
        <div className="text-sm font-black text-slate-900 mt-0.5">
          Por R$ 29,90 <span className="text-[10px] font-normal text-slate-500">à vista</span>
        </div>
      </div>

      <button
        onClick={onGoToOffer}
        className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer shrink-0"
      >
        <span>GARANTIR VAGA</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

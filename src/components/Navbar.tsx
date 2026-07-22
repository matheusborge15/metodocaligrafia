import React from 'react';
import { PenTool, ShieldCheck, Sparkles, Zap } from 'lucide-react';

interface NavbarProps {
  onStartQuiz: () => void;
  onGoToOffer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onStartQuiz, onGoToOffer }) => {
  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-sky-600 text-white text-xs sm:text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
        <span>
          <strong>OFERTA ESPECIAL:</strong> Método de Aprimoramento de Escrita com <strong>70% OFF</strong> apenas hoje!
        </span>
        <button
          onClick={onGoToOffer}
          className="hidden md:inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white text-xs px-2.5 py-0.5 rounded-full transition-all cursor-pointer"
        >
          <span>Aproveitar</span>
          <Zap className="w-3 h-3 text-amber-300" />
        </button>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <PenTool className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-800">
                  Caligrafia<span className="text-sky-600">Perfeita</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded-md hidden sm:inline-block">
                  Oficial
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                O Método Definitivo para Escrita Bonita e Legível
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-slate-600 bg-sky-50/80 border border-sky-100 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Satisfação Garantida</span>
            </div>

            <button
              onClick={onStartQuiz}
              className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>INICIAR QUIZ</span>
              <Sparkles className="w-4 h-4 text-emerald-100" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

import React from 'react';
import { Sparkles, CheckCircle2, Star, ArrowRight, ShieldCheck, Download, Award } from 'lucide-react';
import calligraphyMockup from '../assets/images/calligraphy_mockup_1784688905296.jpg';

interface HeroSectionProps {
  onDiscoverClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDiscoverClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-sky-50/30 pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Subtle Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-sky-200/30 to-blue-100/20 rounded-full blur-3xl -z-10 opacity-70 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-sky-100/80 border border-sky-200 text-sky-800 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6 shadow-xs animate-fade-in">
          <Sparkles className="w-4 h-4 text-sky-600" />
          <span>Método Prático de Reeducação Motora & Caligrafia</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto mb-6">
          Você não nasceu com letra feia. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-blue-600 to-sky-500">
            Você só nunca aprendeu o método certo.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-slate-600 text-base sm:text-xl leading-relaxed max-w-3xl mx-auto mb-8 font-normal">
          Descubra como milhares de adultos e pais estão desenvolvendo uma escrita bonita, organizada e legível utilizando apenas alguns minutos de prática guiada por dia.
        </p>

        {/* Primary CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={onDiscoverClick}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/35 transition-all flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>QUERO DESCOBRIR COMO</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick Social Proof Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-y-3 gap-x-6 text-slate-600 text-xs sm:text-sm font-medium mb-12">
          <div className="flex items-center gap-1.5 bg-white/80 border border-sky-100 px-3 py-1.5 rounded-full shadow-2xs">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-800">4.9/5.0</span>
            <span className="text-slate-500">(+14.800 alunos)</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/80 border border-sky-100 px-3 py-1.5 rounded-full shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Resultado em Poucos Dias</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/80 border border-sky-100 px-3 py-1.5 rounded-full shadow-2xs">
            <Download className="w-4 h-4 text-sky-600" />
            <span>Download Imediato em PDF</span>
          </div>
        </div>

        {/* Hero Visual Media Card */}
        <div className="relative max-w-3xl mx-auto rounded-3xl bg-white p-3 sm:p-4 border border-sky-100 shadow-2xl shadow-sky-900/5">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100">
            <img
              src={calligraphyMockup}
              alt="Amostra do Material de Caligrafia Perfeita"
              className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Visual Badge overlay */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto bg-white/95 backdrop-blur-md border border-sky-100 p-3 sm:p-4 rounded-xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900">Método 100% Prático e Testado</p>
                <p className="text-[11px] text-slate-500">Desenvolvido por Especialistas em Grafomotricidade</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

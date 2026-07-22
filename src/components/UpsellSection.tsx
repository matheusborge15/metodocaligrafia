import React from 'react';
import { Sparkles, Check, X, ShieldCheck, Crown, Star, ArrowRight, Gift } from 'lucide-react';
import { PLAN_FEATURES } from '../data/funnelData';

interface UpsellSectionProps {
  onSelectPremium: () => void;
  onSelectBasic: () => void;
}

export const UpsellSection: React.FC<UpsellSectionProps> = ({ onSelectPremium, onSelectBasic }) => {
  return (
    <section id="upsell-planos" className="py-14 lg:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Banner Announcement */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase px-4 py-1.5 rounded-full mb-3 shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>CONDIÇÃO EXCLUSIVA DESTA PÁGINA</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Parabéns! Você desbloqueou uma oferta exclusiva.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Compare os planos abaixo e escolha a experiência completa de caligrafia com todos os bônus e atualizações vitalícias inclusos.
          </p>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10 items-stretch">
          {/* Plan Básico */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-slate-600 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white">Plano Básico</h3>
                  <p className="text-xs text-slate-400">Essencial para iniciar</p>
                </div>
                <span className="text-xs font-bold text-slate-300 bg-slate-700 px-3 py-1 rounded-full">
                  Individual
                </span>
              </div>

              <div className="mb-6 pb-6 border-b border-slate-700">
                <span className="text-xs text-slate-400">Por apenas</span>
                <div className="text-3xl font-black text-white">R$ 29,90</div>
                <span className="text-[11px] text-slate-400">Acesso às apostilas principais</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-3 mb-8 text-xs sm:text-sm text-slate-300">
                {PLAN_FEATURES.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    {feat.includedInBasic ? (
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                    )}
                    <span className={feat.includedInBasic ? 'text-slate-200' : 'text-slate-500 line-through'}>
                      {feat.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Basic Button */}
            <button
              onClick={onSelectBasic}
              className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-sm py-3.5 px-4 rounded-2xl transition-all cursor-pointer"
            >
              Prefiro ficar com o Básico
            </button>
          </div>

          {/* Plan Premium VIP (Highlighted Golden Border) */}
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-amber-400/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl shadow-amber-400/10 relative overflow-hidden">
            {/* Ribbon Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[11px] uppercase tracking-wider px-4 py-1 rounded-bl-2xl shadow-md flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 fill-slate-950" />
              <span>OPÇÃO MAIS RECOMENDADA</span>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-6 h-6 text-amber-400" />
                <h3 className="text-2xl font-black text-amber-300">Plano Premium VIP</h3>
              </div>
              <p className="text-xs text-slate-300 mb-4">
                Experiência completa com apostilas extras, área infantil e suporte.
              </p>

              <div className="mb-6 pb-6 border-b border-amber-400/20 bg-amber-400/5 p-4 rounded-2xl border">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-slate-400 line-through">De R$ 197,00</span>
                  <span className="text-[10px] font-bold text-slate-950 bg-amber-400 px-2 py-0.5 rounded-md uppercase">
                    ECONOMIZE 80%
                  </span>
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-4xl font-black text-amber-300">R$ 39,90</span>
                  <span className="text-xs text-slate-300">à vista (ou 4x R$ 10,80)</span>
                </div>
                <p className="text-[11px] text-amber-200 mt-1 font-medium flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" />
                  Inclui 5 Apostilas Bônus + Módulo Infantil + Grupo VIP
                </p>
              </div>

              {/* Premium Checklist */}
              <ul className="space-y-3 mb-8 text-xs sm:text-sm">
                {PLAN_FEATURES.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className={feat.highlight ? 'text-amber-200 font-bold' : 'text-slate-100'}>
                      {feat.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Green CTA Button */}
            <div>
              <button
                onClick={onSelectPremium}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer mb-3"
              >
                <span>QUERO O PLANO PREMIUM COMPLETO</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onSelectBasic}
                className="w-full text-center text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer py-1"
              >
                Prefiro ficar apenas com o Básico (R$ 29,90)
              </button>
            </div>
          </div>
        </div>

        {/* Security badge */}
        <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Sua escolha é protegida pela garantia incondicional de 7 dias.</span>
        </div>
      </div>
    </section>
  );
};

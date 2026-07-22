import React from 'react';
import { Crown, Check, X, ShieldCheck, Sparkles, ArrowRight, Zap, Star } from 'lucide-react';

interface Step6Props {
  onSelectPlan: (plan: 'basic' | 'premium') => void;
}

export const Step6Upsell: React.FC<Step6Props> = ({ onSelectPlan }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Top Exclusive Offer Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 p-4 rounded-3xl text-center space-y-1 shadow-lg shadow-amber-500/20">
        <span className="inline-flex items-center gap-1 bg-slate-950 text-amber-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
          <Sparkles className="w-3 h-3 text-amber-300" />
          Oportunidade Única
        </span>
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
          Espere! Desbloqueie a Versão Premium VIP por apenas + R$ 10
        </h2>
        <p className="text-xs font-semibold text-slate-900 max-w-md mx-auto">
          Adicione 5 apostilas extras + módulo infantil + suporte prioritário por um valor simbólico único.
        </p>
      </div>

      {/* Comparison Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Basic Plan Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex flex-col justify-between space-y-4 relative">
          <div className="space-y-3">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Plano Escolhido
              </span>
              <h3 className="text-lg font-black text-slate-900">Básico</h3>
              <p className="text-2xl font-black text-slate-800 mt-1">R$ 29,90</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Apostila Caligrafia Perfeita (PDF)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Exercícios com Linhas Guia</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <X className="w-4 h-4 text-red-400 shrink-0" />
                <span>Módulo Especial Infantil / Escolar</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <X className="w-4 h-4 text-red-400 shrink-0" />
                <span>Apostila de Letra de Fôrma Técnica</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <X className="w-4 h-4 text-red-400 shrink-0" />
                <span>Caderno de Números & Símbolos</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <X className="w-4 h-4 text-red-400 shrink-0" />
                <span>Suporte VIP e Atualizações</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onSelectPlan('basic')}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 rounded-xl transition-all cursor-pointer"
          >
            Prefiro ficar com o Básico (R$ 29,90)
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div className="bg-gradient-to-b from-amber-500/10 via-white to-amber-500/5 border-2 border-amber-400 rounded-3xl p-5 shadow-xl shadow-amber-500/10 flex flex-col justify-between space-y-4 relative overflow-hidden">
          {/* Badge */}
          <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 font-black text-[9px] uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-slate-950" />
            Mais Escolhido (89%)
          </div>

          <div className="space-y-3">
            <div className="border-b border-amber-200/60 pb-3">
              <span className="text-[10px] font-extrabold uppercase text-amber-700 tracking-wider flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 text-amber-600" />
                Recomendado VIP
              </span>
              <h3 className="text-xl font-black text-slate-900">Combo Premium VIP</h3>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-amber-600">R$ 39,90</span>
                <span className="text-[11px] text-slate-500 font-medium">pagamento único</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs font-semibold text-slate-800">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600 shrink-0" />
                <span><strong>TUDO</strong> do Plano Básico</span>
              </li>
              <li className="flex items-center gap-2 text-emerald-800 bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>+5 Apostilas Bônus Exclusivas</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Módulo Escolar & Infantil Completo</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Treino de Assinaturas e Caligrafia Artística</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Grupo VIP + Atualizações Futuras Grátis</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onSelectPlan('premium')}
            className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <Crown className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>QUERO O PREMIUM (R$ 39,90)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Guarantee Badge */}
      <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Incluso Garantia Incondicional de 7 Dias para ambos os planos</span>
      </div>
    </div>
  );
};

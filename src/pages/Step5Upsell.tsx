import React from 'react';
import { Check, Crown, Gift, Sparkles, ShieldCheck } from 'lucide-react';

interface Step5UpsellProps {
  onAcceptPremium: () => void;
  onDeclineToBasic: () => void;
}

export const Step5Upsell: React.FC<Step5UpsellProps> = ({
  onAcceptPremium,
  onDeclineToBasic,
}) => {
  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl p-3 text-center space-y-1 shadow-md">
        <div className="flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-wider">
          <Gift className="w-4 h-4 animate-bounce" />
          <span>PARABÉNS, VOCÊ GANHOU UMA NOVA OFERTA!</span>
        </div>
        <p className="text-[11px] text-amber-100 font-medium">
          Sua compra está quase concluída. Veja esta oportunidade exclusiva:
        </p>
      </div>

      {/* Offer Subheadline */}
      <div className="text-center px-1">
        <h2 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-tight">
          POR APENAS <span className="text-emerald-600 underline font-extrabold">+ R$ 10,00</span> VOCÊ LEVA NOSSO
          <br />
          <span className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded font-black mt-1 inline-block">
            PACOTE MAIS COMPLETO:
          </span>
        </h2>
      </div>

      {/* Comparison Cards Stack */}
      <div className="space-y-3">
        {/* Basic Card (Disabled / Grey) */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2 opacity-80">
          <div className="flex justify-between items-center border-b border-slate-200 pb-1.5">
            <span className="text-xs font-bold text-slate-700">PACOTE BÁSICO</span>
            <span className="text-xs font-black text-slate-600">R$ 27,90</span>
          </div>
          <div className="space-y-1 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>+300 atividades de caligrafia</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Módulo coordenação motora</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Letra cursiva + Lettering</span>
            </div>
          </div>
        </div>

        {/* Premium Upgrade Card (Golden Highlighted) */}
        <div className="bg-amber-50/90 border-2 border-amber-400 rounded-2xl p-4 space-y-3 shadow-lg relative overflow-hidden">
          {/* Badge Tag */}
          <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-black text-[9px] uppercase px-3 py-1 rounded-bl-xl tracking-wider flex items-center gap-1">
            <Crown className="w-3 h-3 fill-slate-950" />
            <span>MAIS COMPLETO</span>
          </div>

          <div className="border-b border-amber-200 pb-2">
            <span className="text-sm font-black text-amber-900 block flex items-center gap-1">
              👑 PACOTE PREMIUM COMPLETE
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-slate-900">R$ 37,00</span>
              <span className="text-[10px] text-amber-800 font-bold bg-amber-200/80 px-2 py-0.5 rounded-full">
                Leve tudo + R$ 10
              </span>
            </div>
          </div>

          {/* Premium Included Items */}
          <div className="space-y-1.5 text-xs text-slate-800 font-medium">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Tudo do pacote Básico</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Alfabeto letra de forma completo</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Alfabeto letra itálico & caligrafia técnica</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Alfabeto letra medieval & caligrafia artística</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>+250 exercícios extras de agilidade</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Caderno completo de Atividades de Reforço (+400 páginas)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-amber-600 shrink-0" />
              <span>+2 Bônus grátis + Atualizações mensais 🔥</span>
            </div>
            <div className="pt-1.5 border-t border-amber-200/80 flex items-center justify-between text-[11px] font-bold text-amber-900">
              <span>∞ ACESSO VITALÍCIO</span>
              <span>💬 GRUPO VIP DE ALUNOS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <a
          href="https://pay.cakto.com.br/hitvdz5"
          onClick={(e) => {
            if (onAcceptPremium) onAcceptPremium();
          }}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-xs sm:text-sm py-4 px-5 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-center"
        >
          <span>QUERO A OFERTA PREMIUM R$37</span>
        </a>

        <a
          href="https://pay.cakto.com.br/fuz2235_996070"
          onClick={(e) => {
            if (onDeclineToBasic) onDeclineToBasic();
          }}
          className="w-full bg-slate-100 hover:bg-slate-200 active:scale-98 text-slate-600 font-bold text-xs py-3 px-4 rounded-xl transition-all text-center block cursor-pointer"
        >
          Não obrigado, prefiro o Pacote Básico por R$ 27,90
        </a>
      </div>

      {/* Security Note */}
      <div className="text-center pt-2">
        <p className="text-[10px] text-slate-400 font-semibold uppercase flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>GARANTIA DE 7 DIAS MANTIDA EM AMBOS OS PLANOS</span>
        </p>
      </div>
    </div>
  );
};

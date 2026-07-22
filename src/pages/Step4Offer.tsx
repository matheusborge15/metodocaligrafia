import React, { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, ChevronDown, ChevronUp, Check, Lock } from 'lucide-react';
import { FAQ_ITEMS } from '../data/funnelData';

interface Step4OfferProps {
  onNext: () => void;
}

export const Step4Offer: React.FC<Step4OfferProps> = ({ onNext }) => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 13, seconds: 56 });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDigit = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="space-y-5">
      {/* Timer Header Banner */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-3 text-center space-y-2 shadow-xs">
        <span className="text-[11px] font-black uppercase tracking-wider text-red-600 block">
          ⚡ A OFERTA ACABA EM:
        </span>
        <div className="flex items-center justify-center gap-2 font-mono">
          <div className="bg-red-600 text-white font-black text-lg px-2.5 py-1 rounded-xl shadow-xs">
            {formatDigit(timeLeft.hours)}
          </div>
          <span className="font-bold text-red-600 text-lg">:</span>
          <div className="bg-red-600 text-white font-black text-lg px-2.5 py-1 rounded-xl shadow-xs">
            {formatDigit(timeLeft.minutes)}
          </div>
          <span className="font-bold text-red-600 text-lg">:</span>
          <div className="bg-red-600 text-white font-black text-lg px-2.5 py-1 rounded-xl shadow-xs">
            {formatDigit(timeLeft.seconds)}
          </div>
        </div>
      </div>

      {/* Main Package Offer Card */}
      <div className="bg-white border-2 border-amber-300/80 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4 relative overflow-hidden">
        {/* Card Header Title */}
        <div className="text-center pb-2 border-b border-amber-100">
          <span className="bg-amber-100 text-amber-900 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider">
            PACOTE BÁSICO
          </span>
        </div>

        {/* Product Cover Image */}
        <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-50 shadow-xs">
          <img
            src="https://i.ibb.co/v4G9fypR/Chat-GPT-Image-22-de-jul-de-2026-13-23-43.png"
            alt="Apostilas Pacote Básico - Método Escrita Perfeita"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Features Included List */}
        <div className="space-y-2 text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Combo +300 atividades de caligrafia</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Módulo de coordenação motora</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Módulo de alfabeto cursivo</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Módulo de lettering</span>
          </div>
        </div>

        {/* Price Box */}
        <div className="text-center pt-2 border-t border-slate-100">
          <span className="line-through text-red-500 font-bold text-xs">
            DE R$ 97,00
          </span>
          <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest mt-0.5">
            POR APENAS
          </p>
          <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight my-1">
            <span className="text-base align-top font-bold text-slate-600">R$</span> 27
            <span className="text-sm font-bold text-slate-600">,90</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
            Pagamento Único • Sem Mensalidades
          </span>
        </div>

        {/* Buy CTA Button */}
        <button
          onClick={onNext}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-sm py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span>COMPRAR AGORA</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Payment Methods Badges */}
        <div className="pt-2 text-center border-t border-slate-100 flex justify-center">
          <img
            src="https://i.ibb.co/MyjQG8rD/Chat-GPT-Image-22-de-jul-de-2026-13-33-26.png"
            alt="Pagamento Seguro PIX / Cartão"
            className="max-h-12 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Guarantee Section Box */}
      <div className="bg-emerald-50/70 border-2 border-emerald-300/80 rounded-2xl p-4 text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% SATISFAÇÃO - 7 DIAS DE GARANTIA</span>
        </div>

        <h3 className="text-xs sm:text-sm font-black text-slate-900">
          O Método Escrita Perfeita é um investimento com <span className="text-emerald-700 underline">RISCO ZERO.</span>
        </h3>

        <p className="text-[11px] text-slate-600 leading-relaxed text-justify px-1">
          Nossos materiais tem uma <strong className="text-slate-800">garantia incondicional de 7 dias</strong>. Você pode ter acesso a todo o conteúdo e também os bônus. Se por qualquer motivo você não ficar satisfeito com o material, basta nos enviar um e-mail e solicitar o <strong className="text-slate-800">reembolso do valor investido</strong>. Você receberá cada centavo de volta.
        </p>
      </div>

      {/* FAQ Accordion Section */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs sm:text-sm font-black text-slate-900 text-center">
          Saiba mais sobre nossas atividades
        </h3>

        <div className="space-y-2">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left p-3 text-xs font-bold text-slate-800 flex items-center justify-between gap-2 hover:bg-slate-50 cursor-pointer"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-3 pt-0 text-[11px] text-slate-600 border-t border-slate-100 bg-slate-50/50 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

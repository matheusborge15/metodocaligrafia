import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, Check, Sparkles, Lock, Gift, Zap, ArrowRight, Award } from 'lucide-react';
import calligraphyMockup from '../assets/images/calligraphy_mockup_1784688905296.jpg';

interface Step5Props {
  onNext: () => void;
}

export const Step5Offer: React.FC<Step5Props> = ({ onNext }) => {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const includes = [
    'Coleção Completa Caligrafia Perfeita (PDF HD)',
    'Módulo Especial de Caligrafia Cursiva Legível',
    'Exercícios com Linhas Guia e Padrão de Inclinação',
    'Apostila Especial de Números e Assinatura',
    'Acesso Vitalício no E-mail + Impressões Ilimitadas',
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Timer Bar */}
      <div className="bg-amber-500 text-slate-950 p-3 rounded-2xl shadow-md flex items-center justify-between border border-amber-400">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 animate-spin" />
          <div className="text-left">
            <span className="text-[10px] uppercase font-black tracking-wider block leading-none">
              Desconto de 70% expira em:
            </span>
            <span className="text-xl font-black font-mono tracking-tight">{formatTimer(secondsLeft)}</span>
          </div>
        </div>
        <span className="bg-slate-950 text-amber-400 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg">
          Últimas Vagas
        </span>
      </div>

      {/* Main Offer Card */}
      <div className="bg-white border-2 border-sky-400 rounded-3xl p-5 sm:p-6 shadow-2xl shadow-sky-900/10 space-y-5 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-32 h-32 bg-sky-100 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 inline-block">
            Oferta Promocional de Lançamento
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Coleção Caligrafia Perfeita
          </h2>
          <p className="text-xs text-slate-500">O método prático para transformar sua escrita em dias</p>
        </div>

        {/* Mockup Preview */}
        <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-sky-100 bg-slate-50 relative">
          <img
            src={calligraphyMockup}
            alt="Coleção Caligrafia Perfeita"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* What's included checklist */}
        <div className="space-y-2.5 pt-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-800 block">
            O que você vai receber hoje:
          </span>
          {includes.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
              <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Price Tag */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-1">
          <span className="text-xs text-slate-400 line-through block font-bold">De R$ 97,00</span>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-xs text-slate-600 font-bold">Por apenas</span>
            <span className="text-3xl sm:text-4xl font-black text-emerald-600">R$ 29,90</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">
            Pagamento único • Sem mensalidades • Acesso vitalício
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={onNext}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>GARANTIR MINHA VAGA AGORA</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Guarantee Box */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="text-xs">
          <strong className="text-emerald-900 block text-sm">Garantia Incondicional de 7 Dias</strong>
          <span className="text-emerald-800 leading-relaxed">
            Experimente o material. Se não ficar satisfeito com a melhoria do seu traço, devolvemos 100% do seu dinheiro sem perguntas.
          </span>
        </div>
      </div>
    </div>
  );
};

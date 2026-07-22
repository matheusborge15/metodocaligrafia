import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  Lock,
  Zap,
  ShieldCheck,
  CreditCard,
  QrCode,
  Sparkles,
  Award,
  ArrowRight
} from 'lucide-react';
import calligraphyMockup from '../assets/images/calligraphy_mockup_1784688905296.jpg';

interface OfferSectionProps {
  onSelectBasicOffer: () => void;
  onGoToUpsell: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onSelectBasicOffer, onGoToUpsell }) => {
  // 15 Minute Live Timer
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section id="oferta" className="py-14 lg:py-20 bg-gradient-to-b from-sky-50 via-white to-sky-50 border-t border-sky-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Countdown Timer Header */}
        <div className="bg-sky-600 text-white rounded-3xl p-4 sm:p-6 mb-8 text-center shadow-lg shadow-sky-600/20 relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Oferta por tempo limitado</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-sky-100">
              Desconto de 70% expira em:
            </p>
            <div className="bg-slate-900 text-amber-400 font-mono text-xl sm:text-2xl font-black px-4 py-1.5 rounded-xl shadow-inner border border-amber-400/30">
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Premium Offer Card */}
        <div className="bg-white border-2 border-sky-200 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-sky-900/10 relative">
          <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-sky-600 to-blue-600 text-white text-xs font-extrabold uppercase px-6 py-1.5 rounded-full shadow-md">
            MÉTODO OFICIAL COMPLETO
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-2">
            {/* Left: Mockup Image */}
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-sky-100 shadow-md aspect-[4/3] bg-slate-100 relative">
                <img
                  src={calligraphyMockup}
                  alt="Apostila Digital Caligrafia Perfeita"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase">
                  PDF HD Impressão
                </div>
              </div>
              <div className="mt-3 text-center">
                <span className="text-[11px] text-slate-500 font-medium">
                  +14.800 downloads realizados com sucesso
                </span>
              </div>
            </div>

            {/* Right: Offer Specs */}
            <div className="md:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
                Coleção Caligrafia Perfeita
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Tudo o que você precisa para desenvolver uma escrita limpa, alinhada e elegante praticando poucos minutos ao dia.
              </p>

              {/* Included items checklist */}
              <ul className="space-y-2 mb-6 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Apostila Principal de Caligrafia & Alinhamento</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Guia de Exercícios para Cursiva e Forma Bastão</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Treinamento Anatômico de Coordenação Motora</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Download Imediato em PDF com Acesso Vitalício</span>
                </li>
              </ul>

              {/* Price Tag */}
              <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-4 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-slate-400 line-through">De R$ 97,00</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md">
                    70% OFF
                  </span>
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xs font-bold text-slate-600">Por apenas</span>
                  <span className="text-3xl sm:text-4xl font-black text-slate-900">R$ 29,90</span>
                  <span className="text-xs text-slate-500">à vista</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Ou em 3x de R$ 10,50 no cartão de crédito / PIX
                </p>
              </div>

              {/* Green CTA Button */}
              <button
                onClick={onSelectBasicOffer}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/35 transition-all flex items-center justify-center gap-3 cursor-pointer mb-4"
              >
                <span>GARANTIR MINHA VAGA AGORA</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Upsell / Bundle teaser button */}
              <button
                onClick={onGoToUpsell}
                className="w-full text-center text-xs text-sky-700 hover:text-sky-800 font-bold underline cursor-pointer py-1"
              >
                Ver versão VIP com Apostilas Bônus e Grupo de Alunos →
              </button>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 text-[10px] text-slate-500 text-center font-medium">
                <div className="flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-sky-600" />
                  <span>Acesso Imediato</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Pagamento Seguro</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                  <span>Garantia de 7 Dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Printer, Edit3, Gift, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import carrossel1 from '../assets/images/carrossel_1.jpg';
import carrossel2 from '../assets/images/carrossel_2.jpg';
import carrossel3 from '../assets/images/carrossel_3.jpg';
import carrossel4 from '../assets/images/carrossel_4.jpg';

interface Step2HowItWorksProps {
  onNext: () => void;
}

const CAROUSEL_IMAGES = [
  carrossel1,
  carrossel2,
  carrossel3,
  carrossel4,
];

export const Step2HowItWorks: React.FC<Step2HowItWorksProps> = ({ onNext }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-5">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug">
          Como funciona o Método Escrita Perfeita?
        </h2>
      </div>

      {/* 3 Step Cards */}
      <div className="space-y-3">
        {/* Step 1 */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex gap-3 items-start shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <Mail className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-black text-slate-900">
              Chega no seu e-mail em PDF
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              Todos os materiais de caligrafia são <strong className="text-slate-800">digitais</strong>, logo após a compra é enviado para seu <strong className="text-slate-800">e-mail em PDF</strong> e você pode <strong className="text-slate-800">baixar quantas vezes</strong> quiser.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex gap-3 items-start shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <Printer className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-black text-slate-900">
              Você imprime em casa
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              O material contém mais de <strong className="text-slate-800">300 páginas</strong>. Você pode imprimir <strong className="text-slate-800">quando e como desejar!</strong>
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex gap-3 items-start shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <Edit3 className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-black text-slate-900">
              Hora de treinar!
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              Agora sim! Treine <strong className="text-slate-800">15 minutinhos</strong> por dia e veja resultados em até <strong className="text-slate-800">3 dias</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="space-y-2 pt-1">
        <h3 className="text-xs sm:text-sm font-black text-slate-900 text-center">
          Veja algumas das atividades que você vai receber no seu e-mail:
        </h3>
        <p className="text-[11px] text-slate-600 text-center">
          Ao adquirir você vai receber mais de <strong className="text-slate-800">300 atividades exclusivas</strong> para transformar sua escrita:
        </p>

        {/* Auto Carousel Box */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100 aspect-[16/10] group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={CAROUSEL_IMAGES[currentImageIndex]}
              alt={`Atividade ${currentImageIndex + 1}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          {/* Navigation Controls */}
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? CAROUSEL_IMAGES.length - 1 : prev - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-xs opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-xs opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            aria-label="Próxima"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Carousel Indicators */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-full backdrop-blur-xs">
            {CAROUSEL_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentImageIndex ? 'w-4 bg-emerald-400' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bonus Box */}
      <div className="bg-amber-50/80 border-2 border-amber-300 rounded-2xl p-4 space-y-3">
        <div className="text-center flex items-center justify-center gap-1.5 text-amber-900 font-black text-xs sm:text-sm uppercase tracking-tight">
          <Gift className="w-4 h-4 text-amber-600" />
          <span>E você ainda ganha +2 Bônus Exclusivos!</span>
        </div>

        <div className="space-y-2.5 text-xs text-slate-700">
          <div className="bg-white p-2.5 rounded-xl border border-amber-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">BÔNUS 1: Dicas e Técnicas</span>
              <p className="text-[11px] text-slate-600">
                Ebook completo com segredos anatômicos para soltar a mão.{' '}
                <span className="line-through text-slate-400">De R$ 24,90</span> por{' '}
                <strong className="text-emerald-600 font-black">GRÁTIS</strong>
              </p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-amber-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">BÔNUS 2: Teste e diagnóstico de Disgrafia</span>
              <p className="text-[11px] text-slate-600">
                Autoavaliação e guia postural de alinhamento motora.{' '}
                <span className="line-through text-slate-400">De R$ 19,90</span> por{' '}
                <strong className="text-emerald-600 font-black">GRÁTIS</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Prompt */}
      <div className="pt-1 text-center space-y-2">
        <p className="text-[11px] text-slate-500 font-medium">
          Clique no botão abaixo e veja o porquê somos o Nº1 em transformar a letra de milhares de pessoas
        </p>

        <button
          onClick={onNext}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-xs sm:text-sm py-4 px-5 rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span>QUERO TRANSFORMAR MINHA LETRA AGORA</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};

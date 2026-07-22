import React from 'react';
import { Mail, Printer, Edit3, ArrowRight, FileCheck, Layers, Sparkles } from 'lucide-react';
import calligraphyMockup from '../assets/images/calligraphy_mockup_1784688905296.jpg';

interface HowItWorksProps {
  onContinue: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = ({ onContinue }) => {
  return (
    <section id="como-funciona" className="py-14 lg:py-20 bg-white border-t border-sky-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Passo a Passo Descomplicado
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Como o método funciona?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Três etapas simples para transformar sua escrita em poucos dias sem sair de casa.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1 */}
          <div className="bg-gradient-to-b from-sky-50/70 to-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg mb-4 shadow-md shadow-sky-500/20">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-xs font-extrabold text-sky-600 uppercase tracking-wider mb-1">Passo 1</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              📩 Receba o material imediatamente
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Após a confirmação, você recebe o acesso digital instantâneo em seu e-mail e WhatsApp para baixar a coleção completa em PDF HD.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-b from-sky-50/70 to-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg mb-4 shadow-md shadow-sky-500/20">
              <Printer className="w-6 h-6" />
            </div>
            <div className="text-xs font-extrabold text-sky-600 uppercase tracking-wider mb-1">Passo 2</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              🖨️ Imprima quantas vezes quiser
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              As apostilas são em formato digital reutilizável. Imprima em qualquer impressora e refaça os exercícios quantas vezes precisar.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-b from-sky-50/70 to-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg mb-4 shadow-md shadow-sky-500/20">
              <Edit3 className="w-6 h-6" />
            </div>
            <div className="text-xs font-extrabold text-sky-600 uppercase tracking-wider mb-1">Passo 3</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              ✍️ Pratique apenas alguns minutos por dia
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Siga os guias de repetição rápida por 10 a 15 minutos diários. Em poucos dias você notará um avanço drástico na firmeza do traço.
            </p>
          </div>
        </div>

        {/* Material Preview Image Container */}
        <div className="bg-slate-50 border border-sky-100 rounded-3xl p-4 sm:p-6 mb-10 max-w-3xl mx-auto shadow-inner">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-sky-600" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                Visualização do Material de Exercícios Guiados (PDF HD)
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
              Pronto para Impressão
            </span>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/9] relative group">
            <img
              src={calligraphyMockup}
              alt="Exemplo das folhas de exercícios de caligrafia"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-4">
              <p className="text-white text-xs sm:text-sm font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Linhas guias com marcação de inclinação, altura e espaçamento perfeito.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>VEJA O QUE ESTÁ INCLUSO NO MATERIAL</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { XCircle, CheckCircle2, ArrowRight, Brain, Activity, Target } from 'lucide-react';

interface BeliefBusterProps {
  onContinue: () => void;
}

export const BeliefBusterSection: React.FC<BeliefBusterProps> = ({ onContinue }) => {
  return (
    <section id="quebra-de-crenca" className="py-14 lg:py-20 bg-gradient-to-b from-sky-50/50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/80 px-3.5 py-1 rounded-full">
            Mito vs Realidade
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            A maioria das pessoas acredita nisso...
          </h2>
        </div>

        {/* Belief Cards Container */}
        <div className="space-y-6 max-w-2xl mx-auto mb-10">
          {/* Common Myth Card */}
          <div className="bg-red-50/70 border border-red-200/80 rounded-3xl p-6 sm:p-8 flex items-start gap-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <XCircle className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                Crença Equivocada
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 italic">
                "Eu nasci com letra feia e não dá para mudar."
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2">
                Muitas pessoas passam a vida acreditando que ter letra bonita é um dom genético ou uma "arte de nascença".
              </p>
            </div>
          </div>

          {/* Truth / Refutation Card */}
          <div className="bg-white border-2 border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-900/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[11px] font-extrabold uppercase px-4 py-1 rounded-bl-2xl">
              FATO COMPROVADO
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
                  ❌ Isso não é verdade!
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Escrever é uma Habilidade Motora Fina.
                </h3>
              </div>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              Assim como andar de bicicleta, tocar um instrumento ou digitar no teclado, a escrita depende unicamente do <strong>controle muscular dos dedos e do pulso</strong>. Ninguém nasce sabendo. Toda habilidade mecânica pode ser treinada e aperfeiçoada com os estímulos corretos.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2 bg-sky-50/60 p-3 rounded-xl border border-sky-100">
                <Brain className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-xs font-bold text-slate-800">Memória Muscular</span>
              </div>
              <div className="flex items-center gap-2 bg-sky-50/60 p-3 rounded-xl border border-sky-100">
                <Activity className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-xs font-bold text-slate-800">Pressão da Caneta</span>
              </div>
              <div className="flex items-center gap-2 bg-sky-50/60 p-3 rounded-xl border border-sky-100">
                <Target className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-xs font-bold text-slate-800">Ângulo do Traço</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>CONTINUAR</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

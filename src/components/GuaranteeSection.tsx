import React from 'react';
import { ShieldCheck, Award, Lock, CheckCircle2, ArrowRight } from 'lucide-react';

interface GuaranteeProps {
  onContinue: () => void;
}

export const GuaranteeSection: React.FC<GuaranteeProps> = ({ onContinue }) => {
  return (
    <section id="garantia" className="py-14 lg:py-20 bg-white border-t border-sky-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-sky-50 via-white to-sky-50 border-2 border-sky-200 rounded-3xl p-6 sm:p-10 shadow-xl shadow-sky-900/5 relative overflow-hidden text-center">
          {/* Big Guarantee Seal Badge */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-sky-600 to-sky-400 text-white mx-auto flex flex-col items-center justify-center p-2 shadow-lg shadow-sky-500/30 mb-6 border-4 border-white">
            <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            <span className="text-[10px] font-black tracking-widest uppercase">7 DIAS</span>
          </div>

          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/80 px-3.5 py-1 rounded-full border border-sky-200">
            Risco Zero Absoluto
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 mb-4">
            Sua compra é protegida.
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">
            Oferecemos uma <strong>garantia incondicional de 7 dias</strong>. Baixe o material, imprima os primeiros exercícios e teste na prática. Se dentro de 7 dias você entender que o método não atendeu às suas expectativas por qualquer motivo, basta solicitar o reembolso. Devolveremos 100% do seu dinheiro investido, sem perguntas e sem complicação.
          </p>

          {/* Key Security Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto text-left mb-8">
            <div className="bg-white p-3.5 rounded-2xl border border-sky-100 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="text-xs font-bold text-slate-800">100% do Dinheiro de Volta</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-sky-100 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-sky-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">Processamento Criptografado</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-sky-100 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-sky-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">Satisfação Comprovada</span>
            </div>
          </div>

          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>TESTAR O MÉTODO SEM RISCO</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

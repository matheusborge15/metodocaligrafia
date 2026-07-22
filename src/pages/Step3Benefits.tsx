import React from 'react';
import { Eye, LayoutGrid, Shield, Activity, Smile, Zap, Sliders, Sparkles, Info, ArrowRight } from 'lucide-react';

interface Step3Props {
  onNext: () => void;
}

export const Step3Benefits: React.FC<Step3Props> = ({ onNext }) => {
  const benefits = [
    { title: 'Mais Legibilidade', desc: 'Sua escrita fácil de entender por qualquer pessoa à primeira vista.', icon: <Eye className="w-4 h-4 text-sky-600" /> },
    { title: 'Mais Organização', desc: 'Alinhamento simétrico nas linhas e proporção entre maiúsculas e minúsculas.', icon: <LayoutGrid className="w-4 h-4 text-sky-600" /> },
    { title: 'Mais Firmeza no Traço', desc: 'Elimina tremores da mão e oscilações ao segurar a caneta.', icon: <Shield className="w-4 h-4 text-sky-600" /> },
    { title: 'Mais Agilidade', desc: 'Velocidade constante sem perder o capricho ou deformar a letra.', icon: <Zap className="w-4 h-4 text-sky-600" /> },
    { title: 'Confiança ao Escrever', desc: 'Orgulho de assinar documentos, cartões e cadernos em público.', icon: <Smile className="w-4 h-4 text-sky-600" /> },
    { title: 'Pressão Equilibrada', desc: 'Escreva sem cansar a mão nem furar ou marcar o papel.', icon: <Sliders className="w-4 h-4 text-sky-600" /> },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Badge */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 text-xs font-bold px-3.5 py-1.5 rounded-full border border-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>Transformação Pessoal e Profissional</span>
        </span>
      </div>

      {/* Headline */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          O que você desenvolve com o treino
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
          Resultados reais na sua caligrafia com a rotina diária de exercícios.
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {benefits.map((b, i) => (
          <div
            key={i}
            className="bg-white border border-sky-100 rounded-2xl p-4 shadow-2xs hover:border-sky-300 transition-all flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
              {b.icon}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{b.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Legal Note Box */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 flex items-start gap-2.5 text-[11px] text-slate-500">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          <strong>Observação sobre os resultados:</strong> Os benefícios listados são potenciais e variam conforme a frequência de treino diário e a adaptação motora individual de cada praticante.
        </p>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <button
          onClick={onNext}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>VER EXEMPLOS DE EVOLUÇÃO</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

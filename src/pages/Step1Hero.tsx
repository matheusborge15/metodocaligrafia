import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface Step1HeroProps {
  onNext: () => void;
}

export const Step1Hero: React.FC<Step1HeroProps> = ({ onNext }) => {
  return (
    <div className="space-y-5">
      {/* Headline */}
      <div className="text-center space-y-2">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-snug uppercase tracking-tight">
          VOCÊ NÃO NASCEU COM LETRA FEIA. <br />
          <span className="bg-amber-300 text-slate-950 px-2 py-0.5 rounded font-black inline-block mt-1">
            VOCÊ SÓ NUNCA APRENDEU O MÉTODO CERTO.
          </span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal px-1">
          Se você quer ter uma letra <strong className="text-slate-900">bonita e redondinha</strong>, escrever com <strong className="text-slate-900">mais agilidade</strong> e traços firmes, o <strong className="text-slate-900">Método Escrita Perfeita</strong> é pra você! Serve para adultos e crianças.
        </p>
      </div>

      {/* Result Badge */}
      <div className="text-center">
        <p className="text-xs font-bold text-slate-700">
          Esse é o resultado que você terá em menos de{' '}
          <span className="text-emerald-600 font-extrabold underline decoration-emerald-400">
            14 DIAS:
          </span>
        </p>
      </div>

      {/* Before / After Comparison Box */}
      <div className="space-y-3">
        {/* Antes Card */}
        <div className="border-2 border-red-500 rounded-2xl p-2.5 bg-red-50/50 space-y-1.5 text-center shadow-xs">
          <span className="text-xs font-black uppercase text-red-600 inline-flex items-center justify-center gap-1">
            🔴 ANTES 😡
          </span>
          <div className="rounded-xl overflow-hidden border border-red-200 aspect-[16/9] bg-white">
            <img
              src="https://i.ibb.co/WWHC8T91/r-p-14-anos-original.webp"
              alt="r p 14 anos original"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Depois Card */}
        <div className="border-2 border-emerald-500 rounded-2xl p-2.5 bg-emerald-50/50 space-y-1.5 text-center shadow-xs">
          <span className="text-xs font-black uppercase text-emerald-600 inline-flex items-center justify-center gap-1">
            🟢 DEPOIS 🤩
          </span>
          <div className="rounded-xl overflow-hidden border border-emerald-200 aspect-[16/9] bg-white">
            <img
              src="https://i.ibb.co/HkhrhZN/maxresdefault.jpg"
              alt="maxresdefault"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Green Checklist */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2 text-xs font-semibold text-slate-700">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>+300 exercícios para melhorar sua escrita</span>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>Acesso Imediato: Baixe, imprima e comece a praticar agora!</span>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>Método testado e aprovado</span>
        </div>
      </div>

      {/* Belief Buster Section */}
      <div className="space-y-2.5 pt-1 text-center">
        <h3 className="text-sm font-black text-slate-900">
          Você ainda acredita que nasceu com letra feia?
        </h3>

        <p className="text-xs font-black text-red-600 uppercase tracking-wide bg-red-50 border border-red-200 py-1 px-3 rounded-lg inline-block">
          Isso não é verdade.
        </p>

        <p className="text-xs text-slate-600 leading-relaxed text-justify px-1">
          O problema nunca foi falta de talento. A maioria das pessoas simplesmente aprendeu a escrever sem desenvolver coordenação, controle do traço e os movimentos corretos.
        </p>

        <p className="text-xs text-slate-600 leading-relaxed text-justify px-1">
          Nosso método foi criado para ensinar sua mão a escrever com mais firmeza, precisão e organização, através de exercícios simples e progressivos.
        </p>

        {/* Adult/Child Highlight Pill */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-emerald-800 text-[11px] font-bold flex items-center gap-2 text-left mt-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>O método é eficiente tanto para adultos quanto para crianças em fase de alfabetização.</span>
        </div>
      </div>

      {/* Image below adult/child pill */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100 shadow-sm">
        <img
          src="https://i.ibb.co/C5JvhHd9/Chat-GPT-Image-22-de-jul-de-2026-00-36-11.png"
          alt="Método Escrita Perfeita Atividades"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Bottom Action Prompt & Button */}
      <div className="pt-2 text-center space-y-2">
        <p className="text-[11px] text-slate-500 font-medium">
          Clique no botão abaixo para saber como funciona nosso método
        </p>

        <button
          onClick={onNext}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-sm sm:text-base py-4 px-6 rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span>QUERO SABER MAIS</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

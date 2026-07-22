import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, User, Baby, Info } from 'lucide-react';
import handwritingSample from '../assets/images/handwriting_sample_1784688916997.jpg';

interface BeforeAfterProps {
  onContinue: () => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterProps> = ({ onContinue }) => {
  const [activeTab, setActiveTab] = useState<'adult' | 'child'>('adult');

  const examples = {
    adult: [
      {
        name: 'Marcelo S.',
        age: '34 anos - Engenheiro',
        days: '14 dias de treino (10 min/dia)',
        beforeText: 'Traço trêmulo, ilegível e com tamanho desproporcional.',
        afterText: 'Escrita alinhada, legível, firme e uniforme.',
      },
      {
        name: 'Fernanda G.',
        age: '28 anos - Concurseira',
        days: '21 dias de treino',
        beforeText: 'Enganchada e desorganizada no espaço da linha.',
        afterText: 'Cursiva elegante, perfeita para redações técnicas.',
      },
    ],
    child: [
      {
        name: 'Lucas (Filho da Juliana)',
        age: '8 anos - 3º Ano Fundamental',
        days: '10 dias de treino leve',
        beforeText: 'Pressão forte no papel, letras trocadas e rasuras.',
        afterText: 'Leveza na mão, cadernos elogios da professora.',
      },
      {
        name: 'Beatriz (Filha do Gustavo)',
        age: '10 anos - 5º Ano',
        days: '18 dias de treino em casa',
        beforeText: 'Letras soltas de tamanhos aleatórios sem alinhamento.',
        afterText: 'Cadernos limpos e organizados com alto alinhamento.',
      },
    ],
  };

  return (
    <section id="antes-depois" className="py-14 lg:py-20 bg-sky-50/50 border-t border-sky-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
            Evolução Prática
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Veja alguns exemplos de evolução
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Comparativo de alunos que aplicaram a sequência de exercícios diários.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-2xl border border-sky-200 shadow-xs inline-flex gap-2">
            <button
              onClick={() => setActiveTab('adult')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'adult'
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                  : 'text-slate-600 hover:text-sky-600'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Evolução em Adultos</span>
            </button>
            <button
              onClick={() => setActiveTab('child')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'child'
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                  : 'text-slate-600 hover:text-sky-600'
              }`}
            >
              <Baby className="w-4 h-4" />
              <span>Evolução em Crianças</span>
            </button>
          </div>
        </div>

        {/* Main Sample Image Showcase */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-sky-100 shadow-xl shadow-sky-900/5 mb-10 max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-6">
            <img
              src={handwritingSample}
              alt="Comparativo Antes e Depois da Caligrafia"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent p-4 flex justify-between items-end text-white">
              <span className="text-xs font-bold uppercase bg-red-500/90 px-3 py-1 rounded-lg">
                Esquerda: ANTES
              </span>
              <span className="text-xs font-bold uppercase bg-emerald-500/90 px-3 py-1 rounded-lg">
                Direita: DEPOIS DO MÉTODO
              </span>
            </div>
          </div>

          {/* Cards for selected tab */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examples[activeTab].map((ex, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3 border-b border-slate-200/80 pb-2">
                  <div>
                    <p className="text-sm font-extrabold text-slate-800">{ex.name}</p>
                    <p className="text-[11px] text-slate-500">{ex.age}</p>
                  </div>
                  <span className="text-[11px] font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">
                    {ex.days}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2 bg-red-50/70 p-2.5 rounded-xl border border-red-100">
                    <span className="text-red-600 font-extrabold shrink-0">ANTES:</span>
                    <span className="text-slate-700">{ex.beforeText}</span>
                  </div>
                  <div className="flex items-start gap-2 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                    <span className="text-emerald-600 font-extrabold shrink-0 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> DEPOIS:
                    </span>
                    <span className="text-slate-800 font-medium">{ex.afterText}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer as required */}
        <div className="bg-white border border-sky-100 rounded-2xl p-4 max-w-2xl mx-auto mb-10 flex items-center gap-3 text-xs text-slate-500 text-center justify-center">
          <Info className="w-4 h-4 text-sky-500 shrink-0" />
          <span>
            A evolução do traço e os prazos de transformação variam conforme a dedicação e frequência de treino diário de cada pessoa.
          </span>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>VER DEPOIMENTOS DE ALUNOS</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

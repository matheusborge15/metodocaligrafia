import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, User, Baby, Quote, ArrowRight, Info } from 'lucide-react';
import handwritingSample from '../assets/images/handwriting_sample_1784688916997.jpg';
import { TESTIMONIALS } from '../data/funnelData';

interface Step4Props {
  onNext: () => void;
}

export const Step4SocialProof: React.FC<Step4Props> = ({ onNext }) => {
  const [activeTab, setActiveTab] = useState<'adult' | 'child'>('adult');

  const examples = {
    adult: [
      {
        name: 'Marcelo S. (34 anos)',
        days: '14 dias de treino',
        beforeText: 'Traço trêmulo, ilegível e tamanho irregular.',
        afterText: 'Escrita firme, legível, alinhada e uniforme.',
      },
      {
        name: 'Fernanda G. (28 anos)',
        days: '21 dias de treino',
        beforeText: 'Letra enganchada e desorganizada no espaço da linha.',
        afterText: 'Cursiva fluida e perfeita para redações e provas.',
      },
    ],
    child: [
      {
        name: 'Lucas (8 anos - 3º Ano)',
        days: '10 dias de treino leve',
        beforeText: 'Pressão excessiva na caneta, letras desiguais.',
        afterText: 'Escrita leve, cadernos limpos e elogiados.',
      },
      {
        name: 'Beatriz (10 anos - 5º Ano)',
        days: '18 dias em casa',
        beforeText: 'Letras soltas de tamanhos aleatórios.',
        afterText: 'Caderno totalmente alinhado e organizado.',
      },
    ],
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Title Header */}
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 text-xs font-bold px-3.5 py-1.5 rounded-full border border-sky-200">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>Resultados Comprovados</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Exemplos de Evolução na Prática
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
          Veja a transformação no papel de quem aplicou o treinamento diário.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex justify-center">
        <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 inline-flex gap-1">
          <button
            onClick={() => setActiveTab('adult')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'adult'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Evolução em Adultos</span>
          </button>
          <button
            onClick={() => setActiveTab('child')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'child'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Baby className="w-3.5 h-3.5" />
            <span>Evolução em Crianças</span>
          </button>
        </div>
      </div>

      {/* Main Image Comparison */}
      <div className="bg-white rounded-3xl p-3 border border-sky-100 shadow-md">
        <div className="rounded-2xl overflow-hidden aspect-[16/9] relative mb-3">
          <img
            src={handwritingSample}
            alt="Amostras do Antes e Depois da Escrita"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 p-2.5 flex justify-between items-center text-white text-[10px] font-bold uppercase">
            <span className="bg-red-500/90 px-2 py-0.5 rounded">Esquerda: Antes</span>
            <span className="bg-emerald-500/90 px-2 py-0.5 rounded">Direita: Depois</span>
          </div>
        </div>

        {/* Selected tab examples */}
        <div className="space-y-2">
          {examples[activeTab].map((ex, idx) => (
            <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <div className="flex justify-between items-center mb-1 font-bold text-slate-800">
                <span>{ex.name}</span>
                <span className="text-[10px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">{ex.days}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] mt-1">
                <div className="bg-red-50 p-1.5 rounded border border-red-100 text-red-700">
                  <strong>Antes:</strong> {ex.beforeText}
                </div>
                <div className="bg-emerald-50 p-1.5 rounded border border-emerald-100 text-emerald-800">
                  <strong>Depois:</strong> {ex.afterText}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Testimonial Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 text-center">Depoimentos de Alunos</h3>
        {TESTIMONIALS.slice(0, 2).map((t) => (
          <div key={t.id} className="bg-white p-4 rounded-2xl border border-sky-100 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[10px] text-slate-400">{t.timeAgo}</span>
            </div>
            <p className="text-xs text-slate-700 italic leading-relaxed">"{t.comment}"</p>
            <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
              <img src={t.avatarUrl} alt={t.name} className="w-7 h-7 rounded-full object-cover" referrerPolicy="no-referrer" />
              <div className="text-[11px]">
                <strong className="text-slate-900">{t.name}</strong> • <span className="text-slate-500">{t.city}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="text-[10px] text-center text-slate-400">
        *A evolução do traço varia conforme a dedicação e constância de prática diária do praticante.
      </p>

      {/* Action Button */}
      <div className="pt-2">
        <button
          onClick={onNext}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>VER OFERTA COM 70% OFF</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

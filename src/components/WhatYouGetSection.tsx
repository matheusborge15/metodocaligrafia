import React from 'react';
import {
  CheckCircle2,
  BookOpen,
  TrendingUp,
  Activity,
  PenTool,
  Award,
  FileText,
  Zap,
  ArrowRight
} from 'lucide-react';

interface WhatYouGetProps {
  onContinue: () => void;
}

export const WhatYouGetSection: React.FC<WhatYouGetProps> = ({ onContinue }) => {
  const items = [
    {
      title: 'Apostila Completa de Caligrafia',
      description: 'Estrutura técnica completa cobrindo letras maiúsculas, minúsculas, números e símbolos.',
      icon: <BookOpen className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Exercícios Progressivos',
      description: 'Módulos organizados do nível zero até frases fluidas e contínuas sem cansar a mão.',
      icon: <TrendingUp className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Treino de Coordenação Motora Fina',
      description: 'Exercícios anatômicos para fortalecimento dos músculos dos dedos, pulso e antebraço.',
      icon: <Activity className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Escrita Cursiva & Letra Bastão',
      description: 'Técnicas para dominar a escrita cursiva elegante e também o padrão de forma limpo.',
      icon: <PenTool className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Técnicas para Escrita Bonita e Rápida',
      description: 'Segredos de proporção, distância entre letras, inclinação uniforme e ritmo de escrita.',
      icon: <Award className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Material Digital em PDF de Alta Definição',
      description: 'Arquivos em formato universal prontos para baixar no celular, tablet ou computador.',
      icon: <FileText className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'Acesso Imediato & Vitalício',
      description: 'Sem mensalidades ou prazos curtos. Baixe agora e consulte o material para sempre.',
      icon: <Zap className="w-5 h-5 text-sky-600" />,
    },
  ];

  return (
    <section id="o-que-voce-recebe" className="py-14 lg:py-20 bg-sky-50/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
            Conteúdo do Treinamento
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            O que você recebe ao adquirir o método
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Um pacote digital completo de aprendizagem estruturado para garantir sua evolução contínua.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-12">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-sky-100/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-sky-300 transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>CONHECER OS BENEFÍCIOS PRÁTICOS</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

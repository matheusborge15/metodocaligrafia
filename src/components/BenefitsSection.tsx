import React from 'react';
import {
  Eye,
  LayoutGrid,
  Shield,
  Activity,
  Smile,
  Zap,
  Sliders,
  Sparkles,
  Info,
  ArrowRight
} from 'lucide-react';

interface BenefitsSectionProps {
  onContinue: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onContinue }) => {
  const benefits = [
    { label: 'Mais legibilidade', desc: 'Letras claras e compreensíveis à primeira vista por qualquer leitor.', icon: <Eye className="w-5 h-5 text-sky-600" /> },
    { label: 'Mais organização', desc: 'Alinhamento visual harmonioso nas linhas e margens do caderno.', icon: <LayoutGrid className="w-5 h-5 text-sky-600" /> },
    { label: 'Mais firmeza', desc: 'Fim das mãos trêmulas ou do traço inseguro ao segurar a caneta.', icon: <Shield className="w-5 h-5 text-sky-600" /> },
    { label: 'Mais coordenação', desc: 'Desenvolvimento e fortalecimento da motricidade fina do pulso.', icon: <Activity className="w-5 h-5 text-sky-600" /> },
    { label: 'Mais confiança ao escrever', desc: 'Orgulho ao assinar documentos, cartões ou fazer anotações públicas.', icon: <Smile className="w-5 h-5 text-sky-600" /> },
    { label: 'Mais agilidade', desc: 'Velocidade na escrita sem perder o capricho ou a elegância visual.', icon: <Zap className="w-5 h-5 text-sky-600" /> },
    { label: 'Melhor controle do traço', desc: 'Pressão equilibrada no papel sem rasgar nem cansar os dedos.', icon: <Sliders className="w-5 h-5 text-sky-600" /> },
    { label: 'Melhor apresentação da escrita', desc: 'Estética marcante que transmite profissionalismo e inteligência.', icon: <Sparkles className="w-5 h-5 text-sky-600" /> },
  ];

  return (
    <section id="beneficios" className="py-14 lg:py-20 bg-white border-t border-sky-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Transformação Pessoal & Profissional
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            O que você pode desenvolver praticando regularmente
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Ganhos reais na comunicação escrita ao seguir a rotina diária de exercícios.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-sky-50/40 border border-sky-100 rounded-2xl p-5 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center mb-3 shadow-2xs">
                  {b.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {b.label}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Legal Disclaimer / Observation Note as requested */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 max-w-3xl mx-auto mb-10 flex items-start gap-3 text-xs text-slate-500">
          <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <p>
            <strong>Observação sobre os resultados:</strong> Os itens listados acima representam os benefícios potenciais decorrentes do treinamento constante. O ritmo de evolução e a transformação da caligrafia dependem diretamente da frequência de prática, dedicação individual e adaptação motora de cada aluno.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>VER EXEMPLOS DE EVOLUÇÃO</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

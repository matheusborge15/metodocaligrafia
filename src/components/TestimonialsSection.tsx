import React from 'react';
import { Star, ShieldCheck, Quote, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/funnelData';

interface TestimonialsProps {
  onContinue: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsProps> = ({ onContinue }) => {
  return (
    <section id="depoimentos" className="py-14 lg:py-20 bg-white border-t border-sky-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Histórias Reais de Alunos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Quem já começou recomenda
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Veja a experiência de quem decidiu abandonar a frustração da letra feia.
          </p>
        </div>

        {/* 3 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-gradient-to-b from-sky-50/40 to-white border border-sky-100 rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative"
            >
              <div>
                <Quote className="w-8 h-8 text-sky-200 mb-3" />

                {/* Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-sky-100/80">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-sky-300"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="text-sm font-bold text-slate-900">{t.name}</h3>
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <p className="text-[11px] text-slate-500">{t.city} • <span className="text-sky-600 font-semibold">{t.role}</span></p>
                </div>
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
            <span>VER OFERTA PROMOCIONAL COM DESCONTO</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

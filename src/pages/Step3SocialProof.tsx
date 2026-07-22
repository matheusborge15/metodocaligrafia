import React, { useState } from 'react';
import { ArrowRight, Play, CheckCircle2, Star, Sparkles, Brain, Hand, Lightbulb, Smile, Zap } from 'lucide-react';
import handwritingSample from '../assets/images/handwriting_sample_1784688916997.jpg';

interface Step3SocialProofProps {
  onNext: () => void;
}

export const Step3SocialProof: React.FC<Step3SocialProofProps> = ({ onNext }) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <div className="space-y-5">
      {/* Title & Subtitle */}
      <div className="text-center space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Realmente Funciona?
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed px-1">
          Vamos deixar que alguns dos mais de <strong className="text-slate-900 font-bold">8.590 alunos</strong> de todo Brasil, que compraram o material respondam...
        </p>
      </div>

      {/* Photo Testimonial Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center border border-emerald-300">
              CM
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 block leading-none">
                Carolina Mendes
              </span>
              <span className="text-[10px] text-slate-500">São Paulo - SP</span>
            </div>
          </div>
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
            ))}
          </div>
        </div>

        <p className="text-[11px] sm:text-xs text-slate-700 leading-relaxed italic">
          "Em 2 semanas treinando 15min por dia, o meu traço mudou 100%! Pessoas no trabalho pararam de debochar da minha letra."
        </p>

        {/* Photo Proof */}
        <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/9] bg-white">
          <img
            src={handwritingSample}
            alt="Resultado de aluna no caderno"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Video Testimonial Card */}
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 relative group aspect-[16/9] flex items-center justify-center">
        {!isPlayingVideo ? (
          <>
            <img
              src={handwritingSample}
              alt="Depoimento em Vídeo"
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setIsPlayingVideo(true)}
              className="absolute w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-xl transform transition-transform hover:scale-110 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white ml-1" />
            </button>
            <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium py-1 px-2 rounded-lg text-center">
              ▶ Aperte o play para ver o depoimento real da aluna
            </div>
          </>
        ) : (
          <div className="p-4 text-center text-white space-y-2">
            <p className="text-xs font-semibold">"A transformação da minha escrita foi impressionante!"</p>
            <button
              onClick={() => setIsPlayingVideo(false)}
              className="text-[10px] text-slate-400 underline cursor-pointer"
            >
              Fechar vídeo
            </button>
          </div>
        )}
      </div>

      {/* Benefits Checklist */}
      <div className="space-y-3 pt-1">
        <h3 className="text-xs sm:text-sm font-black text-slate-900 border-b border-slate-200 pb-2">
          Benefícios que você terá já na primeira semana:
        </h3>

        <ul className="space-y-2.5 text-xs text-slate-700">
          <li className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="text-slate-900 block font-bold">Escrita mais rápida e bonita:</strong>
              <span className="text-[11px] text-slate-600">Aprenda técnicas para tornar sua escrita mais ágil e esteticamente agradável.</span>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Brain className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="text-slate-900 block font-bold">Aumento da concentração:</strong>
              <span className="text-[11px] text-slate-600">Os exercícios de caligrafia ajudam a melhorar o foco e a concentração.</span>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Hand className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="text-slate-900 block font-bold">Coordenação motora aprimorada:</strong>
              <span className="text-[11px] text-slate-600">Desenvolva habilidades motoras finas essenciais para muitas atividades cotidianas.</span>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Lightbulb className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="text-slate-900 block font-bold">Aumento da capacidade de raciocínio:</strong>
              <span className="text-[11px] text-slate-600">Estimule conexões cerebrais importantes durante o processo de aprendizagem.</span>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Smile className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="text-slate-900 block font-bold">Melhoria na comunicação e autoestima:</strong>
              <span className="text-[11px] text-slate-600">Ganhe confiança com uma escrita mais clara e comunicação aprimorada.</span>
            </div>
          </li>
        </ul>
      </div>

      {/* Action Prompt */}
      <div className="pt-2 text-center space-y-2">
        <p className="text-[11px] text-slate-500 font-medium">
          Garanta seu acesso imediato ao Método Escrita Perfeita:
        </p>

        <button
          onClick={onNext}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-sm py-4 px-6 rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <span>QUERO GARANTIR AGORA</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

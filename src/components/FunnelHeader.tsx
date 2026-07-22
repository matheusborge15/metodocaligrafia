import React from 'react';
import { PenTool, ArrowLeft, Sparkles, Lock } from 'lucide-react';

interface FunnelHeaderProps {
  currentStep: number;
  totalSteps: number;
  onPrevStep?: () => void;
  onGoToOffer?: () => void;
}

export const FunnelHeader: React.FC<FunnelHeaderProps> = ({
  currentStep,
  totalSteps,
  onPrevStep,
  onGoToOffer,
}) => {
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-2xs">
      {/* Top micro banner */}
      <div className="bg-sky-600 text-white text-[11px] sm:text-xs font-semibold py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
        <span>
          <strong>OFERTA DE HOJE:</strong> Método com <strong>70% OFF</strong> + Garantia de 7 dias
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Back button or Logo */}
        <div className="flex items-center gap-2">
          {currentStep > 1 && onPrevStep ? (
            <button
              onClick={onPrevStep}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold"
              title="Voltar etapa"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Voltar</span>
            </button>
          ) : null}

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 text-white flex items-center justify-center font-bold shadow-xs">
              <PenTool className="w-4 h-4" />
            </div>
            <div>
              <span className="font-black text-sm sm:text-base tracking-tight text-slate-900">
                Caligrafia<span className="text-sky-600">Perfeita</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Step Indicator */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] uppercase font-extrabold tracking-wider text-sky-600">
              Etapa {currentStep} de {totalSteps}
            </div>
            <div className="w-24 sm:w-32 bg-slate-100 h-2 rounded-full overflow-hidden mt-1 border border-slate-200">
              <div
                className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {currentStep < 5 && onGoToOffer && (
            <button
              onClick={onGoToOffer}
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full transition-all cursor-pointer"
            >
              <Lock className="w-3 h-3 text-emerald-600" />
              <span>Ver Oferta</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

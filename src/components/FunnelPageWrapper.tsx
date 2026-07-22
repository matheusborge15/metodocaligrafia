import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, ArrowLeft } from 'lucide-react';

interface FunnelPageWrapperProps {
  children: React.ReactNode;
  currentStep?: number;
  totalSteps?: number;
  onPrevStep?: () => void;
  showBackLink?: boolean;
}

export const HeaderLogo: React.FC = () => (
  <div className="flex flex-col items-center justify-center pt-1 pb-3 border-b border-slate-100">
    <img
      src="https://i.ibb.co/pjz1n48L/Chat-GPT-Image-22-de-jul-de-2026-13-18-50.png"
      alt="Método Escrita Perfeita Logo"
      className="max-h-32 sm:max-h-40 w-auto max-w-[340px] object-contain transition-all"
      referrerPolicy="no-referrer"
    />
  </div>
);

export const FunnelFooter: React.FC<{ onPrevStep?: () => void; showBackLink?: boolean }> = ({
  onPrevStep,
  showBackLink = true,
}) => (
  <div className="mt-8 pt-6 border-t border-slate-100 text-center space-y-4">
    {/* 3 Security Badges */}
    <div className="grid grid-cols-3 gap-1 px-2 text-center text-[9px] sm:text-[10px] font-bold text-emerald-800">
      <div className="flex flex-col items-center gap-1">
        <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
        </div>
        <span>SITE SEGURO</span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <Lock className="w-3.5 h-3.5" />
        </div>
        <span>COMPRA PROTEGIDA</span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
        <span>CERTIFICADO DE SEGURANÇA</span>
      </div>
    </div>

    {/* Copyright */}
    <div className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
      TODOS OS DIREITOS RESERVADOS A MÉTODO ESCRITA PERFEITA • 2026
    </div>

    {/* Voltar página anterior button */}
    {showBackLink && onPrevStep && (
      <div className="pt-1 pb-2">
        <button
          onClick={onPrevStep}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 transition-colors font-medium cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar página anterior</span>
        </button>
      </div>
    )}
  </div>
);

export const FunnelPageWrapper: React.FC<FunnelPageWrapperProps> = ({
  children,
  currentStep = 1,
  totalSteps = 5,
  onPrevStep,
  showBackLink = true,
}) => {
  return (
    <div className="min-h-screen bg-[#eef2f7] py-4 sm:py-8 px-2 flex items-center justify-center">
      {/* Phone container mockup like in screenshots */}
      <div className="w-full max-w-[460px] bg-white rounded-[28px] shadow-2xl shadow-slate-400/20 border border-slate-200/80 p-4 sm:p-6 overflow-hidden flex flex-col justify-between transition-all">
        <div>
          <HeaderLogo />
          <div className="mt-4">{children}</div>
        </div>

        <FunnelFooter onPrevStep={onPrevStep} showBackLink={showBackLink && currentStep > 1} />
      </div>
    </div>
  );
};

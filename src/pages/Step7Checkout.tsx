import React, { useState } from 'react';
import { CheckCircle2, Copy, Download, QrCode, CreditCard, Lock, Sparkles, Mail, ShieldCheck, ArrowRight } from 'lucide-react';

interface Step7Props {
  selectedPlan: 'basic' | 'premium';
  onRestartFunnel: () => void;
}

export const Step7Checkout: React.FC<Step7Props> = ({ selectedPlan, onRestartFunnel }) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [copied, setCopied] = useState(false);
  const [paidSuccess, setPaidSuccess] = useState(false);

  const planName = selectedPlan === 'premium' ? 'Combo Premium VIP' : 'Plano Básico';
  const planPrice = selectedPlan === 'premium' ? 'R$ 39,90' : 'R$ 29,90';

  const pixCode = "00020126580014BR.GOV.BCB.PIX0136caligrafiaperfeita-checkout-oficial520400005303986540529.905802BR5925CALIGRAFIA PERFEITA LTD6009SAO PAULO62070503***6304E2D1";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaidSuccess(true);
  };

  if (paidSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 space-y-6 text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
            Pagamento Confirmado com Sucesso!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Parabéns! Seu Acesso Foi Liberado!
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Enviamos o link de download e instruções para o seu e-mail e WhatsApp cadastrados.
          </p>
        </div>

        {/* Download Card */}
        <div className="bg-white border-2 border-sky-400 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-3 justify-center text-left">
            <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold">
              <Download className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{planName}</h3>
              <p className="text-xs text-slate-500">Arquivo PDF de Alta Definição • Pronto para Impressão</p>
            </div>
          </div>

          <a
            href="#download"
            onClick={(e) => {
              e.preventDefault();
              alert('O arquivo PDF de treino da Coleção Caligrafia Perfeita foi baixado com sucesso!');
            }}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>BAIXAR APOSTILAS AGORA (PDF HD)</span>
          </a>
        </div>

        <button
          onClick={onRestartFunnel}
          className="text-xs text-sky-600 hover:underline font-semibold cursor-pointer"
        >
          Voltar ao início do Funil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-600" />
          Ambiente 100% Criptografado & Seguro
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Finalize seu Pedido
        </h2>
        <p className="text-xs text-slate-500">
          Você está adquirindo o <strong className="text-slate-800">{planName}</strong> por <strong className="text-emerald-600">{planPrice}</strong>
        </p>
      </div>

      {/* Payment Selection */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setPaymentMethod('pix')}
          className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            paymentMethod === 'pix'
              ? 'bg-sky-500 text-white border-sky-500 shadow-md'
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>PIX (Acesso Imediato)</span>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('card')}
          className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            paymentMethod === 'card'
              ? 'bg-sky-500 text-white border-sky-500 shadow-md'
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Cartão de Crédito</span>
        </button>
      </div>

      {/* Payment Details Box */}
      {paymentMethod === 'pix' ? (
        <div className="bg-white border border-sky-100 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-3">
            <span className="text-xs font-bold text-slate-800 block">
              Escaneie o QR Code abaixo ou copie a chave Pix:
            </span>

            {/* Simulated QR Box */}
            <div className="w-36 h-36 bg-white border-2 border-slate-900 mx-auto rounded-xl p-2 flex items-center justify-center shadow-inner">
              <QrCode className="w-full h-full text-slate-900" />
            </div>

            <div className="space-y-2">
              <input
                type="text"
                readOnly
                value={pixCode}
                className="w-full text-[10px] font-mono bg-slate-100 p-2 rounded-lg border border-slate-200 text-slate-600 truncate"
              />
              <button
                onClick={handleCopyPix}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'CÓDIGO PIX COPIADO!' : 'COPIAR CÓDIGO PIX'}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSimulatePayment} className="space-y-3 pt-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Seu Nome Completo
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Ana Maria Silva"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                E-mail para receber o PDF
              </label>
              <input
                type="email"
                required
                placeholder="seuemail@exemplo.com"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                WhatsApp (para notificação de entrega)
              </label>
              <input
                type="tel"
                required
                placeholder="(11) 99999-9999"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base py-4 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>CONFIRMAR E LIBERAR MEU ACESSO</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      ) : (
        <form onSubmit={handleSimulatePayment} className="bg-white border border-sky-100 rounded-3xl p-5 shadow-sm space-y-3">
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Nome Completo
            </label>
            <input
              type="text"
              required
              placeholder="Nome como impresso no cartão"
              className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              E-mail de Cadastro
            </label>
            <input
              type="email"
              required
              placeholder="seuemail@exemplo.com"
              className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Número do Cartão
            </label>
            <input
              type="text"
              required
              placeholder="0000 0000 0000 0000"
              className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Validade
              </label>
              <input
                type="text"
                required
                placeholder="MM/AA"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                CVV
              </label>
              <input
                type="text"
                required
                placeholder="123"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base py-4 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <span>PAGAR {planPrice} E LIBERAR</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      )}

      {/* Footer Info */}
      <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 font-medium">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Garantia de 7 dias • Acesso imediato no e-mail</span>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, QrCode, CreditCard, Sparkles, Check } from 'lucide-react';

interface Step6CheckoutProps {
  planType: 'basic' | 'premium';
  onSuccess: () => void;
}

export const Step6Checkout: React.FC<Step6CheckoutProps> = ({ planType, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const price = planType === 'premium' ? '37,00' : '27,90';
  const planTitle = planType === 'premium' ? 'Pacote Premium Escrita Perfeita' : 'Pacote Básico Escrita Perfeita';

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert('Por favor, preencha seu nome e e-mail.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
      onSuccess();
    }, 1500);
  };

  if (isCompleted) {
    return (
      <div className="text-center space-y-4 py-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-300 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          PEDIDO CONFIRMADO COM SUCESSO!
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
          Enviamos os links de download em PDF e as instruções de acesso imediato para o e-mail:
          <br />
          <strong className="text-slate-900 underline">{email}</strong>
        </p>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs font-semibold text-emerald-800 space-y-2 text-left">
          <div className="flex items-center gap-2 font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Resumo da sua compra:</span>
          </div>
          <p>• Plano: <strong>{planTitle}</strong></p>
          <p>• Valor pago: <strong>R$ {price}</strong></p>
          <p>• Acesso: <strong>Vitalício e Imediato</strong></p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-black text-xs py-3.5 rounded-xl cursor-pointer uppercase"
        >
          Acessar Área do Aluno
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-3 text-center space-y-1 shadow-md">
        <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center justify-center gap-1">
          <Lock className="w-3 h-3" /> AMBIENTE 100% CRIPTOGRAFADO E SEGURO
        </span>
        <h2 className="text-xs sm:text-sm font-black">
          FINALIZAR INSCRIÇÃO: <span className="text-emerald-400">{planTitle}</span>
        </h2>
      </div>

      {/* Order Summary Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex justify-between items-center text-xs">
        <div>
          <span className="font-bold text-slate-900 block">{planTitle}</span>
          <span className="text-[10px] text-emerald-700 font-semibold">Envio imediato em PDF</span>
        </div>
        <div className="text-right">
          <span className="text-lg font-black text-slate-900">R$ {price}</span>
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmitOrder} className="space-y-3">
        {/* Contact Fields */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-700 block">
            1. Seus Dados de Acesso (onde receberá o PDF):
          </label>
          <input
            type="text"
            placeholder="Nome Completo"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
          />
          <input
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
          />
          <input
            type="text"
            placeholder="CPF (para emissão da Nota Fiscal)"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Payment Method Selector */}
        <div className="space-y-2 pt-1">
          <label className="text-[11px] font-bold text-slate-700 block">
            2. Escolha a forma de pagamento:
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('pix')}
              className={`p-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                paymentMethod === 'pix'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span>PIX (Acesso Instantâneo)</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`p-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                paymentMethod === 'card'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>Cartão de Crédito</span>
            </button>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-98 text-white font-black text-sm py-4 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider mt-4"
        >
          {isSubmitting ? (
            <span>PROCESSANDO PEDIDO...</span>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>PAGAR R$ {price} E RECEBER AGORA</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

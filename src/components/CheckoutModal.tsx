import React, { useState } from 'react';
import { X, CheckCircle2, Lock, QrCode, CreditCard, Copy, Sparkles, ShieldCheck, Mail, Phone, User, Check } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: 'basic' | 'premium';
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, selectedPlan }) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [copiedPix, setCopiedPix] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  if (!isOpen) return null;

  const price = selectedPlan === 'premium' ? 'R$ 39,90' : 'R$ 29,90';
  const planTitle = selectedPlan === 'premium' ? 'Plano Premium VIP (Apostilas + Bônus + Grupo)' : 'Plano Básico (Apostila Principal)';

  const pixCode = '00020126580014BR.GOV.BCB.PIX0136caligrafiaperfeita-2026-pixkey520400005303986540529.905802BR5925CALIGRAFIA PERFEITA OFICIAL6009SAO PAULO62070503***6304E8A2';

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-sky-100 my-8 relative">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sky-600 to-blue-600 p-5 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase font-extrabold tracking-wider bg-white/20 px-2.5 py-0.5 rounded-md inline-block mb-1">
              <Lock className="w-3 h-3 text-emerald-300 inline mr-1" />
              Checkout Seguro 256-bit
            </div>
            <h3 className="text-lg font-black">{planTitle}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Price Summary */}
              <div className="bg-sky-50/80 p-3.5 rounded-2xl border border-sky-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Total a pagar com desconto:</span>
                <span className="text-xl font-black text-slate-900">{price}</span>
              </div>

              {/* Lead Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Seu Nome Completo</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ana Maria Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">E-mail para Receber o Material</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="seuemail@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp com DDD</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div className="pt-2">
                <label className="text-xs font-bold text-slate-700 block mb-2">Forma de Pagamento</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      paymentMethod === 'pix'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-2xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-emerald-600" />
                    <span>PIX (Acesso Instantâneo)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-2xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-sky-600" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>
              </div>

              {/* PIX Details */}
              {paymentMethod === 'pix' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-3">
                  <p className="text-xs text-slate-600 font-medium">
                    Aprovação em segundos com chave copia e cola:
                  </p>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-[10px] font-mono break-all text-slate-600 select-all">
                    {pixCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="w-full bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedPix ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedPix ? 'CÓDIGO PIX COPIADO!' : 'COPIAR CÓDIGO PIX'}</span>
                  </button>
                </div>
              )}

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <input
                    type="text"
                    placeholder="Número do Cartão"
                    className="w-full p-2.5 text-xs rounded-xl border border-slate-200 bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 bg-white"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-black text-base py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>FINALIZAR E RECEBER MATERIAL</span>
              </button>

              <p className="text-[10px] text-center text-slate-400">
                🔒 Garantia de devolução de 100% do valor em até 7 dias sem perguntas.
              </p>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">
                Acesso Liberado com Sucesso!
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                Parabéns, <strong>{formData.name || 'Aluno'}</strong>! Enviamos o link de download em PDF e o guia de início rápido para o seu e-mail: <span className="font-bold text-sky-700">{formData.email || 'seu e-mail'}</span>.
              </p>

              <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 text-xs text-sky-800 text-left space-y-1">
                <p>✔ PDF enviado no e-mail</p>
                <p>✔ Confirmação enviada no WhatsApp</p>
                <p>✔ Download liberado e vitalício</p>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
              >
                CONCLUÍR E FECHAR
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

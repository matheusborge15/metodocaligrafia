import React from 'react';
import { PenTool, Lock, ShieldCheck, CreditCard, Mail } from 'lucide-react';

interface FooterProps {
  onOpenLegalModal: (title: string, content: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal }) => {
  const currentYear = new Date().getFullYear();

  const privacyPolicy = `POLÍTICA DE PRIVACIDADE:
Sua privacidade é extremamente importante para nós. Coletamos apenas as informações estritamente necessárias para o envio e processamento do seu pedido digital de caligrafia (como e-mail e dados de faturamento). Seus dados não serão compartilhados com terceiros sob nenhuma hipótese.
Todos os pagamentos são processados via gateway criptografado com padrão bancário de alta segurança.`;

  const termsOfUse = `TERMOS DE USO:
Ao adquirir o Método Caligrafia Perfeita, você recebe uma licença individual de uso do material digital em PDF.
É permitida a impressão para uso pessoal e familiar. É proibida a revenda, cópia, distribuição comercial não autorizada ou alteração dos arquivos sem prévia autorização.
O período de garantia é de 7 dias corridos a partir da data de compra.`;

  const contactInfo = `CONTATO E SUPORTE AO ALUNO:
Atendimento ao Cliente: suporte@caligrafiaperfeita.com
Horário de Atendimento: Segunda a Sexta das 08h às 18h.
Tempo médio de resposta: Até 2 horas úteis.`;

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs py-12 border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 pb-8 border-b border-slate-800">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <span className="text-white font-extrabold text-base tracking-tight">
                Caligrafia<span className="text-sky-500">Perfeita</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Aprimoramento de Escrita e Reeducação Motora
              </p>
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 text-slate-300 font-medium">
            <button
              onClick={() => onOpenLegalModal('Política de Privacidade', privacyPolicy)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
            <button
              onClick={() => onOpenLegalModal('Termos de Uso', termsOfUse)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              onClick={() => onOpenLegalModal('Central de Atendimento e Contato', contactInfo)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contato
            </button>
          </div>
        </div>

        {/* Security Badges & SSL */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Certificado SSL 256-bit</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Pagamento 100% Seguro</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-slate-400" />
            <span>PIX • Cartão de Crédito em até 12x • Boleto</span>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="text-center text-[10px] text-slate-600 leading-relaxed space-y-2">
          <p>
            Este site não faz parte nem é endossado pelo Facebook ou Meta Inc. Facebook é uma marca registrada da Meta Platforms, Inc.
          </p>
          <p>
            Os resultados podem variar de pessoa para pessoa dependendo do nível de dedicação e frequência de prática.
          </p>
          <p className="text-slate-500 pt-2 font-medium">
            © {currentYear} Caligrafia Perfeita - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

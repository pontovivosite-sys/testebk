import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from './AdminLayout';

export const AdminPayments: React.FC = () => {
  const { paymentConfig, updatePaymentConfig } = useApp();
  const [pixKeyDraft, setPixKeyDraft] = useState(paymentConfig.pixKey);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2200);
  };

  const handleSave = () => {
    updatePaymentConfig({ pixKey: pixKeyDraft.trim() || paymentConfig.pixKey });
    showToast('Configurações de pagamento salvas!');
  };

  return (
    <AdminLayout title="Pagamentos">
      <main className="p-4 lg:p-6 flex flex-col gap-6">
        {/* Daily Payment Summary */}
        <section
          aria-label="Relatório do dia"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch"
        >
          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Pix (52%)</span>
              <span className="material-symbols-outlined text-[#22C55E]" aria-hidden="true">
                qr_code_2
              </span>
            </div>
            <div>
              <p className="font-price text-headline-lg text-[#1F1B17] tabular-nums">
                R$ 1.480,50
              </p>
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                Taxa 0% • Cai na hora
              </p>
            </div>
          </article>

          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">
                Cartão na entrega (36%)
              </span>
              <span className="material-symbols-outlined text-[#E01E26]" aria-hidden="true">
                credit_card
              </span>
            </div>
            <div>
              <p className="font-price text-headline-lg text-[#1F1B17] tabular-nums">
                R$ 1.025,40
              </p>
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                Crédito e débito na maquininha
              </p>
            </div>
          </article>

          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Dinheiro (12%)</span>
              <span className="material-symbols-outlined text-[#645D59]" aria-hidden="true">
                payments
              </span>
            </div>
            <div>
              <p className="font-price text-headline-lg text-[#1F1B17] tabular-nums">
                R$ 340,00
              </p>
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                Com campo de troco no checkout
              </p>
            </div>
          </article>
        </section>

        {/* Accepted Methods & Pix Key */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-6 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-[#1F1B17]">
              Meios aceitos na loja
            </h2>

            <div className="flex flex-col gap-2">
              <label className="flex items-center justify-between p-3 rounded-md bg-[#F7F3EE] cursor-pointer sp-press">
                <div>
                  <span className="font-headline text-title-md text-[#1F1B17] block">
                    Pix instantâneo
                  </span>
                  <span className="font-body text-body-sm text-[#645D59] block">
                    Mostra chave Pix ao finalizar o pedido
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={paymentConfig.pixEnabled}
                  onChange={(e) => {
                    updatePaymentConfig({ pixEnabled: e.target.checked });
                    showToast('Meios de pagamento atualizados');
                  }}
                  className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-md bg-[#F7F3EE] cursor-pointer sp-press">
                <div>
                  <span className="font-headline text-title-md text-[#1F1B17] block">
                    Cartão na entrega
                  </span>
                  <span className="font-body text-body-sm text-[#645D59] block">
                    Motoboy leva a maquininha
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={paymentConfig.cardEnabled}
                  onChange={(e) => {
                    updatePaymentConfig({ cardEnabled: e.target.checked });
                    showToast('Meios de pagamento atualizados');
                  }}
                  className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-md bg-[#F7F3EE] cursor-pointer sp-press">
                <div>
                  <span className="font-headline text-title-md text-[#1F1B17] block">
                    Dinheiro
                  </span>
                  <span className="font-body text-body-sm text-[#645D59] block">
                    Pergunta se precisa de troco
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={paymentConfig.cashEnabled}
                  onChange={(e) => {
                    updatePaymentConfig({ cashEnabled: e.target.checked });
                    showToast('Meios de pagamento atualizados');
                  }}
                  className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26]"
                />
              </label>
            </div>
          </section>

          <section className="lg:col-span-6 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-[#1F1B17]">Chave Pix da loja</h2>
            <p className="font-body text-body-sm text-[#645D59]">
              Os clientes copiam esta chave ao pagar via Pix. O valor vai direto para sua conta, sem intermediários.
            </p>

            <div className="flex flex-col gap-1">
              <label htmlFor="pix-key" className="font-label text-label-md text-[#645D59]">
                Chave Pix (E-mail ou CNPJ)
              </label>
              <input
                id="pix-key"
                type="text"
                value={pixKeyDraft}
                onChange={(e) => setPixKeyDraft(e.target.value)}
                className="w-full min-h-[48px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-mono text-mono-md text-[#1F1B17]"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="min-h-[44px] px-6 rounded-full bg-[#E01E26] text-white font-headline text-label-md sp-press"
              >
                Salvar alterações
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 px-4 py-3 rounded-full bg-[#1F1B17] text-white font-label text-label-md shadow-lg flex items-center gap-2 transition-all duration-200 ${
          toastMsg
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-[#22C55E]" aria-hidden="true">
          check_circle
        </span>
        <span>{toastMsg || 'Salvo'}</span>
      </div>
    </AdminLayout>
  );
};

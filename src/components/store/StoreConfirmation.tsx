import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { OrderStatus } from '../../types';
import { getStoreThemeClasses } from './storeTheme';

const STATUS_STEPS: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'new', label: 'Pedido recebido', desc: 'Enviado ao WhatsApp e à cozinha' },
  { key: 'preparing', label: 'Na chapa', desc: 'Preparando seus itens com carinho' },
  { key: 'ready', label: 'Pronto / Em rota', desc: 'Embalado e saindo para você' },
  { key: 'delivered', label: 'Entregue', desc: 'Bom apetite!' },
];

export const StoreConfirmation: React.FC = () => {
  const {
    activeOrder,
    storeConfig,
    paymentConfig,
    setStoreView,
    setMode,
    setAdminView,
  } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);
  const [copiedPix, setCopiedPix] = useState(false);

  const currentIdx = Math.max(
    0,
    STATUS_STEPS.findIndex((s) => s.key === activeOrder.status),
  );
  const progressPct = ((currentIdx + 1) / STATUS_STEPS.length) * 100;

  const handleCopyPix = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(paymentConfig.pixKey).catch(() => undefined);
    }
    setCopiedPix(true);
    window.setTimeout(() => setCopiedPix(false), 2000);
  };

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col pb-12 sp-theme-transition ${t.surface}`}
    >
      {/* Header */}
      <header className={`px-4 py-3 border-b flex items-center justify-between ${t.outline}`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStoreView('menu')}
            aria-label="Voltar ao cardápio"
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${t.surfaceContainer}`}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div>
            <h1 className="font-headline text-title-lg">Pedido confirmado</h1>
            <p className={`font-body text-body-sm ${t.textMuted}`}>{storeConfig.name}</p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full border font-mono text-mono-md tabular-nums ${t.surfaceContainer} ${t.primaryText}`}
        >
          #{activeOrder.id}
        </span>
      </header>

      <main className="px-4 pt-6 flex flex-col gap-5">
        {/* Animated SVG Success Check */}
        <section
          className={`rounded-2xl border p-6 flex flex-col items-center text-center gap-3 animate-sp-enter ${t.surfaceContainer}`}
        >
          <div
            className="w-20 h-20 rounded-full bg-success/20 border-2 border-success flex items-center justify-center"
            style={{ animation: 'sp-check-circle 420ms cubic-bezier(0.34, 1.4, 0.64, 1) both' }}
          >
            <svg
              viewBox="0 0 36 36"
              className="w-10 h-10 text-success"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 18.5L15 25.5L28 11.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                style={{ animation: 'sp-check-draw 460ms 120ms ease-out both' }}
              />
            </svg>
          </div>

          <div>
            <span className={`font-mono text-mono-md font-bold tabular-nums ${t.primaryText}`}>
              PEDIDO #{activeOrder.id}
            </span>
            <h2 className="font-headline text-headline-lg-mobile mt-1">
              Recebido com sucesso!
            </h2>
            <p className={`font-body text-body-md mt-1 ${t.textMuted}`}>
              Previsão de{' '}
              {activeOrder.fulfillment === 'delivery' ? 'entrega' : 'retirada'}:{' '}
              <strong className="tabular-nums">
                {activeOrder.fulfillment === 'delivery'
                  ? storeConfig.deliveryEta
                  : storeConfig.pickupEta}
              </strong>
            </p>
          </div>
        </section>

        {/* Animated Status Timeline */}
        <section
          className={`rounded-xl border p-4 flex flex-col gap-4 animate-sp-enter ${t.surfaceContainer}`}
          style={{ animationDelay: '70ms' }}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-title-md">Andamento do pedido</h3>
            <span className="font-label text-label-sm text-success">Tempo real</span>
          </div>

          {/* Animated Fill Bar */}
          <div className={`w-full h-2 rounded-full overflow-hidden ${t.surfaceContainerHigh}`}>
            <div
              className="h-full rounded-full bg-success transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ul className="flex flex-col gap-3">
            {STATUS_STEPS.map((st, idx) => {
              const isDone = idx <= currentIdx;
              const isCurrent = idx === currentIdx;
              return (
                <li key={st.key} className="flex items-start gap-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 ${
                      isDone
                        ? 'bg-success text-on-success'
                        : `${t.surfaceContainerHigh} ${t.textMuted}`
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      {isDone ? 'check' : 'schedule'}
                    </span>
                  </span>
                  <div className="flex-1">
                    <p
                      className={`font-headline text-label-lg ${
                        isCurrent ? 'text-success' : isDone ? '' : t.textMuted
                      }`}
                    >
                      {st.label}
                    </p>
                    <p className={`font-body text-body-sm ${t.textMuted}`}>{st.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Pix Key Copy Card */}
        {activeOrder.paymentMethod === 'pix' && (
          <section
            className={`rounded-xl border p-4 flex flex-col gap-3 animate-sp-enter ${t.surfaceContainer}`}
            style={{ animationDelay: '120ms' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-headline text-title-md">Chave Pix da loja</span>
              <span className="font-price text-title-md text-success tabular-nums">
                {formatBRL(activeOrder.total)}
              </span>
            </div>
            <div
              className={`rounded-lg border px-3 py-2.5 flex items-center justify-between gap-2 ${t.inputInner}`}
            >
              <span className="font-mono text-mono-md truncate">{paymentConfig.pixKey}</span>
              <button
                type="button"
                onClick={handleCopyPix}
                className={`min-h-[36px] px-3 rounded-full font-headline text-label-sm shrink-0 sp-press ${t.primaryBg}`}
              >
                {copiedPix ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </section>
        )}

        {/* Order Items Summary */}
        <section
          className={`rounded-xl border p-4 flex flex-col gap-2 animate-sp-enter ${t.surfaceContainer}`}
          style={{ animationDelay: '160ms' }}
        >
          <h3 className="font-headline text-title-md">Resumo • {activeOrder.customerName}</h3>
          <div className={`border-t border-b py-2 flex flex-col gap-1.5 ${t.outline}`}>
            {activeOrder.items.map((item, idx) => (
              <div key={idx} className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-body text-body-sm">
                    <strong>
                      {item.quantity}x {item.name}
                    </strong>
                  </p>
                  {item.details && (
                    <p className={`font-body text-label-sm ${t.textMuted}`}>{item.details}</p>
                  )}
                </div>
                <span className="font-price text-label-lg tabular-nums shrink-0">
                  {formatBRL(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className={`font-label text-label-md ${t.textMuted}`}>
              {activeOrder.paymentLabel}
            </span>
            <span className={`font-price text-price-md tabular-nums ${t.primaryText}`}>
              Total {formatBRL(activeOrder.total)}
            </span>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMode('admin');
              setAdminView('orders');
            }}
            className="w-full min-h-[48px] px-5 rounded-full bg-whatsapp text-on-whatsapp font-headline text-label-lg inline-flex items-center justify-center gap-2 sp-press"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              receipt_long
            </span>
            <span>Acompanhar no Painel do Lojista</span>
          </button>

          <button
            type="button"
            onClick={() => setStoreView('menu')}
            className={`w-full min-h-[48px] px-5 rounded-full border font-headline text-label-md sp-press ${t.surfaceContainerHigh}`}
          >
            Voltar ao cardápio
          </button>
        </div>
      </main>
    </div>
  );
};

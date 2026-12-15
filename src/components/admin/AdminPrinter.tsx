import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { AdminLayout } from './AdminLayout';

export const AdminPrinter: React.FC = () => {
  const {
    printerConfig,
    updatePrinterConfig,
    triggerTestPrint,
    activeOrder,
    storeConfig,
  } = useApp();

  const [isPrinting, setIsPrinting] = useState(false);
  const [printCycle, setPrintCycle] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const handleTestPrint = () => {
    if (isPrinting) return;
    setIsPrinting(true);
    window.setTimeout(() => {
      triggerTestPrint();
      setPrintCycle((c) => c + 1);
      setIsPrinting(false);
      setToastMsg('Cupom de teste enviado para a cozinha!');
      window.setTimeout(() => setToastMsg(null), 2400);
    }, 520);
  };

  const filteredLogs = printerConfig.recentLogs.filter((log) =>
    search.trim() ? String(log.orderId).includes(search.trim()) : true,
  );

  return (
    <AdminLayout
      title="Impressora da Cozinha"
      searchPlaceholder="Buscar cupom #..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Printer Status & Controls (6 cols) */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg bg-[#22C55E]/15 border border-[#22C55E]/40 flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-headline-md text-[#1F1B17]"
                    aria-hidden="true"
                  >
                    print
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-[#1F1B17]">
                    {printerConfig.name}
                  </h2>
                  <p className="font-body text-body-sm text-[#645D59]">
                    {printerConfig.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22C55E]/20 font-headline text-label-sm text-[#1F1B17]">
                  <span
                    className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse inline-block"
                    aria-hidden="true"
                  />
                  <span>Online</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F7F3EE] border border-[#E5DDD5] font-label text-label-sm text-[#1F1B17]">
                  {printerConfig.autoPrint ? 'Automático' : 'Manual'}
                </span>
              </div>
            </div>

            <label className="rounded-md bg-[#F7F3EE] p-3 flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <p className="font-headline text-label-lg text-[#1F1B17]">
                  Imprimir automaticamente
                </p>
                <p className="font-body text-body-sm text-[#645D59]">
                  O cupom sai na cozinha assim que o pedido chega
                </p>
              </div>
              <input
                type="checkbox"
                checked={printerConfig.autoPrint}
                onChange={(e) =>
                  updatePrinterConfig({ autoPrint: e.target.checked })
                }
                aria-label="Imprimir automaticamente"
                className="w-6 h-6 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26]"
              />
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={isPrinting}
                onClick={handleTestPrint}
                className="flex-1 min-h-[48px] px-4 rounded-full bg-[#E01E26] text-white font-headline text-label-lg flex items-center justify-center gap-2 sp-press disabled:opacity-75"
              >
                {isPrinting ? (
                  <>
                    <span
                      className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"
                      aria-hidden="true"
                    />
                    <span>Imprimindo cupom...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      print
                    </span>
                    <span>Imprimir teste agora</span>
                  </>
                )}
              </button>
            </div>
          </article>

          {/* Recent Print Queue */}
          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-[#1F1B17]">
              Últimas impressões
            </h3>
            <div className="flex flex-col gap-2">
              {filteredLogs.map((log, idx) => (
                <div
                  key={`${log.orderId}-${log.time}-${idx}`}
                  className={`flex items-center justify-between py-1.5 ${
                    idx < filteredLogs.length - 1 ? 'border-b border-[#E5DDD5]' : ''
                  }`}
                >
                  <span className="font-mono text-mono-md text-[#1F1B17] tabular-nums">
                    Pedido #{log.orderId} • {log.time}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#22C55E]/20 font-label text-label-sm text-[#1F1B17]">
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Right: Thermal Receipt Preview with Paper-Sliding-Out Animation (6 cols) */}
        <section className="lg:col-span-6 flex flex-col items-center">
          {/* Printer Slot Lip */}
          <div className="w-full max-w-sm h-3 rounded-t-lg bg-[#1F1B17] border-b-2 border-[#4A3A2C] shadow-inner" />

          <div className="w-full max-w-sm overflow-hidden pt-0">
            <div
              key={printCycle}
              className="w-full bg-[#FFF8F0] border-x-2 border-dashed border-[#E5DDD5] p-6 shadow-sm font-mono text-mono-md text-[#1F1B17] flex flex-col gap-3 animate-sp-receipt"
            >
              <div className="text-center border-b border-dashed border-[#E5DDD5] pb-3">
                <p className="font-bold text-title-md uppercase">{storeConfig.name}</p>
                <p className="text-label-sm text-[#645D59]">
                  COZINHA • IMPRESSÃO AUTOMÁTICA
                </p>
                <p className="text-headline-md font-bold mt-2 tabular-nums">
                  PEDIDO #{activeOrder.id}
                </p>
                <p className="text-label-sm text-[#645D59] tabular-nums">
                  {activeOrder.createdAt}
                </p>
              </div>

              <div className="border-b border-dashed border-[#E5DDD5] pb-3 flex flex-col gap-1">
                <p className="font-bold">
                  {activeOrder.fulfillment === 'delivery'
                    ? 'TIPO: ENTREGA (MOTOBOY)'
                    : 'TIPO: RETIRADA NO BALCÃO'}
                </p>
                <p>Cliente: {activeOrder.customerName}</p>
                <p>Tel: {activeOrder.customerPhone}</p>
                {activeOrder.fulfillment === 'delivery' && (
                  <>
                    <p>
                      End: {activeOrder.address}
                      {activeOrder.complement ? `, ${activeOrder.complement}` : ''}
                    </p>
                    <p>Bairro: {activeOrder.neighborhood}</p>
                  </>
                )}
              </div>

              <div className="border-b border-dashed border-[#E5DDD5] pb-3 flex flex-col gap-2">
                {activeOrder.items.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between gap-2">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="tabular-nums shrink-0">
                        {(item.unitPrice * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    {item.details && (
                      <p className="pl-3 text-[#645D59] text-label-sm">
                        {item.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="tabular-nums">{formatBRL(activeOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxa entrega:</span>
                  <span className="tabular-nums">
                    {activeOrder.deliveryFee === 0
                      ? 'Grátis'
                      : formatBRL(activeOrder.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-title-md pt-1 border-t border-dashed border-[#E5DDD5]">
                  <span>TOTAL:</span>
                  <span className="tabular-nums">{formatBRL(activeOrder.total)}</span>
                </div>
                <p className="text-center font-bold pt-2 uppercase">
                  PAGAMENTO: {activeOrder.paymentLabel}
                </p>
              </div>
            </div>

            {/* Serrated Cut Edge */}
            <div className="w-full h-2 text-[#FFF8F0] sp-receipt-serrated rotate-180" />
          </div>
        </section>
      </main>

      {/* Print Test Toast */}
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
        <span>{toastMsg || 'Cupom enviado'}</span>
      </div>
    </AdminLayout>
  );
};

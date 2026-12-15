import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { Order, OrderStatus } from '../../types';
import { usePrefersReducedMotion } from '../ui/MotionPrimitives';
import { AdminLayout } from './AdminLayout';

const COLUMNS: {
  status: OrderStatus;
  title: string;
  badgeCls: string;
  actionLabel?: string;
  actionCls?: string;
}[] = [
  {
    status: 'new',
    title: 'Novos',
    badgeCls: 'bg-[#E01E26] text-white',
    actionLabel: 'Aceitar pedido',
    actionCls: 'bg-[#E01E26] text-white',
  },
  {
    status: 'preparing',
    title: 'Preparando',
    badgeCls: 'bg-[#FFCC00]/25 text-[#1F1B17]',
    actionLabel: 'Marcar pronto',
    actionCls: 'bg-[#F7F3EE] border border-[#E5DDD5] text-[#1F1B17]',
  },
  {
    status: 'ready',
    title: 'Prontos',
    badgeCls: 'bg-[#22C55E]/20 text-[#1F1B17]',
    actionLabel: 'Saiu para entrega',
    actionCls: 'bg-[#22C55E] text-[#072B14]',
  },
  {
    status: 'delivered',
    title: 'Entregues',
    badgeCls: 'bg-white border border-[#E5DDD5] text-[#645D59]',
  },
];

export const AdminOrders: React.FC = () => {
  const { orders, advanceOrderStatus, markOrderPrinted, printerConfig } = useApp();
  const reducedMotion = usePrefersReducedMotion();

  const [filter, setFilter] = useState<'all' | 'delivery' | 'pickup'>('all');
  const [search, setSearch] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const prevRectsRef = useRef<Record<number, DOMRect>>({});
  const cardRefs = useRef<Record<number, HTMLElement | null>>({});

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter !== 'all' && o.fulfillment !== filter) return false;
      if (
        q &&
        !o.customerName.toLowerCase().includes(q) &&
        !String(o.id).includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, filter, search]);

  const counts = useMemo(
    () => ({
      all: orders.length,
      delivery: orders.filter((o) => o.fulfillment === 'delivery').length,
      pickup: orders.filter((o) => o.fulfillment === 'pickup').length,
    }),
    [orders],
  );

  // FLIP animation helper: snapshot positions before state updates
  const capturePositions = () => {
    const rects: Record<number, DOMRect> = {};
    Object.entries(cardRefs.current).forEach(([id, el]) => {
      if (el) rects[Number(id)] = el.getBoundingClientRect();
    });
    prevRectsRef.current = rects;
  };

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const prevRects = prevRectsRef.current;
    if (Object.keys(prevRects).length === 0) return;

    Object.entries(cardRefs.current).forEach(([idStr, el]) => {
      const id = Number(idStr);
      const prev = prevRects[id];
      if (!el || !prev) return;
      const next = el.getBoundingClientRect();
      const dx = prev.left - next.left;
      const dy = prev.top - next.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)` },
          { transform: 'translate(0, 0)' },
        ],
        {
          duration: 280,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        },
      );
    });

    prevRectsRef.current = {};
  }, [filteredOrders, reducedMotion]);

  const handleAdvance = (order: Order) => {
    capturePositions();
    advanceOrderStatus(order.id);
  };

  const handleFilterChange = (nextFilter: 'all' | 'delivery' | 'pickup') => {
    capturePositions();
    setFilter(nextFilter);
  };

  const handlePrint = (orderId: number) => {
    markOrderPrinted(orderId);
    setToastMsg(`Cupom #${orderId} enviado para a impressora da cozinha`);
    window.setTimeout(() => setToastMsg(null), 2200);
  };

  return (
    <AdminLayout
      title="Pedidos"
      searchPlaceholder="Buscar pedido # ou cliente..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 flex flex-col gap-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => handleFilterChange('all')}
              className={`min-h-[40px] px-4 rounded-full text-label-md sp-press transition-colors ${
                filter === 'all'
                  ? 'bg-[#E01E26] text-white font-headline'
                  : 'bg-white border border-[#E5DDD5] text-[#1F1B17] font-label'
              }`}
            >
              Todos ({counts.all})
            </button>
            <button
              type="button"
              aria-pressed={filter === 'delivery'}
              onClick={() => handleFilterChange('delivery')}
              className={`min-h-[40px] px-4 rounded-full text-label-md sp-press transition-colors ${
                filter === 'delivery'
                  ? 'bg-[#E01E26] text-white font-headline'
                  : 'bg-white border border-[#E5DDD5] text-[#1F1B17] font-label'
              }`}
            >
              Entrega ({counts.delivery})
            </button>
            <button
              type="button"
              aria-pressed={filter === 'pickup'}
              onClick={() => handleFilterChange('pickup')}
              className={`min-h-[40px] px-4 rounded-full text-label-md sp-press transition-colors ${
                filter === 'pickup'
                  ? 'bg-[#E01E26] text-white font-headline'
                  : 'bg-white border border-[#E5DDD5] text-[#1F1B17] font-label'
              }`}
            >
              Retirada ({counts.pickup})
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-[#E5DDD5]">
            <span
              className={`material-symbols-outlined text-title-md ${
                printerConfig.autoPrint ? 'text-[#22C55E]' : 'text-[#645D59]'
              }`}
              aria-hidden="true"
            >
              print
            </span>
            <span className="font-label text-label-md text-[#1F1B17]">
              {printerConfig.autoPrint
                ? 'Impressão automática ativa'
                : 'Impressão manual'}
            </span>
          </div>
        </div>

        {/* 4 Status Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {COLUMNS.map((col) => {
            const colOrders = filteredOrders.filter((o) => o.status === col.status);
            return (
              <section key={col.status} className="flex flex-col gap-3">
                <header className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    {col.status === 'new' && colOrders.length > 0 && (
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#E01E26] animate-pulse inline-block"
                        aria-hidden="true"
                      />
                    )}
                    <h2 className="font-headline text-title-md text-[#1F1B17]">
                      {col.title}
                    </h2>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full font-headline text-label-sm tabular-nums ${col.badgeCls}`}
                  >
                    {colOrders.length}
                  </span>
                </header>

                {colOrders.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#E5DDD5] bg-white/50 p-4 text-center font-body text-body-sm text-[#645D59]">
                    Sem pedidos nesta etapa
                  </div>
                ) : (
                  colOrders.map((order, idx) => {
                    const isFirstNew = col.status === 'new' && idx === 0;
                    return (
                      <article
                        key={order.id}
                        data-order-card={order.id}
                        ref={(el) => {
                          cardRefs.current[order.id] = el;
                        }}
                        className={`rounded-lg bg-white p-3 flex flex-col gap-3 ${
                          isFirstNew
                            ? 'border-2 border-[#E01E26] shadow-sm'
                            : 'border border-[#E5DDD5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-mono-md font-bold tabular-nums ${
                              isFirstNew ? 'text-[#E01E26]' : 'text-[#645D59]'
                            }`}
                          >
                            #{order.id} • {order.timeLabel}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${col.badgeCls}`}
                          >
                            {col.status === 'new'
                              ? 'Novo'
                              : col.status === 'preparing'
                                ? 'Cozinha'
                                : col.status === 'ready'
                                  ? 'Pronto'
                                  : 'Concluído'}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-headline text-title-md text-[#1F1B17]">
                            {order.customerName}
                          </h3>
                          <p className="font-body text-body-sm text-[#645D59] tabular-nums">
                            {order.customerPhone}
                          </p>
                          <p className="font-body text-body-sm text-[#645D59] mt-1">
                            {order.fulfillment === 'delivery'
                              ? `Entrega: ${order.address || ''}${
                                  order.complement ? `, ${order.complement}` : ''
                                } • ${order.neighborhood || ''}`
                              : 'Retirada no balcão'}
                          </p>
                        </div>

                        <div className="border-t border-b border-[#E5DDD5] py-2 flex flex-col gap-1">
                          {order.items.map((item, iIdx) => (
                            <p key={iIdx} className="font-body text-body-sm text-[#1F1B17]">
                              <strong>
                                {item.quantity}x {item.name}
                              </strong>
                              {item.details && (
                                <span className="block text-[#645D59]">{item.details}</span>
                              )}
                            </p>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md text-[#645D59]">
                            {order.paymentLabel}
                          </span>
                          <span
                            className={`font-price text-price-md tabular-nums ${
                              isFirstNew ? 'text-[#E01E26]' : 'text-[#1F1B17]'
                            }`}
                          >
                            {formatBRL(order.total)}
                          </span>
                        </div>

                        {col.actionLabel && (
                          <div className="flex items-center gap-2">
                            {col.status === 'new' && (
                              <button
                                type="button"
                                onClick={() => handlePrint(order.id)}
                                aria-label={`Imprimir pedido #${order.id}`}
                                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E5DDD5] bg-[#F7F3EE] text-[#1F1B17] sp-press shrink-0"
                              >
                                <span
                                  className="material-symbols-outlined text-title-md"
                                  aria-hidden="true"
                                >
                                  print
                                </span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleAdvance(order)}
                              className={`flex-1 min-h-[44px] px-3 rounded-full font-headline text-label-md sp-press ${col.actionCls}`}
                            >
                              {col.status === 'ready' && order.fulfillment === 'pickup'
                                ? 'Entregue no balcão'
                                : col.actionLabel}
                            </button>
                          </div>
                        )}
                      </article>
                    );
                  })
                )}
              </section>
            );
          })}
        </div>
      </main>

      {/* Print Toast */}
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
          print
        </span>
        <span>{toastMsg || 'Cupom enviado para a impressora da cozinha'}</span>
      </div>
    </AdminLayout>
  );
};

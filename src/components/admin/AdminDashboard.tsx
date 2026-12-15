import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL, HOURLY_SALES_DATA } from '../../data/initialData';
import { OrderStatus } from '../../types';
import { AnimatedPrice, useCountUp } from '../ui/MotionPrimitives';
import { AdminLayout } from './AdminLayout';

const STATUS_BADGE: Record<OrderStatus, { label: string; cls: string }> = {
  new: { label: 'Novo', cls: 'bg-[#E01E26] text-white' },
  preparing: { label: 'Preparando', cls: 'bg-[#FFCC00]/25 text-[#1F1B17]' },
  ready: { label: 'Pronto', cls: 'bg-[#22C55E]/20 text-[#1F1B17]' },
  delivered: {
    label: 'Entregue',
    cls: 'bg-white border border-[#E5DDD5] text-[#645D59]',
  },
};

export const AdminDashboard: React.FC = () => {
  const { orders, tables, setAdminView } = useApp();
  const [search, setSearch] = useState('');

  const occupiedCount = tables.filter((t) => t.status === 'occupied').length;
  const freeCount = tables.length - occupiedCount;
  const newCount = orders.filter((o) => o.status === 'new').length;

  const extraOrdersTotal = useMemo(() => {
    const baseIds = new Set([125, 126, 127, 128, 129]);
    return orders
      .filter((o) => !baseIds.has(o.id))
      .reduce((acc, o) => acc + o.total, 0);
  }, [orders]);

  const totalSales = 2845.9 + extraOrdersTotal;
  const ordersTodayCount = 38 + Math.max(0, orders.length - 5);
  const avgTicket = totalSales / ordersTodayCount;

  const animOrdersCount = Math.round(useCountUp(ordersTodayCount, 460));
  const animOccupiedCount = Math.round(useCountUp(occupiedCount, 380));

  const visibleOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? orders.filter(
          (o) =>
            o.customerName.toLowerCase().includes(q) ||
            String(o.id).includes(q),
        )
      : orders;
    return list.slice(0, 4);
  }, [orders, search]);

  return (
    <AdminLayout
      title="Painel"
      searchPlaceholder="Buscar pedido # ou cliente..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 flex flex-col gap-6">
        {/* 4 KPI Metric Cards */}
        <section
          aria-label="Resumo do dia"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Vendas de hoje</span>
              <span className="material-symbols-outlined text-[#E01E26]" aria-hidden="true">
                trending_up
              </span>
            </div>
            <div>
              <AnimatedPrice
                value={totalSales}
                className="font-price text-headline-lg text-[#1F1B17] block"
              />
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                +18% em relação a ontem
              </p>
            </div>
          </article>

          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Pedidos hoje</span>
              <span className="material-symbols-outlined text-[#E01E26]" aria-hidden="true">
                receipt_long
              </span>
            </div>
            <div>
              <p className="font-price text-headline-lg text-[#1F1B17] tabular-nums">
                {animOrdersCount}
              </p>
              <p className="font-label text-body-sm text-[#E01E26] mt-1">
                {newCount} {newCount === 1 ? 'novo aguardando aceite' : 'novos aguardando aceite'}
              </p>
            </div>
          </article>

          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Ticket médio</span>
              <span className="material-symbols-outlined text-[#645D59]" aria-hidden="true">
                payments
              </span>
            </div>
            <div>
              <AnimatedPrice
                value={avgTicket}
                className="font-price text-headline-lg text-[#1F1B17] block"
              />
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                Pix e cartão na entrega
              </p>
            </div>
          </article>

          <article className="rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-[#645D59]">Mesas ocupadas</span>
              <span className="material-symbols-outlined text-[#E01E26]" aria-hidden="true">
                table_restaurant
              </span>
            </div>
            <div>
              <p className="font-price text-headline-lg text-[#1F1B17] tabular-nums">
                {animOccupiedCount} de {tables.length}
              </p>
              <p className="font-body text-body-sm text-[#645D59] mt-1">
                {freeCount} mesas livres no salão
              </p>
            </div>
          </article>
        </section>

        {/* Main Split: Recent Orders + Hourly Sales Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Recent Orders List */}
          <section className="lg:col-span-7 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-[#1F1B17]">Pedidos recentes</h2>
              <button
                type="button"
                onClick={() => setAdminView('orders')}
                className="font-label text-label-md text-[#E01E26] hover:underline"
              >
                Ver todos os pedidos
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {visibleOrders.map((order, idx) => {
                const isNew = order.status === 'new';
                const badge = STATUS_BADGE[order.status];
                return (
                  <article
                    key={order.id}
                    onClick={() => setAdminView('orders')}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className={`rounded-md p-3 flex items-center justify-between gap-3 cursor-pointer sp-press animate-sp-enter ${
                      isNew
                        ? 'bg-white border-2 border-[#E01E26]'
                        : 'bg-[#F7F3EE] border border-[#E5DDD5]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-mono-md font-bold tabular-nums shrink-0 ${
                          isNew ? 'text-[#E01E26]' : 'text-[#645D59]'
                        }`}
                      >
                        #{order.id}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-[#1F1B17] truncate">
                          {order.customerName}
                        </h3>
                        <p className="font-body text-body-sm text-[#645D59] truncate">
                          {order.fulfillment === 'delivery'
                            ? `Entrega • ${order.neighborhood || 'Centro'}`
                            : 'Retirada • Balcão'}{' '}
                          • {order.paymentLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`px-3 py-1 rounded-full font-headline text-label-sm ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                      <span className="font-price text-price-md text-[#1F1B17] tabular-nums">
                        {formatBRL(order.total)}
                      </span>
                    </div>
                  </article>
                );
              })}

              {visibleOrders.length === 0 && (
                <p className="py-6 text-center font-body text-body-sm text-[#645D59]">
                  Nenhum pedido encontrado para &ldquo;{search}&rdquo;.
                </p>
              )}
            </div>
          </section>

          {/* Hourly Sales Bar Chart */}
          <section className="lg:col-span-5 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-title-lg text-[#1F1B17]">Vendas por hora</h2>
                <p className="font-body text-body-sm text-[#645D59]">Pico entre 20h e 22h</p>
              </div>
              <span className="font-label text-label-md text-[#E01E26] tabular-nums">Hoje</span>
            </div>

            <div className="grid grid-cols-6 gap-2 items-end h-56 pt-4">
              {HOURLY_SALES_DATA.map((bar, idx) => (
                <div
                  key={bar.hour}
                  className="flex flex-col items-center gap-1 h-full justify-end"
                >
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      bar.peak ? 'text-[#E01E26]' : 'text-[#645D59]'
                    }`}
                  >
                    R$ {bar.value}
                  </span>
                  <div
                    style={{
                      height: `${bar.heightPx}px`,
                      animationDelay: `${idx * 50}ms`,
                    }}
                    className={`w-full rounded-t-sm animate-sp-bar ${bar.opacityClass}`}
                  />
                  <span
                    className={`text-label-sm tabular-nums ${
                      bar.peak
                        ? 'font-headline text-[#1F1B17]'
                        : 'font-label text-[#645D59]'
                    }`}
                  >
                    {bar.hour}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AdminLayout>
  );
};

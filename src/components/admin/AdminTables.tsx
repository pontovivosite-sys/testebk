import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { AdminLayout } from './AdminLayout';

export const AdminTables: React.FC = () => {
  const { tables, menuItems, addTableItem, closeTableBill, openTable } = useApp();
  const [selectedTableNumber, setSelectedTableNumber] = useState<string>('04');
  const [search, setSearch] = useState('');
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [confirmingClose, setConfirmingClose] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const selectedTable =
    tables.find((t) => t.number === selectedTableNumber) || tables[3];

  const freeCount = tables.filter((t) => t.status === 'free').length;
  const occupiedCount = tables.length - freeCount;

  const totalOpenAmount = useMemo(() => {
    return tables.reduce(
      (sum, t) =>
        sum +
        t.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0),
      0,
    );
  }, [tables]);

  const filteredTables = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tables;
    return tables.filter((t) => `mesa ${t.number}`.includes(q) || t.number.includes(q));
  }, [tables, search]);

  const selectedSubtotal = selectedTable.items.reduce(
    (s, i) => s + i.unitPrice * i.quantity,
    0,
  );
  const selectedServiceFee = selectedSubtotal * 0.1;
  const selectedTotal = selectedSubtotal + selectedServiceFee;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2500);
  };

  const handleConfirmClose = () => {
    const num = selectedTable.number;
    closeTableBill(num);
    setConfirmingClose(false);
    showToast(`Conta da Mesa ${num} fechada e mesa liberada!`);
  };

  return (
    <AdminLayout
      title="Mesas"
      searchPlaceholder="Buscar mesa..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 pb-24 flex flex-col gap-4">
        {/* Status Legend & Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/40">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] inline-block" aria-hidden="true" />
              <span className="font-headline text-label-md text-[#1F1B17] tabular-nums">
                {freeCount} Livres
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#E01E26]/10 border border-[#E01E26]/40">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E01E26] inline-block" aria-hidden="true" />
              <span className="font-headline text-label-md text-[#1F1B17] tabular-nums">
                {occupiedCount} Ocupadas
              </span>
            </div>
          </div>

          <div className="px-4 py-2 rounded-full bg-white border border-[#E5DDD5]">
            <span className="font-label text-label-md text-[#645D59]">Total em aberto: </span>
            <span className="font-price text-title-md text-[#1F1B17] tabular-nums">
              {formatBRL(totalOpenAmount)}
            </span>
          </div>
        </div>

        {/* Split: 1-12 Table Grid + Table Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 1-12 Tables Grid (8 cols) */}
          <section
            aria-label="Mapa de mesas 1 a 12"
            className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 items-stretch"
          >
            {filteredTables.map((table, idx) => {
              const isOccupied = table.status === 'occupied';
              const isSelected = table.number === selectedTableNumber;
              const tableSub = table.items.reduce(
                (s, i) => s + i.unitPrice * i.quantity,
                0,
              );

              return (
                <button
                  key={table.number}
                  type="button"
                  onClick={() => {
                    setSelectedTableNumber(table.number);
                    setConfirmingClose(false);
                    setShowAddPicker(false);
                  }}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`h-32 rounded-lg p-3 flex flex-col justify-between text-left sp-press transition-all duration-200 animate-sp-enter ${
                    isOccupied
                      ? isSelected
                        ? 'bg-[#E01E26]/15 border-2 border-[#E01E26] shadow-sm'
                        : 'bg-[#E01E26]/10 border-2 border-[#E01E26]/40 hover:border-[#E01E26]'
                      : isSelected
                        ? 'bg-[#22C55E]/25 border-2 border-[#22C55E] shadow-sm'
                        : 'bg-[#22C55E]/15 border-2 border-[#22C55E]/40 hover:border-[#22C55E]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-headline text-title-lg text-[#1F1B17] tabular-nums">
                      Mesa {table.number}
                    </span>
                    <span
                      className={`w-3 h-3 rounded-full inline-block ${
                        isOccupied
                          ? `bg-[#E01E26] ${isSelected ? 'animate-pulse' : ''}`
                          : 'bg-[#22C55E]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    {isOccupied ? (
                      <>
                        <span className="font-price text-price-md text-[#1F1B17] tabular-nums block">
                          {formatBRL(tableSub)}
                        </span>
                        <span className="font-body text-label-sm text-[#645D59] tabular-nums block">
                          Ocupada • {table.occupiedMinutes || 1} min
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-label text-label-md text-[#1F1B17] block">
                          Livre
                        </span>
                        <span className="font-body text-label-sm text-[#645D59] block">
                          {table.seats} lugares
                        </span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </section>

          {/* Selected Table Detail Panel (4 cols) */}
          <aside
            key={selectedTable.number}
            aria-label="Detalhe da mesa selecionada"
            className="lg:col-span-4 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-4 animate-sp-enter"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E5DDD5] pb-3">
              <div>
                <h2 className="font-headline text-headline-md text-[#1F1B17]">
                  Mesa {selectedTable.number}
                </h2>
                <p className="font-body text-body-sm text-[#645D59] tabular-nums">
                  {selectedTable.status === 'occupied'
                    ? `Ocupada há ${selectedTable.occupiedMinutes || 1} min • ${selectedTable.guestsCount || selectedTable.seats} pessoas`
                    : `Mesa livre • ${selectedTable.seats} lugares`}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full font-headline text-label-sm ${
                  selectedTable.status === 'occupied'
                    ? 'bg-[#E01E26] text-white'
                    : 'bg-[#22C55E]/20 text-[#1F1B17]'
                }`}
              >
                {selectedTable.status === 'occupied' ? 'Aberta' : 'Livre'}
              </span>
            </div>

            {selectedTable.status === 'free' ? (
              <div className="py-4 flex flex-col items-center text-center gap-3">
                <span className="material-symbols-outlined text-4xl text-[#22C55E]" aria-hidden="true">
                  table_restaurant
                </span>
                <p className="font-body text-body-sm text-[#645D59]">
                  Esta mesa está disponível para novos clientes no salão.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    openTable(selectedTable.number, selectedTable.seats);
                    showToast(`Comanda da Mesa ${selectedTable.number} aberta!`);
                  }}
                  className="w-full min-h-[48px] px-4 rounded-full bg-[#22C55E] text-[#072B14] font-headline text-label-lg sp-press"
                >
                  Abrir comanda na Mesa {selectedTable.number}
                </button>
              </div>
            ) : (
              <>
                {/* Items Consumed */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-label-lg text-[#1F1B17]">
                      Itens lançados
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAddPicker((v) => !v)}
                      className="font-label text-label-md text-[#E01E26] hover:underline"
                    >
                      {showAddPicker ? 'Fechar lista' : '+ Adicionar item'}
                    </button>
                  </div>

                  {/* Quick Add Item Collapse */}
                  <div className="sp-collapse" data-collapsed={!showAddPicker}>
                    <div>
                      <div className="rounded-md bg-[#F7F3EE] border border-[#E5DDD5] p-2 flex flex-col gap-1 mb-2">
                        {menuItems
                          .filter((m) => m.status !== 'paused')
                          .slice(0, 4)
                          .map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                addTableItem(selectedTable.number, {
                                  name: m.name,
                                  unitPrice: m.price,
                                });
                                setShowAddPicker(false);
                                showToast(`${m.name} lançado na Mesa ${selectedTable.number}`);
                              }}
                              className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-white text-left font-body text-body-sm sp-press"
                            >
                              <span className="truncate pr-2">{m.name}</span>
                              <span className="font-price text-label-md text-[#E01E26] tabular-nums shrink-0">
                                {formatBRL(m.price)}
                              </span>
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    {selectedTable.items.length === 0 ? (
                      <p className="font-body text-body-sm text-[#645D59] py-2">
                        Nenhum item lançado ainda. Clique em &ldquo;+ Adicionar item&rdquo;.
                      </p>
                    ) : (
                      selectedTable.items.map((item, idx) => (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between py-1.5 ${
                            idx < selectedTable.items.length - 1
                              ? 'border-b border-[#E5DDD5]'
                              : ''
                          }`}
                        >
                          <div>
                            <p className="font-body text-body-md text-[#1F1B17]">
                              {item.quantity}x {item.name}
                            </p>
                            {item.note && (
                              <p className="font-body text-label-sm text-[#645D59]">
                                {item.note}
                              </p>
                            )}
                          </div>
                          <span className="font-price text-label-lg text-[#1F1B17] tabular-nums">
                            {formatBRL(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Totals */}
                <div className="rounded-md bg-[#F7F3EE] p-3 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-sm text-[#645D59]">Subtotal</span>
                    <span className="font-body text-body-sm text-[#1F1B17] tabular-nums">
                      {formatBRL(selectedSubtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-sm text-[#645D59]">
                      Taxa de serviço (10%)
                    </span>
                    <span className="font-body text-body-sm text-[#1F1B17] tabular-nums">
                      {formatBRL(selectedServiceFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-[#E5DDD5] mt-1">
                    <span className="font-headline text-title-md text-[#1F1B17]">
                      Total da mesa
                    </span>
                    <span className="font-price text-price-lg text-[#E01E26] tabular-nums">
                      {formatBRL(selectedTotal)}
                    </span>
                  </div>
                </div>

                {/* Actions with Inline Confirmation */}
                {confirmingClose ? (
                  <div className="rounded-md border border-[#E01E26]/40 bg-[#E01E26]/5 p-3 flex flex-col gap-2 animate-sp-enter">
                    <p className="font-label text-label-md text-[#1F1B17]">
                      Confirmar fechamento da Mesa {selectedTable.number} ({formatBRL(selectedTotal)})?
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmingClose(false)}
                        className="min-h-[44px] rounded-full border border-[#E5DDD5] bg-white font-label text-label-md sp-press"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmClose}
                        className="min-h-[44px] rounded-full bg-[#22C55E] text-[#072B14] font-headline text-label-md sp-press"
                      >
                        Confirmar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        showToast(`Conferência da Mesa ${selectedTable.number} enviada à impressora!`)
                      }
                      aria-label={`Imprimir conferência da mesa ${selectedTable.number}`}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#E5DDD5] bg-[#F7F3EE] text-[#1F1B17] sp-press shrink-0"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        print
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingClose(true)}
                      className="flex-1 min-h-[48px] px-4 rounded-full bg-[#E01E26] text-white font-headline text-label-lg tabular-nums sp-press"
                    >
                      Fechar conta • {formatBRL(selectedTotal)}
                    </button>
                  </div>
                )}
              </>
            )}
          </aside>
        </div>
      </main>

      {/* Bill Closed Toast */}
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
        <span>{toastMsg || 'Conta fechada'}</span>
      </div>
    </AdminLayout>
  );
};

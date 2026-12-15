import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from './AdminLayout';

export const AdminWhatsApp: React.FC = () => {
  const {
    whatsappThreads,
    sendWhatsAppMessage,
    whatsappAutomation,
    updateWhatsAppAutomation,
  } = useApp();

  const [selectedThreadId, setSelectedThreadId] = useState<string>(
    whatsappThreads[0]?.id || 'wa-128',
  );
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');

  const filteredThreads = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return whatsappThreads;
    return whatsappThreads.filter(
      (t) =>
        t.customerName.toLowerCase().includes(q) ||
        String(t.orderNumber).includes(q),
    );
  }, [whatsappThreads, search]);

  const activeThread =
    whatsappThreads.find((t) => t.id === selectedThreadId) || whatsappThreads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeThread) return;
    sendWhatsAppMessage(activeThread.id, draft);
    setDraft('');
  };

  return (
    <AdminLayout
      title="WhatsApp Integrado"
      searchPlaceholder="Buscar cliente ou pedido..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Conversations List (4 cols) */}
        <section className="lg:col-span-4 rounded-lg bg-white border border-[#E5DDD5] p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-headline text-title-md text-[#1F1B17]">
              Conversas recentes
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#22C55E]/20 font-label text-label-sm text-[#1F1B17]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block" aria-hidden="true" />
              <span>Conectado</span>
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            {filteredThreads.map((thread) => {
              const selected = activeThread?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setSelectedThreadId(thread.id)}
                  className={`w-full text-left rounded-md p-3 flex items-start justify-between gap-2 sp-press transition-colors ${
                    selected
                      ? 'bg-[#E01E26]/10 border border-[#E01E26]/30'
                      : 'bg-[#F7F3EE] border border-transparent hover:border-[#E5DDD5]'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-title-md text-[#1F1B17] truncate ${
                        selected ? 'font-headline' : 'font-title'
                      }`}
                    >
                      {thread.customerName}
                    </p>
                    <p className="font-body text-body-sm text-[#645D59] truncate">
                      {thread.previewText}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-[#645D59] tabular-nums shrink-0">
                    {thread.lastTime}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Chat Thread (5 cols) */}
        {activeThread && (
          <section
            key={activeThread.id}
            className="lg:col-span-5 rounded-lg bg-white border border-[#E5DDD5] flex flex-col overflow-hidden"
          >
            <header className="px-4 py-3 border-b border-[#E5DDD5] flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-title-md text-[#1F1B17]">
                  {activeThread.customerName}
                </h2>
                <p className="font-body text-body-sm text-[#645D59] tabular-nums">
                  {activeThread.customerPhone} • Pedido #{activeThread.orderNumber}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#22C55E]/20 font-label text-label-sm text-[#1F1B17]">
                Automático
              </span>
            </header>

            <div className="p-4 bg-[#FFF8F0] flex flex-col gap-3 min-h-[280px] max-h-[420px] overflow-y-auto">
              {activeThread.messages.map((msg, idx) => {
                const isMerchant = msg.sender === 'merchant';
                return (
                  <div
                    key={msg.id}
                    style={{ animationDelay: `${idx * 65}ms` }}
                    className={`max-w-[90%] rounded-lg p-3 flex flex-col gap-1 animate-sp-enter ${
                      isMerchant
                        ? 'self-end bg-[#22C55E]/20 border border-[#22C55E]/40'
                        : 'self-start bg-white border border-[#E5DDD5]'
                    }`}
                  >
                    {msg.title && (
                      <span className="font-headline text-label-md text-[#E01E26]">
                        {msg.title}
                      </span>
                    )}
                    <p className="font-body text-body-sm text-[#1F1B17] whitespace-pre-line">
                      {msg.text}
                    </p>
                    <span className="font-label text-label-sm text-[#645D59] self-end tabular-nums">
                      {msg.time}
                      {msg.meta ? ` • ${msg.meta}` : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3 border-t border-[#E5DDD5] bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Escrever mensagem manual..."
                aria-label="Escrever mensagem manual"
                className="flex-1 min-h-[44px] rounded-full bg-[#F7F3EE] border border-[#E5DDD5] px-4 font-body text-body-sm text-[#1F1B17]"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#22C55E] text-[#072B14] sp-press shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
          </section>
        )}

        {/* Automation Settings (3 cols) */}
        <aside className="lg:col-span-3 rounded-lg bg-white border border-[#E5DDD5] p-4 flex flex-col gap-4">
          <h2 className="font-headline text-title-md text-[#1F1B17]">Automações</h2>

          <div className="flex flex-col gap-3">
            <label className="flex items-start justify-between gap-2 cursor-pointer">
              <span className="font-body text-body-sm text-[#1F1B17]">
                Confirmar pedido automaticamente
              </span>
              <input
                type="checkbox"
                checked={whatsappAutomation.autoConfirm}
                onChange={(e) =>
                  updateWhatsAppAutomation({ autoConfirm: e.target.checked })
                }
                className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26] transition-transform duration-150 checked:scale-105"
              />
            </label>

            <label className="flex items-start justify-between gap-2 cursor-pointer">
              <span className="font-body text-body-sm text-[#1F1B17]">
                Avisar quando sair para entrega
              </span>
              <input
                type="checkbox"
                checked={whatsappAutomation.notifyOutForDelivery}
                onChange={(e) =>
                  updateWhatsAppAutomation({
                    notifyOutForDelivery: e.target.checked,
                  })
                }
                className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26] transition-transform duration-150 checked:scale-105"
              />
            </label>

            <label className="flex items-start justify-between gap-2 cursor-pointer">
              <span className="font-body text-body-sm text-[#1F1B17]">
                Enviar link da loja fora do horário
              </span>
              <input
                type="checkbox"
                checked={whatsappAutomation.sendLinkAfterHours}
                onChange={(e) =>
                  updateWhatsAppAutomation({
                    sendLinkAfterHours: e.target.checked,
                  })
                }
                className="w-5 h-5 rounded-sm text-[#E01E26] border-[#E5DDD5] focus:ring-[#E01E26] transition-transform duration-150 checked:scale-105"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5 pt-3 border-t border-[#E5DDD5]">
            <label
              htmlFor="wa-template"
              className="font-label text-label-md text-[#645D59]"
            >
              Modelo de mensagem
            </label>
            <textarea
              id="wa-template"
              rows={4}
              value={whatsappAutomation.template}
              onChange={(e) =>
                updateWhatsAppAutomation({ template: e.target.value })
              }
              className="w-full rounded-md bg-[#F7F3EE] border border-[#E5DDD5] p-2 font-body text-body-sm text-[#1F1B17]"
            />
          </div>
        </aside>
      </main>
    </AdminLayout>
  );
};

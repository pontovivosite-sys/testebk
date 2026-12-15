import React, { useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminView } from '../../types';
import { useModalFocusTrap } from '../ui/MotionPrimitives';
import { SmartImage } from '../ui/SmartImage';

interface AdminLayoutProps {
  title: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AdminView; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Painel', icon: 'dashboard' },
  { id: 'orders', label: 'Pedidos', icon: 'receipt_long' },
  { id: 'tables', label: 'Mesas', icon: 'table_restaurant' },
  { id: 'inventory', label: 'Estoque', icon: 'inventory_2' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat' },
  { id: 'payments', label: 'Pagamentos', icon: 'payments' },
  { id: 'printer', label: 'Impressora', icon: 'print' },
  { id: 'customization', label: 'Configurações', icon: 'tune' },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  title,
  searchPlaceholder = 'Buscar pedido # ou cliente...',
  searchValue,
  onSearchChange,
  children,
}) => {
  const {
    adminView,
    setAdminView,
    setMode,
    setStoreView,
    storeConfig,
    updateStoreConfig,
    orders,
  } = useApp();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(drawerOpen, drawerRef, () => setDrawerOpen(false));

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;

  const handleSelectNav = (id: AdminView) => {
    setAdminView(id);
    setDrawerOpen(false);
  };

  const handleOpenStore = () => {
    setMode('store');
    setStoreView('home');
  };

  return (
    <div className="min-h-screen flex bg-[#F7F3EE] text-[#1F1B17] font-body">
      {/* Persistent Left Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-64 shrink-0 min-h-screen bg-white border-r border-[#E5DDD5] flex-col justify-between p-4 sticky top-0 h-screen">
        <div className="flex flex-col gap-6">
          {/* Store Brand */}
          <div className="flex items-center gap-3 px-2">
            <SmartImage
              src={storeConfig.logoUrl}
              alt={storeConfig.name}
              className="w-11 h-11 rounded-full object-cover border border-[#E5DDD5] shrink-0"
            />
            <div className="min-w-0">
              <span className="font-headline text-title-md text-[#1F1B17] block truncate">
                {storeConfig.name}
              </span>
              <span className="font-label text-label-sm text-[#645D59] block">
                Painel SaborPro
              </span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav aria-label="Menu principal" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = adminView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between min-h-[44px] px-3 rounded-md sp-press transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E01E26]/10 border border-[#E01E26]/30 text-[#1F1B17] font-headline text-label-lg'
                      : 'text-[#645D59] hover:bg-[#F7F3EE] border border-transparent font-label text-label-lg'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`material-symbols-outlined ${isActive ? 'text-[#E01E26]' : ''}`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'orders' && newOrdersCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#E01E26] text-white font-headline text-label-sm tabular-nums animate-sp-pop">
                      {newOrdersCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Store Link Footer */}
        <div className="pt-3 border-t border-[#E5DDD5]">
          <button
            type="button"
            onClick={handleOpenStore}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-md bg-[#F7F3EE] text-[#1F1B17] font-label text-label-md hover:brightness-95 sp-press"
          >
            <span>Ver loja online</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              open_in_new
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Collapsible Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14100D]/60 flex lg:hidden animate-sp-fade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu do Lojista"
        >
          <div
            ref={drawerRef}
            tabIndex={-1}
            className="w-72 min-h-screen bg-white border-r border-[#E5DDD5] p-4 flex flex-col justify-between animate-sp-step-prev"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-headline text-title-lg text-[#1F1B17]">Menu do Lojista</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F3EE] text-[#1F1B17] sp-press"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <nav aria-label="Menu mobile" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = adminView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectNav(item.id)}
                      className={`w-full flex items-center justify-between min-h-[44px] px-3 rounded-md sp-press ${
                        isActive
                          ? 'bg-[#E01E26]/10 border border-[#E01E26]/30 text-[#1F1B17] font-headline text-label-lg'
                          : 'text-[#645D59] font-label text-label-lg'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`material-symbols-outlined ${isActive ? 'text-[#E01E26]' : ''}`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.id === 'orders' && newOrdersCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#E01E26] text-white font-headline text-label-sm tabular-nums">
                          {newOrdersCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleOpenStore}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md bg-[#F7F3EE] text-[#1F1B17] font-label text-label-md sp-press"
            >
              <span>Ver loja online</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                open_in_new
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Top Header */}
        <header className="bg-white border-b border-[#E5DDD5] px-4 lg:px-6 py-3 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu do painel"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#F7F3EE] border border-[#E5DDD5] text-[#1F1B17] shrink-0 sp-press"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                menu
              </span>
            </button>

            <h1 className="font-headline text-headline-md text-[#1F1B17] truncate">{title}</h1>

            <button
              type="button"
              onClick={() => updateStoreConfig({ isOpen: !storeConfig.isOpen })}
              title="Clique para alternar loja aberta/fechada"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EE] border border-[#E5DDD5] shrink-0 sp-press"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full inline-block ${
                  storeConfig.isOpen ? 'bg-[#22C55E] animate-pulse' : 'bg-[#E01E26]'
                }`}
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-[#1F1B17] whitespace-nowrap">
                {storeConfig.isOpen ? 'Loja aberta' : 'Loja fechada'}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {onSearchChange && (
              <form
                role="search"
                onSubmit={(e) => e.preventDefault()}
                className="hidden md:flex items-center w-64 xl:w-72 rounded-full bg-[#F7F3EE] border border-[#E5DDD5] px-3 min-h-[40px]"
              >
                <span
                  className="material-symbols-outlined text-[#645D59] mr-2 text-title-md"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchValue ?? ''}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label={searchPlaceholder}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent border-none text-[#1F1B17] placeholder-[#645D59] font-body text-body-sm focus:ring-0 p-0"
                />
              </form>
            )}

            <div className="flex items-center gap-2 pl-1">
              <div
                className="w-10 h-10 rounded-full bg-[#E01E26] text-white flex items-center justify-center font-headline text-label-lg shrink-0"
                aria-hidden="true"
              >
                RM
              </div>
              <div className="hidden xl:block">
                <span className="font-label text-label-md text-[#1F1B17] block">
                  Ricardo Martins
                </span>
                <span className="font-body text-label-sm text-[#645D59] block">Gerente</span>
              </div>
            </div>
          </div>
        </header>

        {/* Animated Content Transition */}
        <div key={adminView} className="flex-1 animate-sp-enter">
          {children}
        </div>
      </div>

      {/* Fixed Mobile Bottom Tab Bar */}
      <nav
        aria-label="Navegação rápida"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E5DDD5]"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 py-1">
          {[
            { id: 'dashboard' as AdminView, label: 'Painel', icon: 'dashboard' },
            { id: 'orders' as AdminView, label: 'Pedidos', icon: 'receipt_long' },
            { id: 'tables' as AdminView, label: 'Mesas', icon: 'table_restaurant' },
            { id: 'printer' as AdminView, label: 'Impressora', icon: 'print' },
          ].map((tab) => {
            const active = adminView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectNav(tab.id)}
                className={`flex flex-col items-center justify-center min-h-[48px] text-label-sm sp-press ${
                  active ? 'text-[#E01E26] font-headline' : 'text-[#645D59] font-label'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

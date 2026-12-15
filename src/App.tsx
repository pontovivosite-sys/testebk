/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AdminView, StoreView } from './types';
import { StoreHome } from './components/store/StoreHome';
import { StoreMenu } from './components/store/StoreMenu';
import { ItemDetailModal } from './components/store/ItemDetailModal';
import { MarmitaBuilder } from './components/store/MarmitaBuilder';
import { StoreCheckout } from './components/store/StoreCheckout';
import { StoreConfirmation } from './components/store/StoreConfirmation';
import { StoreClosedStates } from './components/store/StoreClosedStates';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminOrders } from './components/admin/AdminOrders';
import { AdminTables } from './components/admin/AdminTables';
import { AdminInventory } from './components/admin/AdminInventory';
import { AdminWhatsApp } from './components/admin/AdminWhatsApp';
import { AdminPayments } from './components/admin/AdminPayments';
import { AdminPrinter } from './components/admin/AdminPrinter';
import { AdminCustomization } from './components/admin/AdminCustomization';
import { OnboardingSystem } from './components/admin/OnboardingSystem';

const STORE_VIEWS: { id: StoreView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Cardápio' },
  { id: 'marmita', label: 'Marmita' },
  { id: 'checkout', label: 'Checkout' },
  { id: 'confirmation', label: 'Confirmação' },
  { id: 'states', label: 'Fechada/Esgotado' },
];

const ADMIN_VIEWS: { id: AdminView; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'orders', label: 'Pedidos' },
  { id: 'tables', label: 'Mesas' },
  { id: 'inventory', label: 'Estoque' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'payments', label: 'Pagamentos' },
  { id: 'printer', label: 'Impressora' },
  { id: 'customization', label: 'Personalização' },
];

const AppShell: React.FC = () => {
  const {
    mode,
    setMode,
    storeView,
    setStoreView,
    adminView,
    setAdminView,
    storeConfig,
    toggleStoreTheme,
    updateStoreConfig,
    cartCount,
  } = useApp();

  const renderStoreView = () => {
    switch (storeView) {
      case 'home':
        return <StoreHome />;
      case 'menu':
        return <StoreMenu />;
      case 'marmita':
        return <MarmitaBuilder />;
      case 'checkout':
        return <StoreCheckout />;
      case 'confirmation':
        return <StoreConfirmation />;
      case 'states':
        return <StoreClosedStates />;
      default:
        return <StoreHome />;
    }
  };

  const renderAdminView = () => {
    switch (adminView) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'orders':
        return <AdminOrders />;
      case 'tables':
        return <AdminTables />;
      case 'inventory':
        return <AdminInventory />;
      case 'whatsapp':
        return <AdminWhatsApp />;
      case 'payments':
        return <AdminPayments />;
      case 'printer':
        return <AdminPrinter />;
      case 'customization':
        return <AdminCustomization />;
      default:
        return <AdminDashboard />;
    }
  };

  const outerBg =
    mode === 'admin'
      ? 'bg-[#F7F3EE]'
      : mode === 'onboarding'
        ? 'bg-[#14100D]'
        : storeConfig.theme === 'dark'
          ? 'bg-[#0C0907]'
          : 'bg-[#F0E8DE]';

  return (
    <div className={`min-h-screen sp-theme-transition ${outerBg}`}>
      {/* Compact Workspace Navigation Bar (non-sticky so mobile viewports & bottom bars stay unobstructed) */}
      <nav
        aria-label="Alternar ambiente do protótipo"
        className="bg-[#1B1510] text-white border-b border-[#3A2D22] px-3 py-2"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="font-headline text-label-sm text-[#FFCC00] uppercase tracking-wider mr-1 hidden sm:inline whitespace-nowrap">
              SaborPro
            </span>
            <button
              type="button"
              onClick={() => setMode('store')}
              className={`min-h-[34px] px-3 rounded-lg font-headline text-label-md whitespace-nowrap sp-press transition-colors ${
                mode === 'store'
                  ? 'bg-[#FFCC00] text-[#14100D]'
                  : 'bg-[#2A2018] text-[#D7C4B3] hover:text-white'
              }`}
            >
              Loja do Cliente
            </button>
            <button
              type="button"
              onClick={() => setMode('admin')}
              className={`min-h-[34px] px-3 rounded-lg font-headline text-label-md whitespace-nowrap sp-press transition-colors ${
                mode === 'admin'
                  ? 'bg-[#E01E26] text-white'
                  : 'bg-[#2A2018] text-[#D7C4B3] hover:text-white'
              }`}
            >
              Painel do Lojista
            </button>
            <button
              type="button"
              onClick={() => setMode('onboarding')}
              className={`min-h-[34px] px-3 rounded-lg font-headline text-label-md whitespace-nowrap sp-press transition-colors ${
                mode === 'onboarding'
                  ? 'bg-[#22C55E] text-[#14100D]'
                  : 'bg-[#2A2018] text-[#D7C4B3] hover:text-white'
              }`}
            >
              Onboarding
            </button>
          </div>

          {/* Sub-view & Live Controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {mode === 'store' &&
              STORE_VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setStoreView(v.id)}
                  className={`min-h-[32px] px-2.5 rounded-md font-label text-label-sm whitespace-nowrap sp-press transition-colors ${
                    storeView === v.id
                      ? 'bg-white/15 text-[#FFCC00] border border-[#FFCC00]/50'
                      : 'text-[#C2B3A6] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {v.label}
                  {v.id === 'checkout' && cartCount > 0 ? ` (${cartCount})` : ''}
                </button>
              ))}

            {mode === 'admin' &&
              ADMIN_VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setAdminView(v.id)}
                  className={`min-h-[32px] px-2.5 rounded-md font-label text-label-sm whitespace-nowrap sp-press transition-colors lg:hidden ${
                    adminView === v.id
                      ? 'bg-[#E01E26]/25 text-white border border-[#E01E26]'
                      : 'text-[#C2B3A6] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {v.label}
                </button>
              ))}

            {mode === 'store' && (
              <>
                <span className="w-px h-4 bg-[#3A2D22] mx-1 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => toggleStoreTheme()}
                  className="min-h-[32px] px-2.5 rounded-md bg-[#2A2018] border border-[#4A3A2C] font-label text-label-sm text-[#F4ECE3] whitespace-nowrap sp-press flex items-center gap-1"
                  title="Alternar tema escuro e tema claro"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {storeConfig.theme === 'dark' ? 'light_mode' : 'dark_mode'}
                  </span>
                  <span>{storeConfig.theme === 'dark' ? 'Tema Claro' : 'Tema Escuro'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateStoreConfig({ isOpen: !storeConfig.isOpen })}
                  className={`min-h-[32px] px-2.5 rounded-md border font-label text-label-sm whitespace-nowrap sp-press flex items-center gap-1.5 ${
                    storeConfig.isOpen
                      ? 'bg-[#22C55E]/15 border-[#22C55E]/40 text-[#22C55E]'
                      : 'bg-[#E01E26]/20 border-[#E01E26]/50 text-[#FCA5A5]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      storeConfig.isOpen ? 'bg-[#22C55E]' : 'bg-[#E01E26]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{storeConfig.isOpen ? 'Aberta' : 'Fechada'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {mode === 'store' && (
        <div key={`store-${storeView}`} className="animate-sp-enter">
          {renderStoreView()}
        </div>
      )}
      {mode === 'admin' && renderAdminView()}
      {mode === 'onboarding' && <OnboardingSystem />}

      {/* Global Item Detail Bottom Sheet / Modal */}
      <ItemDetailModal />
    </div>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Erro inesperado ao renderizar.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#14100D] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#241A12] border border-[#4A3A2C] p-6 text-center space-y-4">
            <h1 className="font-headline text-xl text-[#FFCC00]">Algo deu errado</h1>
            <p className="text-sm text-[#D8C7B4]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-[#FFCC00] text-[#14100D] font-headline text-sm"
            >
              Recarregar aplicativo
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </AppErrorBoundary>
  );
}

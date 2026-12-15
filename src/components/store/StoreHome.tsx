import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { SmartImage } from '../ui/SmartImage';
import { getStoreThemeClasses } from './storeTheme';

export const StoreHome: React.FC = () => {
  const { storeConfig, setStoreView, setMode, setAdminView } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col justify-between pb-24 sp-theme-transition ${t.surface}`}
    >
      {/* Top Header */}
      <header
        className="px-4 pt-4 pb-2 flex items-center justify-between gap-3 animate-sp-enter"
        style={{ animationDelay: '0ms' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <SmartImage
            src={storeConfig.logoUrl}
            alt={`Logo ${storeConfig.name}`}
            priority
            className={`w-12 h-12 rounded-full object-cover border-2 shrink-0 ${t.primaryBorder}`}
          />
          <div className="min-w-0">
            <span className="font-headline text-title-lg block truncate">
              {storeConfig.name}
            </span>
            <span className={`font-body text-body-sm block truncate ${t.textMuted}`}>
              {storeConfig.tagline}
            </span>
          </div>
        </div>

        {/* Status Chip */}
        {storeConfig.isOpen ? (
          <div
            className={`inline-flex items-center gap-2 min-h-[36px] px-3 py-1 rounded-full border font-label text-label-md shrink-0 sp-theme-transition ${t.surfaceContainer}`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-success animate-pulse inline-block"
              aria-hidden="true"
            />
            <span>Aberto</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setStoreView('states')}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full bg-error text-on-error font-headline text-label-md shrink-0 sp-press"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              schedule
            </span>
            <span>Fechado</span>
          </button>
        )}
      </header>

      {/* Main Hero & Actions */}
      <main className="px-4 flex flex-col gap-4 flex-1 mt-2">
        {!storeConfig.isOpen && (
          <div
            className={`rounded-xl border p-3 flex items-center justify-between gap-3 animate-sp-enter ${t.surfaceContainer}`}
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-error shrink-0" aria-hidden="true">
                store_mall_directory
              </span>
              <p className={`font-body text-body-sm ${t.textMuted}`}>
                Loja fechada no momento. Abre hoje às 18:00.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStoreView('states')}
              className={`font-label text-label-md shrink-0 hover:underline ${t.primaryText}`}
            >
              Ver aviso
            </button>
          </div>
        )}

        {/* Hero Burger Card */}
        <section
          className={`relative rounded-2xl overflow-hidden border animate-sp-emphasis ${t.surfaceContainer}`}
          style={{ animationDelay: '50ms' }}
        >
          <div className="relative overflow-hidden">
            <SmartImage
              src={storeConfig.heroImageUrl}
              alt="Hambúrguer artesanal duplo na brasa com cheddar derretido e bacon"
              priority
              className="w-full h-72 sm:h-80 object-cover"
            />
            {/* Subtle floating culinary garnish badges (low-amplitude loop, paused with reduced-motion) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 w-9 h-9 rounded-full bg-[#14100D]/75 border border-[#FFCC00]/40 flex items-center justify-center text-[#FFCC00] animate-sp-float-a shadow-md"
            >
              <span className="material-symbols-outlined text-lg">local_fire_department</span>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#14100D]/75 border border-[#22C55E]/40 flex items-center justify-center text-[#22C55E] animate-sp-float-b shadow-md"
            >
              <span className="material-symbols-outlined text-lg">eco</span>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-2">
            <h1 className="font-display text-display-lg-mobile uppercase tracking-tight text-balance">
              SMASH NA BRASA QUENTINHO EM MINUTOS
            </h1>
            <p className={`font-body text-body-md text-pretty ${t.textMuted}`}>
              Hambúrgueres Artesanais • Combos • Porções • Marmitas • Açaí
            </p>
          </div>
        </section>

        {/* Primary & Secondary CTA Buttons */}
        <section
          className="grid grid-cols-1 gap-3 animate-sp-enter"
          style={{ animationDelay: '100ms' }}
        >
          <button
            type="button"
            onClick={() => setStoreView('menu')}
            className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-full font-headline text-label-lg sp-press hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 ${t.primaryBg} ${t.ringFocus}`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              restaurant_menu
            </span>
            <span>Ver cardápio</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setStoreView('marmita')}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-full border font-headline text-label-md sp-press focus-visible:outline-none focus-visible:ring-2 ${t.surfaceContainerHigh} ${t.ringFocus}`}
            >
              <span className={`material-symbols-outlined text-title-md ${t.primaryText}`} aria-hidden="true">
                bento
              </span>
              <span className="whitespace-nowrap">Montar marmita</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('admin');
                setAdminView('whatsapp');
              }}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-full border font-headline text-label-md sp-press focus-visible:outline-none focus-visible:ring-2 ${t.surfaceContainerHigh} ${t.ringFocus}`}
            >
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                chat
              </span>
              <span className="whitespace-nowrap">WhatsApp</span>
            </button>
          </div>
        </section>

        {/* Delivery & Pickup Info Cards */}
        <section
          className="grid grid-cols-2 gap-3 items-stretch animate-sp-enter"
          style={{ animationDelay: '150ms' }}
        >
          <article
            className={`h-full rounded-lg border p-3 flex flex-col justify-between gap-1 sp-theme-transition ${t.surfaceContainer}`}
          >
            <header className="flex items-center gap-2">
              <span className={`material-symbols-outlined ${t.primaryText}`} aria-hidden="true">
                two_wheeler
              </span>
              <h2 className="font-title text-title-md">Entrega</h2>
            </header>
            <div>
              <p className={`font-body text-body-sm tabular-nums ${t.textMuted}`}>
                {storeConfig.deliveryEta}
              </p>
              <p className={`font-price text-label-md tabular-nums mt-1 ${t.primaryText}`}>
                Taxa {formatBRL(storeConfig.deliveryFee)}
              </p>
            </div>
          </article>

          <article
            className={`h-full rounded-lg border p-3 flex flex-col justify-between gap-1 sp-theme-transition ${t.surfaceContainer}`}
          >
            <header className="flex items-center gap-2">
              <span className={`material-symbols-outlined ${t.primaryText}`} aria-hidden="true">
                storefront
              </span>
              <h2 className="font-title text-title-md">Retirada</h2>
            </header>
            <div>
              <p className={`font-body text-body-sm tabular-nums ${t.textMuted}`}>
                {storeConfig.pickupEta}
              </p>
              <p className="font-price text-label-md text-success tabular-nums mt-1">
                Grátis no balcão
              </p>
            </div>
          </article>
        </section>

        {/* Store Hours & Location */}
        <section
          className={`rounded-lg border p-3 flex items-center justify-between gap-3 animate-sp-enter ${t.surfaceContainer}`}
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className={`material-symbols-outlined shrink-0 ${t.textMuted}`} aria-hidden="true">
              schedule
            </span>
            <div className="min-w-0">
              <p className="font-title text-label-lg truncate">{storeConfig.hoursSummary}</p>
              <p className={`font-body text-body-sm truncate ${t.textMuted}`}>
                {storeConfig.address}
              </p>
            </div>
          </div>
          <span className={`font-label text-label-md tabular-nums shrink-0 ${t.primaryText}`}>
            Mín. R$ {storeConfig.minOrder}
          </span>
        </section>
      </main>

      {/* Fixed Bottom Action Bar (WhatsApp + Ligar) */}
      <nav
        aria-label="Contato rápido"
        className={`fixed bottom-0 left-0 right-0 z-30 border-t sp-theme-transition ${t.surfaceContainer}`}
      >
        <div className="max-w-md mx-auto px-4 py-3 grid grid-cols-2 gap-3">
          <a
            href={`https://wa.me/${storeConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-whatsapp text-on-whatsapp font-headline text-label-lg sp-press"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${storeConfig.phoneNumber}`}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full border font-headline text-label-lg sp-press ${t.surfaceContainerHigh}`}
          >
            <span className={`material-symbols-outlined text-title-lg ${t.primaryText}`} aria-hidden="true">
              call
            </span>
            <span>Ligar</span>
          </a>
        </div>
      </nav>
    </div>
  );
};

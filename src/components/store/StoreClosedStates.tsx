import React from 'react';
import { useApp } from '../../context/AppContext';
import { STITCH_IMAGES } from '../../data/initialData';
import { SmartImage } from '../ui/SmartImage';
import { getStoreThemeClasses } from './storeTheme';

export const StoreClosedStates: React.FC = () => {
  const { storeConfig, updateStoreConfig, setStoreView } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col pb-24 sp-theme-transition ${t.surface}`}
    >
      {/* Header with Closed Badge */}
      <header className={`px-4 pt-4 pb-3 border-b flex items-center justify-between gap-3 ${t.outline}`}>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStoreView('home')}
            aria-label="Voltar para a home"
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${t.surfaceContainer}`}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <SmartImage
            src={storeConfig.logoUrl}
            alt={storeConfig.name}
            className={`w-11 h-11 rounded-full object-cover border shrink-0 ${t.outline}`}
          />
          <div>
            <h1 className="font-headline text-title-md">{storeConfig.name}</h1>
            <p className={`font-body text-label-sm ${t.textMuted}`}>Abre hoje às 18:00</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 min-h-8 px-3 py-1 rounded-full bg-error text-on-error font-headline text-label-md shrink-0">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            schedule
          </span>
          <span>Fechado</span>
        </span>
      </header>

      <main className="px-4 pt-4 flex flex-col gap-6">
        {/* Store Closed Notice Card */}
        <section className={`rounded-xl border p-4 flex flex-col gap-3 animate-sp-enter ${t.surfaceContainer}`}>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-error text-headline-md shrink-0" aria-hidden="true">
              store_mall_directory
            </span>
            <div>
              <h2 className="font-headline text-title-lg">Loja fechada no momento</h2>
              <p className={`font-body text-body-sm mt-1 ${t.textMuted}`}>
                Nosso horário de atendimento é de segunda a domingo, das 18:00 às 23:30. Você pode consultar o cardápio e voltar no horário de abertura.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className={`w-full min-h-[48px] px-5 rounded-full border font-headline text-label-lg opacity-60 cursor-not-allowed ${t.surfaceContainerHigh} ${t.textMuted}`}
          >
            Pedidos indisponíveis • Abre às 18:00
          </button>

          <button
            type="button"
            onClick={() => {
              updateStoreConfig({ isOpen: true });
              setStoreView('menu');
            }}
            className={`w-full min-h-[44px] px-5 rounded-full font-headline text-label-md sp-press ${t.primaryBg}`}
          >
            Simular loja aberta no cardápio
          </button>
        </section>

        {/* Sold Out Item State */}
        <section className="flex flex-col gap-3 animate-sp-enter" style={{ animationDelay: '60ms' }}>
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md uppercase tracking-wide">
              Item esgotado
            </h2>
            <span className={`font-label text-label-sm ${t.textMuted}`}>Estado pausado</span>
          </div>

          <article className={`rounded-lg border p-3 flex items-stretch justify-between gap-3 ${t.surfaceContainer}`}>
            <div className="flex flex-col justify-between flex-1 min-w-0">
              <header className="flex flex-col gap-1">
                <h3 className={`font-headline text-title-lg ${t.textMuted}`}>
                  Costela BBQ Artesanal
                </h3>
                <p className={`font-body text-body-sm ${t.textMuted}`}>
                  Costela bovina desfiada 8h, barbecue rústico e cebola crispy.
                </p>
              </header>
              <footer className="mt-2 flex items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-error text-on-error font-headline text-label-sm">
                  Esgotado
                </span>
                <span className={`font-price text-body-md line-through tabular-nums ${t.textMuted}`}>
                  R$ 39,90
                </span>
              </footer>
            </div>
            <div className={`relative w-28 h-28 shrink-0 rounded-md overflow-hidden ${t.surfaceContainerHigh}`}>
              <SmartImage
                src={STITCH_IMAGES.costelaBbq}
                alt="Costela BBQ Artesanal esgotado"
                className="w-full h-full object-cover grayscale opacity-50"
              />
            </div>
          </article>
        </section>

        {/* Empty Search Result State */}
        <section
          className={`rounded-xl border p-4 flex flex-col items-center text-center gap-2 animate-sp-enter ${t.surfaceContainer}`}
          style={{ animationDelay: '120ms' }}
        >
          <span className={`material-symbols-outlined text-headline-lg ${t.textMuted}`} aria-hidden="true">
            search_off
          </span>
          <h2 className="font-headline text-title-md">
            Nenhum item encontrado para &ldquo;Pizza&rdquo;
          </h2>
          <p className={`font-body text-body-sm ${t.textMuted}`}>
            Tente buscar por hambúrguer, combo, batata ou açaí.
          </p>
        </section>
      </main>

      {/* Bottom Bar */}
      <nav
        aria-label="Contato rápido"
        className={`fixed bottom-0 left-0 right-0 z-30 border-t ${t.surfaceContainer}`}
      >
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <a
            href={`https://wa.me/${storeConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-whatsapp text-on-whatsapp font-headline text-label-lg sp-press"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chat
            </span>
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </nav>
    </div>
  );
};

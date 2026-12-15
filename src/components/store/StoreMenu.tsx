import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { MenuCategoryId, MenuItem } from '../../types';
import { AnimatedPrice } from '../ui/MotionPrimitives';
import { SmartImage } from '../ui/SmartImage';
import { getStoreThemeClasses } from './storeTheme';

const CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'artesanais', label: 'Artesanais' },
  { id: 'combos', label: 'Combos' },
  { id: 'porcoes', label: 'Porções' },
  { id: 'acai', label: 'Açaí' },
];

export const StoreMenu: React.FC = () => {
  const {
    storeConfig,
    menuItems,
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    openItemDetail,
    setStoreView,
  } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('artesanais');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [hoppedItemId, setHoppedItemId] = useState<string | null>(null);
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const [isFilteringSkeleton, setIsFilteringSkeleton] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const sectionRefs = useRef<Partial<Record<MenuCategoryId, HTMLElement | null>>>({});
  const isManualScrollRef = useRef(false);

  // Count how many units of each item are in cart
  const cartQtyByItemId = useMemo(() => {
    const map: Record<string, number> = {};
    cart.forEach((c) => {
      map[c.itemId] = (map[c.itemId] || 0) + c.quantity;
    });
    return map;
  }, [cart]);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return menuItems;
    return menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q),
    );
  }, [menuItems, searchQuery]);

  // Group by category
  const groupedSections = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredItems.filter((item) => item.category === cat.id),
    })).filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  // Brief realistic skeleton shimmer when typing search
  useEffect(() => {
    if (!searchQuery) {
      setIsFilteringSkeleton(false);
      return;
    }
    setIsFilteringSkeleton(true);
    const timer = window.setTimeout(() => setIsFilteringSkeleton(false), 180);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  // Scrollspy via IntersectionObserver
  useEffect(() => {
    if (searchQuery.trim()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-cat-id') as MenuCategoryId | null;
          if (id) setActiveCategory(id);
        }
      },
      { rootMargin: '-140px 0px -55% 0px', threshold: 0.1 },
    );

    CATEGORIES.forEach((c) => {
      const el = sectionRefs.current[c.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [searchQuery, groupedSections.length]);

  // Card entrance observer (once per card)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-card-id');
            if (id) {
              setVisibleCards((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.08 },
    );

    document.querySelectorAll('[data-card-id]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [groupedSections]);

  const handleCategoryClick = (catId: MenuCategoryId) => {
    setActiveCategory(catId);
    setSearchQuery('');
    const target = sectionRefs.current[catId];
    if (target) {
      isManualScrollRef.current = true;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        isManualScrollRef.current = false;
      }, 600);
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    if (!storeConfig.isOpen || item.status === 'paused' || item.stock <= 0) return;

    addToCart(item, [], undefined, 1);
    setHoppedItemId(item.id);
    window.setTimeout(() => setHoppedItemId((curr) => (curr === item.id ? null : curr)), 420);

    setToastMsg(`${item.name} adicionado`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2000);
  };

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col pb-28 sp-theme-transition ${t.surface}`}
    >
      {/* Sticky Header & Search & Category Pills */}
      <header
        className={`sticky top-0 z-20 border-b pt-3 pb-3 flex flex-col gap-3 sp-theme-transition ${t.surface} ${t.outline}`}
      >
        <div className="px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setStoreView('home')}
              aria-label="Voltar para a home da loja"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border shrink-0 sp-press ${t.surfaceContainer}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <SmartImage
              src={storeConfig.logoUrl}
              alt={`Logo ${storeConfig.name}`}
              priority
              className={`w-10 h-10 rounded-full object-cover border shrink-0 ${t.primaryBorder}`}
            />
            <div className="min-w-0">
              <h1 className="font-headline text-title-md truncate">{storeConfig.name}</h1>
              <p className={`font-body text-label-sm tabular-nums truncate ${t.textMuted}`}>
                Entrega {storeConfig.deliveryEta} • Taxa {formatBRL(storeConfig.deliveryFee)}
              </p>
            </div>
          </div>

          {storeConfig.isOpen ? (
            <div
              className={`inline-flex items-center gap-1.5 min-h-[32px] px-3 py-1 rounded-full border font-label text-label-md shrink-0 ${t.surfaceContainer}`}
            >
              <span
                className="w-2 h-2 rounded-full bg-success animate-pulse inline-block"
                aria-hidden="true"
              />
              <span>Aberto</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setStoreView('states')}
              className="inline-flex items-center gap-1 min-h-[32px] px-3 py-1 rounded-full bg-error text-on-error font-headline text-label-sm shrink-0"
            >
              <span>Fechado</span>
            </button>
          )}
        </div>

        {/* Searchbar */}
        <div className="px-4">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className={`relative flex items-center w-full rounded-full border px-4 min-h-[44px] ${t.input}`}
          >
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Buscar no cardápio"
              placeholder="Buscar lanche, combo ou bebida..."
              className="w-full bg-transparent border-none font-body text-body-md focus:ring-0 p-0 pr-2"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${t.textMuted}`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            ) : (
              <span
                className={`material-symbols-outlined inline-flex items-center justify-center w-8 h-8 ${t.primaryText}`}
                aria-hidden="true"
              >
                search
              </span>
            )}
          </form>
        </div>

        {/* Scrollable Category Pills */}
        <nav
          aria-label="Categorias do cardápio"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id && !searchQuery;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryClick(cat.id)}
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-label-md whitespace-nowrap shrink-0 sp-press transition-all duration-200 ${
                  isActive ? t.pillActive : t.pillInactive
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setStoreView('marmita')}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full text-label-md whitespace-nowrap shrink-0 sp-press ${t.pillInactive}`}
          >
            <span className={`material-symbols-outlined text-body-md ${t.primaryText}`} aria-hidden="true">
              bento
            </span>
            <span>Marmitas</span>
          </button>
        </nav>
      </header>

      {/* Menu Sections */}
      <main className="px-4 pt-4 flex flex-col gap-6 flex-1">
        {/* Store Closed Warning */}
        {!storeConfig.isOpen && (
          <section className={`rounded-xl border p-4 flex flex-col gap-3 ${t.surfaceContainer}`}>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-error text-headline-md shrink-0" aria-hidden="true">
                store_mall_directory
              </span>
              <div>
                <h2 className="font-headline text-title-lg">Loja fechada no momento</h2>
                <p className={`font-body text-body-sm mt-1 ${t.textMuted}`}>
                  Nosso horário de atendimento é {storeConfig.hoursRange}. Você pode consultar o cardápio e voltar no horário de abertura.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Marmita Banner Shortcut */}
        {!searchQuery && (
          <button
            type="button"
            onClick={() => setStoreView('marmita')}
            className={`w-full text-left rounded-lg border p-3.5 flex items-center justify-between gap-3 sp-press ${t.surfaceContainerHigh}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${t.primaryBg}`}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  bento
                </span>
              </div>
              <div>
                <p className="font-headline text-title-md">Monte sua Marmita na Brasa</p>
                <p className={`font-body text-body-sm ${t.textMuted}`}>
                  Escolha tamanho, base, proteína e até 3 acompanhamentos
                </p>
              </div>
            </div>
            <span className={`material-symbols-outlined ${t.primaryText}`} aria-hidden="true">
              chevron_right
            </span>
          </button>
        )}

        {isFilteringSkeleton ? (
          <div className="flex flex-col gap-3" aria-busy="true" aria-label="Carregando itens">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`rounded-lg border p-4 h-36 flex justify-between gap-3 sp-skeleton ${t.surfaceContainer}`}
              >
                <div className="flex-1 flex flex-col gap-2">
                  <div className={`h-5 w-40 rounded ${t.surfaceContainerHigh}`} />
                  <div className={`h-4 w-full rounded ${t.surfaceContainerHigh}`} />
                  <div className={`h-5 w-20 rounded mt-auto ${t.surfaceContainerHigh}`} />
                </div>
                <div className={`w-28 h-28 rounded-md shrink-0 ${t.surfaceContainerHigh}`} />
              </div>
            ))}
          </div>
        ) : groupedSections.length === 0 ? (
          <section
            className={`rounded-xl border p-6 flex flex-col items-center text-center gap-2 animate-sp-enter ${t.surfaceContainer}`}
          >
            <span className={`material-symbols-outlined text-headline-lg ${t.textMuted}`} aria-hidden="true">
              search_off
            </span>
            <h2 className="font-headline text-title-md">
              Nenhum item encontrado para &ldquo;{searchQuery}&rdquo;
            </h2>
            <p className={`font-body text-body-sm ${t.textMuted}`}>
              Tente buscar por hambúrguer, combo, batata ou açaí.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className={`mt-2 min-h-[44px] px-5 rounded-full font-headline text-label-md sp-press ${t.primaryBg}`}
            >
              Limpar busca
            </button>
          </section>
        ) : (
          groupedSections.map((section) => (
            <section
              key={section.id}
              id={`sec-${section.id}`}
              data-cat-id={section.id}
              ref={(el) => {
                sectionRefs.current[section.id] = el;
              }}
              className="flex flex-col gap-3 scroll-mt-44"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h2 className="font-headline text-headline-md uppercase tracking-wide">
                    {section.label}
                  </h2>
                  {section.id === 'combos' && (
                    <p className={`font-body text-body-sm mt-0.5 ${t.textMuted}`}>
                      Toque no combo para escolher bebidas e adicionar acréscimos.
                    </p>
                  )}
                </div>
                <span className={`font-label text-label-md ${t.textMuted}`}>
                  {section.items.length} {section.items.length === 1 ? 'opção' : 'opções'}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {section.items.map((item, idx) => {
                  const qtyInCart = cartQtyByItemId[item.id] || 0;
                  const isPaused = item.status === 'paused' || item.stock <= 0;
                  const isVisible = visibleCards[item.id] ?? true;
                  const isHopping = hoppedItemId === item.id;

                  return (
                    <article
                      key={item.id}
                      data-card-id={item.id}
                      onClick={() => {
                        if (!isPaused) openItemDetail(item);
                      }}
                      style={{
                        animationDelay: `${Math.min(idx, 5) * 45}ms`,
                      }}
                      className={`rounded-lg border p-3 flex items-stretch justify-between gap-3 sp-theme-transition ${
                        isPaused ? 'cursor-not-allowed' : 'cursor-pointer hover:brightness-[1.03]'
                      } ${isVisible ? 'animate-sp-enter' : 'opacity-0'} ${t.surfaceContainer}`}
                    >
                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <header className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3
                              className={`font-headline text-title-lg ${
                                isPaused ? t.textMuted : ''
                              }`}
                            >
                              {item.name}
                            </h3>
                            {qtyInCart > 0 && !isPaused && (
                              <span
                                key={qtyInCart}
                                className={`inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full font-headline text-label-md tabular-nums animate-sp-pop ${t.primaryBg}`}
                              >
                                {qtyInCart}
                              </span>
                            )}
                          </div>
                          <p className={`font-body text-body-sm line-clamp-2 ${t.textMuted}`}>
                            {item.description}
                          </p>
                        </header>

                        <footer className="mt-2 flex items-center gap-2">
                          {isPaused ? (
                            <>
                              <span className="px-3 py-0.5 rounded-full bg-error text-on-error font-headline text-label-sm">
                                Esgotado
                              </span>
                              <span className={`font-price text-body-md line-through tabular-nums ${t.textMuted}`}>
                                {formatBRL(item.price)}
                              </span>
                            </>
                          ) : (
                            <span className={`font-price text-price-md tabular-nums ${t.primaryText}`}>
                              {formatBRL(item.price)}
                            </span>
                          )}
                        </footer>
                      </div>

                      <div
                        className={`relative w-28 h-28 shrink-0 rounded-md overflow-hidden ${t.surfaceContainerHigh}`}
                      >
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            isPaused ? 'grayscale opacity-50' : ''
                          } ${isHopping ? 'animate-sp-img-hop' : ''}`}
                        />
                        {!isPaused && (
                          <button
                            type="button"
                            disabled={!storeConfig.isOpen}
                            onClick={(e) => handleQuickAdd(e, item)}
                            aria-label={`Adicionar ${item.name}`}
                            className={`absolute bottom-1 right-1 inline-flex items-center justify-center w-11 h-11 rounded shadow-md sp-press disabled:opacity-40 ${t.primaryBg}`}
                          >
                            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                              add
                            </span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </main>

      {/* Toast Confirmation */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-success text-on-success font-label text-label-md shadow-lg flex items-center gap-2 whitespace-nowrap transition-all duration-200 ${
          toastMsg
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          check_circle
        </span>
        <span>{toastMsg || 'Item adicionado ao pedido'}</span>
      </div>

      {/* Fixed Bottom Cart Summary Bar */}
      <aside
        aria-label="Resumo do pedido"
        aria-live="polite"
        className={`fixed bottom-0 left-0 right-0 z-30 border-t transition-transform duration-200 sp-theme-transition ${
          cartCount > 0 ? 'translate-y-0' : 'translate-y-full'
        } ${t.surfaceContainer}`}
      >
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className={`font-label text-label-md tabular-nums ${t.textMuted}`}>
              {cartCount} {cartCount === 1 ? 'item no pedido' : 'itens no pedido'}
            </span>
            <AnimatedPrice
              value={cartSubtotal}
              className={`font-price text-price-md ${t.primaryText}`}
            />
          </div>

          <button
            type="button"
            onClick={() => setStoreView('checkout')}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2 rounded-full font-headline text-label-lg sp-press hover:brightness-95 ${t.primaryBg}`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span>Ver pedido</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

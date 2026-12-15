import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL } from '../../data/initialData';
import { AddonOption } from '../../types';
import { AnimatedPrice, useModalFocusTrap } from '../ui/MotionPrimitives';
import { SmartImage } from '../ui/SmartImage';
import { getStoreThemeClasses } from './storeTheme';

export const ItemDetailModal: React.FC = () => {
  const {
    selectedDetailItem,
    closeItemDetail,
    addToCart,
    storeConfig,
    setStoreView,
  } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'bacon-extra',
    'cheddar-extra',
  ]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [isClosing, setIsClosing] = useState(false);
  const [dragY, setDragY] = useState(0);
  const dragStartY = useRef<number | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (selectedDetailItem) {
      setIsClosing(false);
      setDragY(0);
      setQty(1);
      setNote('');
      if (selectedDetailItem.id === 'braseiro-duplo-bacon') {
        setSelectedAddons(['bacon-extra', 'cheddar-extra']);
      } else {
        setSelectedAddons([]);
      }
    }
  }, [selectedDetailItem]);

  const handleAnimatedClose = () => {
    setIsClosing(true);
    window.setTimeout(() => {
      closeItemDetail();
      setIsClosing(false);
      setDragY(0);
    }, 200);
  };

  useModalFocusTrap(Boolean(selectedDetailItem), sheetRef, handleAnimatedClose);

  if (!selectedDetailItem) return null;

  const addonsList: AddonOption[] = selectedDetailItem.addons || [];
  const chosenAddons = addonsList.filter((a) => selectedAddons.includes(a.id));
  const addonsTotal = chosenAddons.reduce((acc, a) => acc + a.price, 0);
  const total = (selectedDetailItem.price + addonsTotal) * qty;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (dragStartY.current === null) return;
    const delta = e.touches[0].clientY - dragStartY.current;
    if (delta > 0) setDragY(delta);
  };

  const handleTouchEnd = () => {
    if (dragY > 95) {
      handleAnimatedClose();
    } else {
      setDragY(0);
    }
    dragStartY.current = null;
  };

  const handleAddAndGo = () => {
    addToCart(selectedDetailItem, chosenAddons, note.trim() || undefined, qty);
    setIsClosing(true);
    window.setTimeout(() => {
      closeItemDetail();
      setIsClosing(false);
      setStoreView('checkout');
    }, 180);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-[2px] transition-opacity duration-200 ${
        isClosing ? 'opacity-0' : 'opacity-100 animate-sp-fade'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleAnimatedClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-item-title"
    >
      <div
        ref={sheetRef}
        tabIndex={-1}
        style={{
          transform: dragY > 0 ? `translateY(${dragY}px)` : undefined,
          transition: dragY > 0 ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-in',
        }}
        className={`w-full max-w-md max-h-[92vh] sm:max-h-[88vh] rounded-t-2xl sm:rounded-2xl border overflow-hidden flex flex-col shadow-2xl ${
          isClosing ? 'translate-y-8 opacity-0' : 'animate-sp-sheet sm:animate-sp-modal'
        } ${t.surfaceContainer}`}
      >
        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 pb-24">
          {/* Drag Handle & Hero Photo */}
          <div
            className="relative"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <SmartImage
              src={selectedDetailItem.image}
              alt={selectedDetailItem.name}
              priority
              className="w-full h-56 sm:h-64 object-cover"
            />
            <div
              className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/60 sm:hidden"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={handleAnimatedClose}
              aria-label="Fechar detalhe do item"
              className={`absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${
                t.isDark
                  ? 'bg-[#14100D]/90 border-[#4A3A2C] text-white'
                  : 'bg-white/95 border-[#E5DDD5] text-[#1F1B17]'
              }`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Item Details */}
          <div className="px-4 pt-4 flex flex-col gap-6">
            <section className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="detail-item-title"
                  className="font-headline text-headline-lg-mobile text-balance"
                >
                  {selectedDetailItem.name}
                </h2>
                <span className={`font-price text-price-lg tabular-nums shrink-0 ${t.primaryText}`}>
                  {formatBRL(selectedDetailItem.price)}
                </span>
              </div>
              <p className={`font-body text-body-md text-pretty ${t.textMuted}`}>
                {selectedDetailItem.description}
              </p>
            </section>

            {/* Addons Section */}
            {addonsList.length > 0 && (
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-headline text-title-lg uppercase tracking-wide">
                      Turbine com adicionais
                    </h3>
                    <p className={`font-body text-body-sm ${t.textMuted}`}>
                      Escolha quantos quiser
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full border font-label text-label-sm ${t.surfaceContainerHigh} ${t.textMuted}`}
                  >
                    Opcional
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {addonsList.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between gap-3 p-3 rounded-lg border cursor-pointer min-h-[52px] sp-press ${
                          checked ? `${t.surfaceContainerHigh} ${t.primaryBorder}` : t.inputInner
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className={`w-5 h-5 rounded-sm ${
                              t.isDark
                                ? 'bg-[#241A12] border-[#4A3A2C] text-[#FFCC00] focus:ring-[#FFCC00]'
                                : 'bg-white border-[#E5DDD5] text-[#E01E26] focus:ring-[#E01E26]'
                            }`}
                          />
                          <span className="font-body text-body-md">{addon.name}</span>
                        </div>
                        <span className={`font-price text-label-lg tabular-nums ${t.primaryText}`}>
                          + {formatBRL(addon.price)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Observation Field */}
            <section className="flex flex-col gap-2 pb-4">
              <label htmlFor="item-note" className="font-headline text-title-md">
                Alguma observação?
              </label>
              <textarea
                id="item-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex.: Tirar cebola, ponto da carne bem passado..."
                className={`w-full rounded-lg border p-3 font-body text-body-md ${t.inputInner}`}
              />
            </section>
          </div>
        </div>

        {/* Bottom Quantity + Add Button Bar */}
        <div className={`border-t px-4 py-3 flex items-center justify-between gap-3 ${t.surfaceContainer}`}>
          <div className={`inline-flex items-center gap-2 rounded-full border p-1 ${t.inputInner}`}>
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full sp-press ${t.surfaceContainerHigh}`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="font-headline text-title-md px-2 tabular-nums min-w-[24px] text-center">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full sp-press ${t.surfaceContainerHigh}`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add
              </span>
            </button>
          </div>

          <button
            type="button"
            disabled={!storeConfig.isOpen || selectedDetailItem.status === 'paused'}
            onClick={handleAddAndGo}
            className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-full font-headline text-label-lg tabular-nums sp-press disabled:opacity-50 ${t.primaryBg}`}
          >
            <span>Adicionar •</span>
            <AnimatedPrice value={total} />
          </button>
        </div>
      </div>
    </div>
  );
};

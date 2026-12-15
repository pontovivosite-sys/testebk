import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  formatBRL,
  MARMITA_BASES,
  MARMITA_PROTEINS,
  MARMITA_SIDES,
  MARMITA_SIZES,
} from '../../data/initialData';
import { AnimatedPrice } from '../ui/MotionPrimitives';
import { getStoreThemeClasses } from './storeTheme';

const STEPS = [
  { id: 0, title: 'Tamanho' },
  { id: 1, title: 'Base' },
  { id: 2, title: 'Proteína' },
  { id: 3, title: 'Acompanhamentos' },
];

const MAX_SIDES = 3;

export const MarmitaBuilder: React.FC = () => {
  const { storeConfig, addToCart, setStoreView } = useApp();
  const t = getStoreThemeClasses(storeConfig.theme);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [sizeId, setSizeId] = useState('M');
  const [baseId, setBaseId] = useState('branco-carioca');
  const [proteinId, setProteinId] = useState('contra-file');
  const [sides, setSides] = useState<string[]>(['batata-frita', 'farofa-bacon']);
  const [note, setNote] = useState('');
  const [limitShakeId, setLimitShakeId] = useState<string | null>(null);
  const [limitWarning, setLimitWarning] = useState(false);

  const selectedSize = MARMITA_SIZES.find((s) => s.id === sizeId) || MARMITA_SIZES[1];
  const selectedBase = MARMITA_BASES.find((b) => b.id === baseId) || MARMITA_BASES[0];
  const selectedProtein = MARMITA_PROTEINS.find((p) => p.id === proteinId) || MARMITA_PROTEINS[0];

  const total = selectedSize.price + selectedProtein.extra;

  const goToStep = (nextStep: number) => {
    setDirection(nextStep >= step ? 'next' : 'prev');
    setStep(nextStep);
  };

  const toggleSide = (id: string) => {
    if (sides.includes(id)) {
      setSides((prev) => prev.filter((x) => x !== id));
      setLimitWarning(false);
      return;
    }
    if (sides.length >= MAX_SIDES) {
      setLimitShakeId(id);
      setLimitWarning(true);
      window.setTimeout(() => setLimitShakeId(null), 450);
      return;
    }
    setSides((prev) => [...prev, id]);
    setLimitWarning(false);
  };

  const handleFinish = () => {
    const sideNames = MARMITA_SIDES.filter((s) => sides.includes(s.id)).map((s) => s.name);
    const summary = `${selectedSize.name} • ${selectedBase.name} • ${selectedProtein.name}${
      sideNames.length > 0 ? ` • ${sideNames.join(', ')}` : ''
    }`;

    addToCart(
      {
        id: 'marmita-personalizada',
        name: `Marmita ${selectedSize.id} — ${selectedProtein.name}`,
        price: total,
      },
      [],
      note.trim() || undefined,
      1,
      summary,
    );
    setStoreView('checkout');
  };

  const animClass = direction === 'next' ? 'animate-sp-step-next' : 'animate-sp-step-prev';

  return (
    <div
      className={`min-h-screen max-w-md mx-auto flex flex-col pb-28 sp-theme-transition ${t.surface}`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-20 border-b px-4 py-3 flex flex-col gap-3 sp-theme-transition ${t.surface} ${t.outline}`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => (step > 0 ? goToStep(step - 1) : setStoreView('menu'))}
              aria-label={step > 0 ? 'Etapa anterior' : 'Voltar ao cardápio'}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border sp-press ${t.surfaceContainer}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div>
              <h1 className="font-headline text-headline-md">Monte sua Marmita</h1>
              <p className={`font-body text-body-sm tabular-nums ${t.textMuted}`}>
                Etapa {step + 1} de {STEPS.length} • {STEPS[step].title}
              </p>
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full border font-mono text-mono-md tabular-nums ${t.surfaceContainer} ${t.primaryText}`}
          >
            {step + 1}/{STEPS.length}
          </span>
        </div>

        {/* Animated Progress Dots */}
        <div className="grid grid-cols-4 gap-2" aria-label="Progresso da montagem">
          {STEPS.map((s, idx) => {
            const done = idx < step;
            const current = idx === step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToStep(idx)}
                aria-label={`Ir para etapa ${idx + 1}: ${s.title}`}
                className="flex flex-col gap-1 text-left group min-h-[24px] justify-center"
              >
                <div
                  className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                    done
                      ? 'bg-success'
                      : current
                        ? t.isDark
                          ? 'bg-[#FFCC00]'
                          : 'bg-[#E01E26]'
                        : t.isDark
                          ? 'bg-[#4A3A2C]'
                          : 'bg-[#E5DDD5]'
                  }`}
                />
                <span
                  className={`font-label text-label-sm truncate ${
                    current ? t.primaryText : t.textMuted
                  }`}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Step Content */}
      <main className="px-4 pt-5 flex-1 overflow-x-hidden">
        <div key={step} className={`flex flex-col gap-3 ${animClass}`}>
          {step === 0 && (
            <>
              <div>
                <h2 className="font-headline text-title-lg">Escolha o tamanho</h2>
                <p className={`font-body text-body-sm ${t.textMuted}`}>Selecione 1 opção</p>
              </div>
              {MARMITA_SIZES.map((s) => {
                const selected = sizeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSizeId(s.id)}
                    className={`w-full text-left rounded-lg border p-4 flex items-center justify-between gap-3 sp-press ${
                      selected
                        ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                        : t.surfaceContainer
                    }`}
                  >
                    <div>
                      <p className="font-headline text-title-md">{s.name}</p>
                      <p className={`font-body text-body-sm mt-0.5 ${t.textMuted}`}>{s.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`font-price text-price-md tabular-nums ${t.primaryText}`}>
                        {formatBRL(s.price)}
                      </span>
                      {selected && (
                        <span
                          className={`material-symbols-outlined animate-sp-pop ${t.primaryText}`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <h2 className="font-headline text-title-lg">Base de arroz & feijão</h2>
                <p className={`font-body text-body-sm ${t.textMuted}`}>Selecione 1 opção</p>
              </div>
              {MARMITA_BASES.map((b) => {
                const selected = baseId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setBaseId(b.id)}
                    className={`w-full text-left rounded-lg border p-4 flex items-center justify-between gap-3 sp-press ${
                      selected
                        ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                        : t.surfaceContainer
                    }`}
                  >
                    <div>
                      <p className="font-headline text-title-md">{b.name}</p>
                      <p className={`font-body text-body-sm mt-0.5 ${t.textMuted}`}>{b.desc}</p>
                    </div>
                    {selected && (
                      <span
                        className={`material-symbols-outlined animate-sp-pop shrink-0 ${t.primaryText}`}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h2 className="font-headline text-title-lg">Proteína principal na brasa</h2>
                <p className={`font-body text-body-sm ${t.textMuted}`}>Selecione 1 opção</p>
              </div>
              {MARMITA_PROTEINS.map((p) => {
                const selected = proteinId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setProteinId(p.id)}
                    className={`w-full text-left rounded-lg border p-4 flex items-center justify-between gap-3 sp-press ${
                      selected
                        ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                        : t.surfaceContainer
                    }`}
                  >
                    <div>
                      <p className="font-headline text-title-md">{p.name}</p>
                      <p className={`font-body text-body-sm mt-0.5 ${t.textMuted}`}>{p.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-price text-label-lg tabular-nums ${
                          p.extra > 0 ? t.primaryText : 'text-success'
                        }`}
                      >
                        {p.extra > 0 ? `+ ${formatBRL(p.extra)}` : 'Incluso'}
                      </span>
                      {selected && (
                        <span
                          className={`material-symbols-outlined animate-sp-pop ${t.primaryText}`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </>
          )}

          {step === 3 && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline text-title-lg">Acompanhamentos</h2>
                  <p className={`font-body text-body-sm ${t.textMuted}`}>
                    Escolha até {MAX_SIDES} opções
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full font-headline text-label-sm tabular-nums ${
                    sides.length >= MAX_SIDES ? t.primaryBg : t.surfaceContainerHigh
                  }`}
                >
                  {sides.length}/{MAX_SIDES}
                </span>
              </div>

              {limitWarning && (
                <div
                  role="alert"
                  className="rounded-lg bg-error text-on-error px-3 py-2 font-label text-label-md flex items-center gap-2 animate-sp-enter"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    info
                  </span>
                  <span>Limite de {MAX_SIDES} acompanhamentos atingido. Desmarque um para trocar.</span>
                </div>
              )}

              <div className="flex flex-col gap-2">
                {MARMITA_SIDES.map((s) => {
                  const selected = sides.includes(s.id);
                  const shaking = limitShakeId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleSide(s.id)}
                      className={`w-full text-left rounded-lg border p-3.5 min-h-[52px] flex items-center justify-between gap-3 sp-press ${
                        shaking ? 'animate-sp-shake border-error' : ''
                      } ${
                        selected
                          ? `${t.surfaceContainerHigh} border-2 ${t.primaryBorder}`
                          : t.surfaceContainer
                      }`}
                    >
                      <span className="font-body text-body-md">{s.name}</span>
                      {selected ? (
                        <span
                          className={`material-symbols-outlined animate-sp-pop ${t.primaryText}`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                      ) : (
                        <span
                          className={`material-symbols-outlined opacity-40 ${t.textMuted}`}
                          aria-hidden="true"
                        >
                          radio_button_unchecked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <label htmlFor="marmita-note" className="font-headline text-title-md">
                  Observação da marmita (opcional)
                </label>
                <textarea
                  id="marmita-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ex.: Feijão separado, ponto da carne ao ponto..."
                  className={`w-full rounded-lg border p-3 font-body text-body-md ${t.input}`}
                />
              </div>
            </>
          )}
        </div>
      </main>

      {/* Always Visible Sticky Footer */}
      <aside
        aria-label="Resumo da marmita"
        className={`fixed bottom-0 left-0 right-0 z-30 border-t sp-theme-transition ${t.surfaceContainer}`}
      >
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className={`font-label text-label-sm ${t.textMuted}`}>Total da marmita</span>
            <AnimatedPrice value={total} className={`font-price text-price-md ${t.primaryText}`} />
          </div>

          <div className="flex items-center gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className={`min-h-[48px] px-4 rounded-full border font-label text-label-md sp-press ${t.surfaceContainerHigh}`}
              >
                Voltar
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => goToStep(step + 1)}
                className={`min-h-[48px] px-6 rounded-full font-headline text-label-lg inline-flex items-center gap-1.5 sp-press ${t.primaryBg}`}
              >
                <span>Avançar</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!storeConfig.isOpen}
                onClick={handleFinish}
                className={`min-h-[48px] px-5 rounded-full font-headline text-label-lg inline-flex items-center gap-1.5 sp-press disabled:opacity-50 ${t.primaryBg}`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check
                </span>
                <span>Adicionar ao pedido</span>
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};

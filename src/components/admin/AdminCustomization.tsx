import React from 'react';
import { useApp } from '../../context/AppContext';
import { STITCH_IMAGES } from '../../data/initialData';
import { SmartImage } from '../ui/SmartImage';
import { AdminLayout } from './AdminLayout';

export const AdminCustomization: React.FC = () => {
  const { storeConfig, updateStoreConfig, toggleStoreTheme, setMode } = useApp();
  const isDark = storeConfig.theme === 'dark';

  return (
    <AdminLayout title="Personalização da Loja">
      <main className="p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form (6 cols) */}
        <section className="lg:col-span-6 rounded-lg bg-white border border-[#E5DDD5] p-6 flex flex-col gap-5">
          <div>
            <h2 className="font-headline text-title-lg text-[#1F1B17]">
              Identidade visual da sua loja
            </h2>
            <p className="font-body text-body-sm text-[#645D59]">
              Troque nome, horário e tema em segundos. A prévia ao lado e a loja online atualizam na hora.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="store-name-input"
                className="font-label text-label-md text-[#645D59]"
              >
                Nome da loja
              </label>
              <input
                id="store-name-input"
                type="text"
                value={storeConfig.name}
                onChange={(e) => updateStoreConfig({ name: e.target.value })}
                className="w-full min-h-[48px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md text-[#1F1B17]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="store-hours-input"
                className="font-label text-label-md text-[#645D59]"
              >
                Horário de funcionamento
              </label>
              <input
                id="store-hours-input"
                type="text"
                value={storeConfig.hoursRange}
                onChange={(e) => updateStoreConfig({ hoursRange: e.target.value })}
                className="w-full min-h-[48px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md text-[#1F1B17]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-[#645D59]">
                Tema do cardápio
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-pressed={isDark}
                  onClick={() => toggleStoreTheme('dark')}
                  className={`min-h-[48px] px-3 rounded-lg bg-[#14100D] text-white text-label-md flex items-center justify-center gap-2 sp-press transition-all ${
                    isDark
                      ? 'border-2 border-[#E01E26] font-headline shadow-sm'
                      : 'border border-[#4A3A2C] font-label opacity-80'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-[#FFCC00] inline-block" />
                  <span>Escuro (Amarelo)</span>
                </button>
                <button
                  type="button"
                  aria-pressed={!isDark}
                  onClick={() => toggleStoreTheme('light')}
                  className={`min-h-[48px] px-3 rounded-lg bg-[#FFF8F0] text-[#1F1B17] text-label-md flex items-center justify-center gap-2 sp-press transition-all ${
                    !isDark
                      ? 'border-2 border-[#E01E26] font-headline shadow-sm'
                      : 'border border-[#E5DDD5] font-label opacity-80'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-[#E01E26] inline-block" />
                  <span>Claro (Vermelho)</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5DDD5] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMode('onboarding')}
              className="w-full min-h-[48px] px-6 rounded-full bg-[#E01E26] text-white font-headline text-label-lg flex items-center justify-center gap-2 sp-press"
            >
              <span>Publicar sistema da loja</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                rocket_launch
              </span>
            </button>
          </div>
        </section>

        {/* Right Live Phone Preview (6 cols) */}
        <section className="lg:col-span-6 flex flex-col items-center gap-3">
          <span className="font-label text-label-md text-[#645D59]">
            Prévia ao vivo no celular
          </span>

          <div
            className={`w-80 rounded-2xl border-4 border-[#1F1B17] p-4 shadow-lg flex flex-col gap-3 sp-theme-transition ${
              isDark ? 'bg-[#14100D] text-white' : 'bg-[#FFF8F0] text-[#1F1B17]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <SmartImage
                  src={storeConfig.logoUrl}
                  alt="Logo prévia"
                  className={`w-10 h-10 rounded-full object-cover border shrink-0 ${
                    isDark ? 'border-[#FFCC00]' : 'border-[#E01E26]'
                  }`}
                />
                <div className="min-w-0">
                  <span className="font-headline text-title-md block truncate">
                    {storeConfig.name || 'Sua Loja'}
                  </span>
                  <span className="font-body text-label-sm opacity-80 block truncate">
                    {storeConfig.hoursRange}
                  </span>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                  storeConfig.isOpen
                    ? 'bg-[#22C55E] text-[#072B14]'
                    : 'bg-[#E01E26] text-white'
                }`}
              >
                {storeConfig.isOpen ? 'Aberto' : 'Fechado'}
              </span>
            </div>

            <SmartImage
              src={STITCH_IMAGES.duploBacon}
              alt="Produto destaque"
              className="w-full h-36 rounded-lg object-cover"
            />

            <div
              className={`rounded-lg p-3 flex items-center justify-between sp-theme-transition ${
                isDark ? 'bg-[#241A12]' : 'bg-white border border-[#E5DDD5]'
              }`}
            >
              <div>
                <p className="font-headline text-label-lg">Braseiro Duplo Bacon</p>
                <p
                  className={`font-price text-title-md tabular-nums ${
                    isDark ? 'text-[#FFCC00]' : 'text-[#E01E26]'
                  }`}
                >
                  R$ 36,90
                </p>
              </div>
              <span
                className={`inline-flex items-center justify-center w-9 h-9 rounded sp-theme-transition ${
                  isDark
                    ? 'bg-[#FFCC00] text-[#14100D]'
                    : 'bg-[#E01E26] text-white'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </span>
            </div>

            <div
              className={`w-full min-h-[44px] rounded-full font-headline text-label-lg flex items-center justify-center sp-theme-transition ${
                isDark
                  ? 'bg-[#FFCC00] text-[#14100D]'
                  : 'bg-[#E01E26] text-white'
              }`}
            >
              Ver cardápio
            </div>
          </div>
        </section>
      </main>
    </AdminLayout>
  );
};

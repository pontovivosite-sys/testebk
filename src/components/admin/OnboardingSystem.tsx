import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { usePrefersReducedMotion } from '../ui/MotionPrimitives';

const MODULES = [
  'Site & Cardápio Digital',
  'Painel Administrativo',
  'WhatsApp Automático',
  'Impressora da Cozinha',
];

export const OnboardingSystem: React.FC = () => {
  const { storeConfig, setMode, setAdminView } = useApp();
  const reducedMotion = usePrefersReducedMotion();

  const [progress, setProgress] = useState(100);
  const timerRef = useRef<number | null>(null);

  const isDone = progress >= 100;

  const startSimulation = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (reducedMotion) {
      setProgress(100);
      return;
    }

    setProgress(0);
    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          return 100;
        }
        return Math.min(100, prev + 5);
      });
    }, 65);
  };

  useEffect(() => {
    startSimulation();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-[#14100D] text-white flex items-center justify-center px-4 py-6">
      <main className="w-full max-w-md rounded-2xl bg-[#241A12] border border-[#4A3A2C] p-6 flex flex-col gap-6 animate-sp-enter">
        <div className="flex flex-col items-center text-center gap-3">
          <div
            className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
              isDone
                ? 'bg-[#22C55E]/20 border-[#22C55E]'
                : 'bg-[#E01E26]/20 border-[#E01E26]'
            }`}
          >
            {isDone ? (
              <svg
                viewBox="0 0 36 36"
                className="w-8 h-8 text-[#22C55E]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 18.5L15 25.5L28 11.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="60"
                  style={{ animation: 'sp-check-draw 420ms ease-out both' }}
                />
              </svg>
            ) : (
              <span
                className="material-symbols-outlined text-headline-lg text-[#E01E26] animate-spin"
                aria-hidden="true"
              >
                hourglass_top
              </span>
            )}
          </div>

          <div>
            <h1 className="font-headline text-headline-lg-mobile">
              {isDone ? 'Pronto para vender!' : 'Montando seu sistema...'}
            </h1>
            <p className="font-body text-body-md text-[#D8C7B4] mt-1">
              {isDone
                ? `O sistema do ${storeConfig.name} foi montado e está no ar.`
                : `Configurando loja, cardápio e integrações para ${storeConfig.name}.`}
            </p>
          </div>
        </div>

        {/* Percentage & Progress Bar (Red -> Green on 100%) */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-[#D8C7B4]">
              Configuração do sistema
            </span>
            <span
              className={`font-headline text-title-lg tabular-nums transition-colors duration-300 ${
                isDone ? 'text-[#22C55E]' : 'text-[#E01E26]'
              }`}
            >
              {progress}%
            </span>
          </div>

          <div className="w-full h-4 rounded-full bg-[#14100D] overflow-hidden border border-[#4A3A2C]">
            <div
              className={`h-full rounded-full transition-all duration-150 ${
                isDone ? 'bg-[#22C55E]' : 'bg-[#E01E26]'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Provisioned Modules Checklist */}
        <ul className="flex flex-col gap-2">
          {MODULES.map((mod, idx) => {
            const threshold = (idx + 1) * 25;
            const modDone = progress >= threshold;
            return (
              <li
                key={mod}
                className="flex items-center justify-between p-3 rounded-lg bg-[#14100D] border border-[#4A3A2C]"
              >
                <span className="font-body text-body-md text-white">{mod}</span>
                <span
                  className={`material-symbols-outlined transition-all duration-200 ${
                    modDone
                      ? 'text-[#22C55E] scale-100'
                      : 'text-[#D8C7B4]/40 scale-90'
                  }`}
                  aria-hidden="true"
                >
                  {modDone ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={!isDone}
            onClick={() => {
              setMode('admin');
              setAdminView('dashboard');
            }}
            className="w-full min-h-[52px] px-6 rounded-full bg-[#FFCC00] text-[#14100D] font-headline text-label-lg flex items-center justify-center gap-2 sp-press disabled:opacity-50"
          >
            <span>Abrir meu painel</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={startSimulation}
            className="w-full min-h-[44px] px-4 rounded-full bg-[#2E2116] border border-[#4A3A2C] text-white font-label text-label-md sp-press"
          >
            Simular montagem do zero
          </button>
        </div>
      </main>
    </div>
  );
};

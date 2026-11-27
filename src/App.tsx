import React, { useCallback, useState } from 'react';
import { BookOpenCheck, Compass, HelpCircle, PhoneCall } from 'lucide-react';
import { FaqTab } from './components/FaqTab';
import { HomeTab } from './components/HomeTab';
import { MySpaceTab } from './components/MySpaceTab';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RegionalHelpTab } from './components/RegionalHelpTab';
import type { TabId } from './types';

interface NavItem {
  id: TabId;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', mobileLabel: 'Inicio', icon: Compass },
  { id: 'preguntas', label: 'Preguntas Clave', mobileLabel: 'Preguntas Clave', icon: HelpCircle },
  { id: 'red', label: 'Red Regional', mobileLabel: 'Red Regional', icon: PhoneCall },
  { id: 'espacio', label: 'Mi Espacio', mobileLabel: 'Mi Espacio', icon: BookOpenCheck },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('inicio');
  const [targetFaqId, setTargetFaqId] = useState<number | null>(null);

  const handleNavigate = useCallback((tab: TabId, faqId?: number) => {
    setActiveTab(tab);
    if (tab === 'preguntas' && faqId) {
      setTargetFaqId(faqId);
    } else {
      setTargetFaqId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const clearTargetFaqId = useCallback(() => {
    setTargetFaqId(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1B365D]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#1B365D] focus:px-4 focus:py-3 focus:text-[17px] focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <OfflineIndicator />

      {/* Barra superior limpia (3 zonas en escritorio, compacta y estática en móvil para maximizar el área de lectura) */}
      <header className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:z-30">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => handleNavigate('inicio')}
            className="font-serif text-[22px] font-bold tracking-tight text-[#1B365D] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
          >
            Sentido y Raíces
          </button>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavigate(item.id)}
                  className={`relative py-2 text-[17px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#2563EB] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2563EB]'
                      : 'text-[#1B365D]/80 hover:text-[#1B365D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main
        id="contenido-principal"
        className="mx-auto max-w-5xl px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:pb-14"
      >
        {activeTab === 'inicio' && <HomeTab onNavigate={handleNavigate} />}
        {activeTab === 'preguntas' && (
          <FaqTab initialOpenId={targetFaqId} onClearInitialOpen={clearTargetFaqId} />
        )}
        {activeTab === 'red' && <RegionalHelpTab />}
        {activeTab === 'espacio' && <MySpaceTab />}

        {/* Pie de página con Aviso Ético */}
        <footer className="mt-12 border-t border-slate-200 pt-6">
          <p className="text-[16px] leading-relaxed text-[#1B365D]/80">
            <strong>Nota:</strong> Herramienta con fines exclusivamente psicoeducativos y de orientación comunitaria.
            No sustituye la atención psicológica o médica profesional.
          </p>
          <p className="mt-2 text-[15px] text-[#1B365D]/60">
            Sentido y Raíces: Guía Regional de Apoyo Emocional · Yaritagua, Municipio Peña, Estado Yaracuy.
          </p>
        </footer>
      </main>

      {/* Barra de navegación inferior fija con 4 pestañas claras para teléfonos y tabletas */}
      <nav
        aria-label="Menú inferior de secciones"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavigate(item.id)}
                className={`relative flex min-h-[68px] flex-col items-center justify-center gap-1 px-1 py-2 transition-colors ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#1B365D]/80 hover:bg-slate-50 hover:text-[#1B365D]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 top-0 h-[3px] rounded-b-full bg-[#2563EB]"
                  />
                )}
                <Icon className="h-6 w-6 shrink-0" aria-hidden={true} />
                <span className="max-w-full truncate text-[11.5px] font-bold leading-tight tracking-tight sm:text-[13px]">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

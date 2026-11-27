import React from 'react';
import { CheckCircle2, RefreshCw, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useServiceWorker } from '../hooks/useServiceWorker';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { offlineReady, needRefresh, dismissOfflineReady, updateApp } = useServiceWorker();

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-amber-950"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-2.5 text-left sm:text-center">
          <WifiOff className="h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
          <p className="text-[17px] font-medium leading-snug">
            Sin conexión a internet: las 4 pestañas, las 14 preguntas clave, el directorio regional y tu bitácora siguen funcionando desde la memoria de tu teléfono.
          </p>
        </div>
      </div>
    );
  }

  if (needRefresh) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-b border-blue-200 bg-[#EFF6FF] px-4 py-3 text-[#1B365D]"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <RefreshCw className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <p className="text-[17px] font-medium leading-snug">
              Hay una versión actualizada de la guía lista para guardarse en tu teléfono.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void updateApp()}
            className="min-h-[44px] rounded-xl bg-[#2563EB] px-4 py-2 text-[16px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
          >
            Actualizar guía
          </button>
        </div>
      </div>
    );
  }

  if (offlineReady) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-b border-emerald-200 bg-emerald-50 px-4 py-3 text-[#1B365D]"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <p className="text-[17px] font-medium leading-snug">
              Guía guardada en tu teléfono: ya puedes abrir las 4 pestañas, las 14 preguntas clave y el directorio 100 % sin conexión a internet.
            </p>
          </div>
          <button
            type="button"
            onClick={dismissOfflineReady}
            className="min-h-[44px] rounded-xl border border-[#1B365D]/20 bg-white px-4 py-2 text-[16px] font-semibold text-[#1B365D] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Entendido
          </button>
        </div>
      </div>
    );
  }

  return null;
};

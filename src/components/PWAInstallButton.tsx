import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] active:scale-[0.98] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Instalar guía</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1B365D]/20 bg-white px-4 py-2 text-[15px] font-semibold text-[#1B365D] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
          <span>Instalar</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B365D]/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="text-[22px] font-bold text-[#1B365D]">
                  Guardar esta guía en tu teléfono
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar instrucciones"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#1B365D] hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-[17px] leading-relaxed text-[#1B365D]/85">
                Para tener <strong>Sentido y Raíces</strong> siempre a la mano en tu pantalla de inicio:
              </p>
              <ol className="mt-4 space-y-3 text-[17px] leading-relaxed text-[#1B365D]">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#2563EB]">1.</span>
                  <span>
                    Pulsa el botón <strong>Compartir</strong>{' '}
                    <Share className="inline h-4 w-4 text-[#2563EB]" aria-hidden="true" /> en la parte inferior de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#2563EB]">2.</span>
                  <span>
                    Desliza hacia abajo y selecciona <strong>Agregar a pantalla de inicio</strong>.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[48px] rounded-xl bg-[#1B365D] px-5 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#142947]"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

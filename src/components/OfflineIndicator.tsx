import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-[15px] font-medium text-amber-950"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-2">
        <WifiOff className="h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
        <span>
          Sin conexión a internet: puedes seguir leyendo toda la guía y usar tu bitácora guardada en el teléfono.
        </span>
      </div>
    </div>
  );
};

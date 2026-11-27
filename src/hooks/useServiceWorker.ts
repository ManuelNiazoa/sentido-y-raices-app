import { useEffect, useState } from 'react';
import {
  applyServiceWorkerUpdate,
  dismissOfflineReadyNotification,
  getServiceWorkerState,
  initServiceWorker,
  subscribeServiceWorker,
  type ServiceWorkerState,
} from '../pwa/serviceWorker';

export function useServiceWorker() {
  const [swState, setSwState] = useState<ServiceWorkerState>(() => getServiceWorkerState());

  useEffect(() => {
    initServiceWorker();
    setSwState(getServiceWorkerState());
    return subscribeServiceWorker(setSwState);
  }, []);

  return {
    offlineReady: swState.offlineReady,
    needRefresh: swState.needRefresh,
    dismissOfflineReady: dismissOfflineReadyNotification,
    updateApp: applyServiceWorkerUpdate,
  };
}

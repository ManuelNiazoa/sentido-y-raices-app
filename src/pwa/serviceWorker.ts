import { registerSW } from 'virtual:pwa-register';

export interface ServiceWorkerState {
  offlineReady: boolean;
  needRefresh: boolean;
}

type Listener = (state: ServiceWorkerState) => void;

let state: ServiceWorkerState = {
  offlineReady: false,
  needRefresh: false,
};

let initialized = false;
let updateSWFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
const listeners = new Set<Listener>();

function emit(next: Partial<ServiceWorkerState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener(state));
}

async function requestPersistentStorage() {
  if (typeof navigator !== 'undefined' && navigator.storage && 'persist' in navigator.storage) {
    try {
      const alreadyPersisted = await navigator.storage.persisted();
      if (!alreadyPersisted) {
        await navigator.storage.persist();
      }
    } catch {
      // Silencioso: algunos navegadores restringen storage.persist() sin permiso explícito.
    }
  }
}

export function initServiceWorker() {
  if (initialized || typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }
  initialized = true;

  updateSWFn = registerSW({
    immediate: true,
    onOfflineReady() {
      emit({ offlineReady: true });
      void requestPersistentStorage();
    },
    onNeedRefresh() {
      emit({ needRefresh: true });
    },
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        void requestPersistentStorage();
      }
    },
  });
}

export function getServiceWorkerState(): ServiceWorkerState {
  return state;
}

export function subscribeServiceWorker(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function dismissOfflineReadyNotification() {
  emit({ offlineReady: false });
}

export async function applyServiceWorkerUpdate() {
  if (updateSWFn) {
    await updateSWFn(true);
  } else {
    window.location.reload();
  }
}

import { registerSW } from 'virtual:pwa-register';

export interface AppVersionInfo {
  success: boolean;
  appTitle: string;
  shortName?: string;
  appletId?: string;
  version: string;
  releaseNumber?: number;
  lastUpdateNote?: string;
  contentHash?: string;
  buildSignature?: string;
  lastScannedAt: string;
  linkedLastUpdated?: string;
  totalMainTabs: number;
  totalKidsSubTabs: number;
  linkedChatsCount?: number;
  autoUpdateMode: string;
  zeroReinstallRequired?: boolean;
  syncIntervalSeconds?: number;
  sharedAppUrl?: string;
  liveAppUrl?: string;
  liveShortUrl?: string;
  updateCheckUrl?: string;
  officialLogoAsset?: string;
  twaReady?: boolean;
}

export interface PWASyncState {
  isUpdating: boolean;
  updateAvailable: boolean;
  offlineReady: boolean;
  lastCheckedAt: string | null;
  versionInfo: AppVersionInfo | null;
  updateReason: string | null;
}

const SYNC_SIGNATURE_KEY = 'ewll_app_sync_signature';
const TABS_REGISTRY_CACHE_KEY = 'ewll_tabs_registry_snapshot';
const RELOAD_GUARD_KEY = 'ewll_sw_last_reload_at';
const ALLOWED_RUNTIME_CACHES = new Set([
  'google-fonts-stylesheets',
  'google-fonts-webfonts',
  'app-sync-metadata',
  'brand-assets-lite',
]);

let syncState: PWASyncState = {
  isUpdating: false,
  updateAvailable: false,
  offlineReady: false,
  lastCheckedAt: null,
  versionInfo: null,
  updateReason: null,
};

let initialized = false;
let lastCheckTimestamp = 0;
let swRegistration: ServiceWorkerRegistration | undefined;
let updateSWFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let swUpdateTimer: number | null = null;
const stateListeners = new Set<(state: PWASyncState) => void>();

function notifyListeners() {
  const snapshot = { ...syncState };
  stateListeners.forEach((cb) => cb(snapshot));
}

/**
 * Memory-safe CacheStorage pruning to avoid Chrome "Aw, Snap! Out of Memory" crashes.
 * Preserves active Workbox precaches and capped runtime caches while removing stale caches.
 */
export async function pruneStaleRuntimeCaches(clearMetadataCache = false): Promise<number> {
  if (typeof window === 'undefined' || !('caches' in window)) return 0;
  let deleted = 0;
  try {
    const names = await caches.keys();
    for (const name of names) {
      const isWorkboxCore = name.startsWith('workbox-precache');
      const isAllowedRuntime = ALLOWED_RUNTIME_CACHES.has(name);
      if ((!isWorkboxCore && !isAllowedRuntime) || (clearMetadataCache && name === 'app-sync-metadata')) {
        await caches.delete(name);
        deleted++;
      }
    }
  } catch (err) {
    console.warn('[PWA AutoSync] Cache prune notice:', err);
  }
  return deleted;
}

function triggerSafeReload() {
  if (typeof window === 'undefined') return;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
    if (Date.now() - last < 12_000) {
      syncState = { ...syncState, isUpdating: false, updateAvailable: false };
      notifyListeners();
      return;
    }
    sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
  } catch {}
  window.location.reload();
}

/**
 * Fetches /api/app/version and /api/app/tabs-registry from backend.
 * Detects updates across app builds, backend releases, & Chats 00-16 and auto-updates seamlessly.
 */
export async function checkForAppUpdateNow(force = false): Promise<PWASyncState> {
  if (typeof window === 'undefined') return syncState;
  const now = Date.now();
  if (!force && now - lastCheckTimestamp < 15_000) {
    return syncState;
  }
  lastCheckTimestamp = now;

  try {
    const res = await fetch(`/api/app/version?_t=${now}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
    });

    if (res.ok) {
      const data: AppVersionInfo = await res.json();
      const newSignature =
        data.buildSignature || `${data.version}-${data.lastScannedAt}-${data.totalMainTabs}-${data.totalKidsSubTabs}`;
      const prevSignature = localStorage.getItem(SYNC_SIGNATURE_KEY);

      syncState = {
        ...syncState,
        lastCheckedAt: new Date().toISOString(),
        versionInfo: data,
      };

      // Sync lightweight tabs registry snapshot for instant standalone offline routing metadata
      try {
        const regRes = await fetch(`/api/app/tabs-registry?_t=${now}`, { cache: 'no-store' });
        if (regRes.ok) {
          const regJson = await regRes.json();
          if (regJson?.registry) {
            localStorage.setItem(
              TABS_REGISTRY_CACHE_KEY,
              JSON.stringify({
                lastScannedAt: regJson.registry.lastScannedAt,
                mainTabsCount: regJson.registry.mainTabs?.length || 16,
                kidsSubTabsCount: regJson.registry.kidsSubTabs?.length || 12,
              })
            );
          }
        }
      } catch {
        // Non-fatal in offline mode
      }

      if (!prevSignature) {
        localStorage.setItem(SYNC_SIGNATURE_KEY, newSignature);
      } else if (prevSignature !== newSignature) {
        localStorage.setItem(SYNC_SIGNATURE_KEY, newSignature);
        syncState = {
          ...syncState,
          updateAvailable: true,
          isUpdating: true,
          updateReason: data.lastUpdateNote || 'New app update detected — syncing automatically',
        };
        notifyListeners();

        await pruneStaleRuntimeCaches(true);

        if (swRegistration) {
          try {
            await swRegistration.update();
            if (swRegistration.waiting) {
              swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
          } catch (err) {
            console.warn('[PWA AutoSync] SW background update check notice:', err);
          }
        }

        window.dispatchEvent(new CustomEvent('ewll:app-updated', { detail: data }));

        // Seamless reload into latest version if SW didn't already trigger reload
        setTimeout(() => {
          triggerSafeReload();
        }, 1500);
      }

      notifyListeners();
    }
  } catch (err) {
    console.warn('[PWA AutoSync] Offline or version check skipped:', err);
  }

  return syncState;
}

export async function applyPendingAppUpdate(): Promise<void> {
  syncState = { ...syncState, isUpdating: true };
  notifyListeners();
  try {
    await pruneStaleRuntimeCaches(true);
    if (swRegistration) {
      if (swRegistration.waiting) {
        swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      await swRegistration.update().catch(() => {});
    }
    if (updateSWFn) {
      await updateSWFn(true).catch(() => {});
    }
  } finally {
    syncState = { ...syncState, isUpdating: false, updateAvailable: false };
    notifyListeners();
    triggerSafeReload();
  }
}

export function subscribeToPWASync(listener: (state: PWASyncState) => void): () => void {
  stateListeners.add(listener);
  listener({ ...syncState });
  return () => {
    stateListeners.delete(listener);
  };
}

export function initPWAAutoSync(): () => void {
  if (typeof window === 'undefined') return () => {};

  if (!initialized) {
    initialized = true;

    try {
      updateSWFn = registerSW({
        immediate: true,
        onRegisteredSW(_swUrl, registration) {
          swRegistration = registration;
          if (registration && swUpdateTimer === null) {
            // Check Service Worker for updated bundle every 60 seconds
            swUpdateTimer = window.setInterval(() => {
              registration.update().catch(() => {});
            }, 60 * 1000);
          }
        },
        onNeedReload() {
          syncState = {
            ...syncState,
            updateAvailable: false,
            isUpdating: false,
          };
          notifyListeners();
          triggerSafeReload();
        },
        onNeedRefresh() {
          syncState = {
            ...syncState,
            updateAvailable: true,
            isUpdating: true,
            updateReason: 'App updated to latest version automatically',
          };
          notifyListeners();
          setTimeout(() => {
            applyPendingAppUpdate().catch(() => {});
          }, 1200);
        },
        onOfflineReady() {
          syncState = {
            ...syncState,
            offlineReady: true,
          };
          notifyListeners();
        },
        onRegisterError(error) {
          console.warn('[PWA AutoSync] Service worker registration error:', error);
        },
      });
    } catch (err) {
      console.warn('[PWA AutoSync] SW register skipped:', err);
    }

    // Immediate version & tabs sync on launch
    checkForAppUpdateNow(true);
  }

  const handleFocusOrVisibility = () => {
    if (document.visibilityState === 'visible') {
      checkForAppUpdateNow(false);
      swRegistration?.update().catch(() => {});
    }
  };

  const handleOnline = () => {
    checkForAppUpdateNow(true);
    swRegistration?.update().catch(() => {});
  };

  window.addEventListener('focus', handleFocusOrVisibility);
  window.addEventListener('online', handleOnline);
  document.addEventListener('visibilitychange', handleFocusOrVisibility);
  const pollTimer = window.setInterval(() => {
    checkForAppUpdateNow(false);
  }, 60 * 1000);

  return () => {
    window.removeEventListener('focus', handleFocusOrVisibility);
    window.removeEventListener('online', handleOnline);
    document.removeEventListener('visibilitychange', handleFocusOrVisibility);
    window.clearInterval(pollTimer);
  };
}

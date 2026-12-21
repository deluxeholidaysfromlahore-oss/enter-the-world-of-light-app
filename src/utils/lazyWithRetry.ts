import React, { ComponentType, LazyExoticComponent } from 'react';

const RELOAD_GUARD_KEY = 'ewll_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 60_000;

export function isDynamicImportError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : String(error || '');
  return (
    /failed to fetch dynamically imported module/i.test(message) ||
    /error loading dynamically imported module/i.test(message) ||
    /importing a module script failed/i.test(message) ||
    /loading chunk [\d\w-]+ failed/i.test(message) ||
    /chunkloaderror/i.test(message)
  );
}

function tryGuardedReload(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    const lastReloadAt = raw ? Number(raw) : 0;
    const now = Date.now();
    if (!lastReloadAt || Number.isNaN(lastReloadAt) || now - lastReloadAt > RELOAD_COOLDOWN_MS) {
      window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
      window.location.reload();
      return true;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return false;
}

/**
 * Wraps React.lazy with transient-failure retries and a single guarded reload
 * when a preview/deployment update leaves a stale module graph in an open tab.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  retries = 2
): LazyExoticComponent<T> {
  return React.lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await factory();
      } catch (err) {
        lastError = err;
        if (!isDynamicImportError(err) || attempt === retries) {
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }

    if (isDynamicImportError(lastError) && tryGuardedReload()) {
      // Hold suspense open while browser navigates to the fresh module graph
      return await new Promise<{ default: T }>(() => {});
    }

    throw lastError;
  });
}

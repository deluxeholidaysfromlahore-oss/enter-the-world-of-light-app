import React, { useEffect, useState, lazy, Suspense } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { OfflineIndicator } from './OfflineIndicator';

const InstallAppModal = lazy(() =>
  import('./InstallAppModal').then((m) => ({ default: m.InstallAppModal }))
);
import { usePWAInstall } from '../../hooks/usePWAInstall';
import {
  initPWAAutoSync,
  subscribeToPWASync,
  applyPendingAppUpdate,
  PWASyncState,
} from '../../services/pwaAutoSync';

export const MobileAppSyncOverlay: React.FC = () => {
  const { isInstalled } = usePWAInstall();
  const [syncState, setSyncState] = useState<PWASyncState | null>(null);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);
  const [isAutoModalOpen, setIsAutoModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const url = new URL(window.location.href);
      const installParam = url.searchParams.get('install');
      return (
        installParam === 'app' ||
        installParam === '1' ||
        url.pathname.toLowerCase() === '/download-app'
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const cleanupSync = initPWAAutoSync();
    const unsubState = subscribeToPWASync((nextState) => {
      setSyncState(nextState);
    });

    const handleOpenInstall = () => setIsAutoModalOpen(true);
    window.addEventListener('ewll:open-install-modal', handleOpenInstall);

    return () => {
      cleanupSync();
      unsubState();
      window.removeEventListener('ewll:open-install-modal', handleOpenInstall);
    };
  }, []);

  return (
    <>
      {/* Offline Mode Indicator */}
      <OfflineIndicator />

      {/* Subtle Live Auto-Update Notification Toast (Only visible during an active update) */}
      {syncState?.updateAvailable && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-900/95 text-white px-4 py-2.5 text-xs font-bold shadow-xl border border-sky-400/40 backdrop-blur-md"
        >
          <RefreshCw className={`w-4 h-4 text-sky-400 shrink-0 ${syncState.isUpdating ? 'animate-spin' : ''}`} />
          <span>New update synced — updating app...</span>
          {!syncState.isUpdating && (
            <button
              onClick={() => applyPendingAppUpdate()}
              className="px-2 py-1 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-black cursor-pointer"
            >
              Refresh
            </button>
          )}
        </div>
      )}

      {/* Floating 1-Tap Mobile App Download Button (Hidden automatically in standalone installed mode) */}
      {!isInstalled && !isBannerDismissed && (
        <div className="fixed bottom-20 lg:bottom-5 right-4 z-40 flex items-center gap-1.5">
          <PWAInstallButton compact label="Download the App" />
          <button
            onClick={() => setIsBannerDismissed(true)}
            aria-label="Dismiss install button"
            title="Hide install button"
            className="p-2 rounded-xl bg-white/95 hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 shadow-md transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Auto-opened Download Modal when arriving via /download-app or ?install=app */}
      {isAutoModalOpen && (
        <Suspense fallback={null}>
          <InstallAppModal
            isOpen={isAutoModalOpen}
            onClose={() => setIsAutoModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};

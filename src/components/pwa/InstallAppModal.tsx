import React, { useEffect, useState } from 'react';
import {
  X,
  Download,
  Smartphone,
  CheckCircle2,
  RefreshCw,
  Share,
  PlusSquare,
  ExternalLink,
  ShieldCheck,
  Package,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import {
  PWASyncState,
  checkForAppUpdateNow,
  applyPendingAppUpdate,
  subscribeToPWASync,
} from '../../services/pwaAutoSync';

const DEFAULT_SHARED_APP_URL = 'https://enter-the-world-of-light-app-wv97.vercel.app';
const OFFICIAL_LOGO = '/pwa-192x192.png';

function getActiveAppBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const { origin, hostname } = window.location;
    if (
      hostname &&
      hostname !== 'localhost' &&
      hostname !== '127.0.0.1' &&
      !hostname.includes('ais-dev-') &&
      !hostname.includes('ais-pre-')
    ) {
      return origin;
    }
  }
  return DEFAULT_SHARED_APP_URL;
}

interface MobilePackageInfo {
  packageId: string;
  sharedAppUrl: string;
  liveAppUrl?: string;
  liveShortUrl?: string;
  manifestUrl: string;
  assetLinksUrl: string;
  bubblewrapInitCommand: string;
  bubblewrapBuildCommand: string;
  pwabuilderUrl: string;
  totalMainTabs: number;
  totalKidsSubTabs: number;
  twaManifest: Record<string, unknown>;
}

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<'install' | 'ios' | 'android_twa'>(() =>
    isIOS ? 'ios' : 'install'
  );
  const [syncState, setSyncState] = useState<PWASyncState | null>(null);
  const [packageInfo, setPackageInfo] = useState<MobilePackageInfo | null>(null);
  const [apkStatus, setApkStatus] = useState<{
    hasApk: boolean;
    apkDownloadUrl: string | null;
    pwabuilderUrl: string;
    liveAppUrl?: string;
  } | null>(null);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedLiveUrl, setCopiedLiveUrl] = useState(false);

  const SHARED_APP_URL = getActiveAppBaseUrl();
  const liveAutoUpdateUrl =
    syncState?.versionInfo?.liveAppUrl ||
    packageInfo?.liveAppUrl ||
    `${SHARED_APP_URL}/?source=pwa&auto_sync=1`;

  useEffect(() => {
    const unsub = subscribeToPWASync((s) => setSyncState(s));
    return unsub;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/app/mobile-package')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success) setPackageInfo(data);
      })
      .catch(() => {});

    fetch('/api/app/apk-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success) setApkStatus(data);
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOneTapInstall = async () => {
    const outcome = await install();
    if (outcome === 'accepted') {
      setInstallFeedback('App installed! Aapki Home Screen par icon add ho gaya hai.');
    } else if (outcome === 'dismissed') {
      setInstallFeedback('Install cancelled. Jab chahein dobara Install button dabayein.');
    } else {
      setInstallFeedback(
        isInIframe
          ? 'Preview frame me native browser prompt blocked ho sakta hai — neeche "Open Live Auto-Update URL" par tap karein aur Chrome menu se Install karein.'
          : 'Browser menu (⋮) kholein aur "Install app" ya "Add to Home screen" select karein.'
      );
    }
  };

  const handleCheckUpdate = async () => {
    setIsCheckingUpdate(true);
    await checkForAppUpdateNow(true);
    setTimeout(() => setIsCheckingUpdate(false), 600);
  };

  const handleCopyLiveUrl = () => {
    navigator.clipboard?.writeText(liveAutoUpdateUrl).catch(() => {});
    setCopiedLiveUrl(true);
    setTimeout(() => setCopiedLiveUrl(false), 2000);
  };

  const handleDownloadTwaManifest = () => {
    if (!packageInfo?.twaManifest) return;
    const blob = new Blob([JSON.stringify(packageInfo.twaManifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'twa-manifest.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyBubblewrap = () => {
    if (!packageInfo?.bubblewrapInitCommand) return;
    navigator.clipboard?.writeText(packageInfo.bubblewrapInitCommand).catch(() => {});
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const versionLabel = syncState?.versionInfo?.version || '2026.11.17';
  const releaseNum = syncState?.versionInfo?.releaseNumber || 1;
  const mainTabsCount = syncState?.versionInfo?.totalMainTabs || 16;
  const kidsSubTabsCount = syncState?.versionInfo?.totalKidsSubTabs || 12;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border-2 border-sky-200 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img
              src={OFFICIAL_LOGO}
              alt="Enter the World of Light & Laughter"
              decoding="async"
              className="w-14 h-14 rounded-2xl object-cover shadow-md ring-2 ring-amber-300 shrink-0"
            />
            <div>
              <h2
                id="install-app-modal-title"
                className="text-base sm:text-lg font-black text-slate-900 leading-tight"
              >
                Download Mobile App
              </h2>
              <p className="text-xs font-bold text-sky-700 mt-0.5">
                Enter the World of Light &amp; Laughter
              </p>
              <p className="text-[11px] font-urdu text-amber-700 font-bold mt-0.5">
                موبائل ایپ انسٹال کریں — خودکار اپڈیٹ کے ساتھ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close mobile app modal"
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auto-Update & All-Tabs Sync Readiness Card */}
        <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50 border border-sky-200 rounded-2xl p-3.5 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-black text-sky-900">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Live Auto-Update Active (v{versionLabel} • r{releaseNum})</span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium">
                {mainTabsCount} Main Tabs + {kidsSubTabsCount} Kids Mode Sub-Tabs synced. App update hone par mobile app khud update ho jati hai — dobara download nahi karna parta.
              </p>
            </div>
            <button
              onClick={() => {
                if (syncState?.updateAvailable) {
                  void applyPendingAppUpdate();
                } else {
                  void handleCheckUpdate();
                }
              }}
              disabled={isCheckingUpdate}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold shadow-2xs transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCheckingUpdate ? 'animate-spin' : ''}`} />
              <span>{syncState?.updateAvailable ? 'Apply Update' : 'Sync Now'}</span>
            </button>
          </div>

          <div className="pt-2 border-t border-sky-100 space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 block">
              Live Auto-Updated App URL (Always Latest Version):
            </span>
            <div className="flex items-center gap-1.5 bg-white border border-sky-200 rounded-xl px-2.5 py-1.5">
              <span className="text-[11px] font-mono text-slate-700 truncate flex-1">
                {liveAutoUpdateUrl}
              </span>
              <button
                type="button"
                onClick={handleCopyLiveUrl}
                className="px-2 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                title="Copy Live Auto-Update URL"
              >
                {copiedLiveUrl ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedLiveUrl ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Platform Switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-2xl text-xs font-extrabold">
          <button
            onClick={() => setActiveTab('install')}
            className={`py-2 px-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'install' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
            }`}
          >
            Android / WebAPK
          </button>
          <button
            onClick={() => setActiveTab('ios')}
            className={`py-2 px-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'ios' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
            }`}
          >
            iPhone / iPad
          </button>
          <button
            onClick={() => setActiveTab('android_twa')}
            className={`py-2 px-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'android_twa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
            }`}
          >
            APK / Play TWA
          </button>
        </div>

        {/* TAB 1: 1-TAP ANDROID / CHROME WEBAPK INSTALL */}
        {activeTab === 'install' && (
          <div className="space-y-4">
            {isInstalled ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <p className="font-black">App Installed in Standalone Mode</p>
                  <p className="text-emerald-700 mt-0.5">
                    Aap pehle hi mobile app mode me hain. Tamam updates auto-sync ho rahi hain.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {apkStatus?.hasApk && apkStatus.apkDownloadUrl && (
                  <a
                    href={apkStatus.apkDownloadUrl}
                    download="EnterTheWorldOfLight.apk"
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-black text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2.5 transition-all active:scale-95"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Android APK (.apk)</span>
                  </a>
                )}

                <button
                  onClick={handleOneTapInstall}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-black text-sm shadow-lg shadow-sky-600/25 flex items-center justify-center gap-2.5 transition-all active:scale-95 cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>
                    {isInstallable
                      ? '1-Tap Install App in Chrome'
                      : 'Install App (Chrome WebAPK)'}
                  </span>
                </button>

                {installFeedback && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium leading-relaxed">
                    {installFeedback}
                  </div>
                )}

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-black text-slate-900">
                    <Smartphone className="w-4 h-4 text-sky-600" />
                    <span>Mobile App Kaise Install / Download Hogi:</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                    <li>
                      <strong>Chrome Install (Published URL par):</strong> App Publish/Deploy hone ke baad Chrome me kholein → menu <strong>(⋮)</strong> → <strong>Install app</strong> dabane par phone me asli app icon ban jata hai.
                    </li>
                    <li>
                      <strong>Real .apk File Banane Ke Liye:</strong> Published URL ko{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('android_twa')}
                        className="text-sky-700 font-extrabold underline cursor-pointer"
                      >
                        APK / Play TWA
                      </button>{' '}
                      tab me PWABuilder se 2 minute me <code>.apk</code> file me convert karein.
                    </li>
                  </ol>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('android_twa')}
                    className="py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <Package className="w-4 h-4 shrink-0" />
                    <span>Generate Real .apk</span>
                  </button>

                  <a
                    href={liveAutoUpdateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    <span>Open Live Auto-Update URL</span>
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 2: iOS SAFARI STEP-BY-STEP GUIDE */}
        {activeTab === 'ios' && (
          <div className="space-y-3.5 text-xs text-slate-700">
            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
              <p className="font-black text-sky-950">iPhone &amp; iPad (Safari) Installation</p>
              <p className="text-[11px] text-sky-800 mt-1">
                Apple iOS par direct popup support nahi hota, isliye neeche diye gaye 3 asaan steps follow karein:
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-600 text-white font-black flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <p className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>Safari browser me App Link kholein</span>
                  </p>
                  <a
                    href={liveAutoUpdateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:underline mt-1"
                  >
                    <span>Open Official App Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-600 text-white font-black flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <p className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>Tap the Share Button</span>
                    <Share className="w-3.5 h-3.5 text-sky-600" />
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Safari toolbar ke neeche (ya upar) square-with-arrow Share icon par tap karein.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-600 text-white font-black flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <p className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>Tap &ldquo;Add to Home Screen&rdquo;</span>
                    <PlusSquare className="w-3.5 h-3.5 text-emerald-600" />
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Scroll down karke <strong>Add to Home Screen</strong> aur phir <strong>Add</strong> par tap karein.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ANDROID APK / PLAY STORE TWA PACKAGE READINESS */}
        {activeTab === 'android_twa' && (
          <div className="space-y-3.5 text-xs text-slate-700">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-black text-emerald-950">
                  Android TWA &amp; Play Store Ready
                </p>
                <p className="text-[11px] text-emerald-800 mt-0.5">
                  Digital Asset Links (<code className="font-mono">/.well-known/assetlinks.json</code>) aur Trusted Web Activity manifest backend par live hain.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Package ID:</span>
                <code className="text-[11px] font-mono bg-white px-2 py-0.5 rounded border border-slate-200">
                  {packageInfo?.packageId || 'com.entertheworldoflight.app'}
                </code>
              </div>

              <div className="space-y-1 pt-1">
                <span className="font-bold text-slate-900 block">Bubblewrap APK Build Command:</span>
                <div className="flex items-center gap-1.5 bg-slate-900 text-slate-100 rounded-xl p-2 font-mono text-[10px]">
                  <span className="truncate flex-1">
                    {packageInfo?.bubblewrapInitCommand ||
                      `npx @bubblewrap/cli init --manifest=${SHARED_APP_URL}/manifest.json`}
                  </span>
                  <button
                    onClick={handleCopyBubblewrap}
                    className="px-2 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white shrink-0 cursor-pointer"
                    title="Copy command"
                  >
                    {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleDownloadTwaManifest}
                disabled={!packageInfo?.twaManifest}
                className="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Package className="w-4 h-4" />
                <span>Download twa-manifest.json</span>
              </button>

              <a
                href={
                  packageInfo?.pwabuilderUrl ||
                  `https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(SHARED_APP_URL)}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in PWABuilder</span>
              </a>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>100% Free • Standalone App • Auto-Sync</span>
          <span className="font-urdu text-amber-700 font-bold">علم اور روشنی کا سفر</span>
        </div>
      </div>
    </div>
  );
};

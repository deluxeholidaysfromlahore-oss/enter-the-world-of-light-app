import React, { useState, lazy, Suspense } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

const InstallAppModal = lazy(() =>
  import('./InstallAppModal').then((m) => ({ default: m.InstallAppModal }))
);

interface PWAInstallButtonProps {
  className?: string;
  compact?: boolean;
  label?: string;
  variant?: 'primary' | 'header' | 'menu';
  onAfterClick?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  compact = false,
  label,
  variant = 'primary',
  onAfterClick,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Automatically suppress install prompt when already running in standalone installed mode
  if (isInstalled) {
    return null;
  }

  const buttonLabel = label || (isIOS ? 'Download the App' : 'Download the App');

  const handleClick = async () => {
    onAfterClick?.();
    if (isInstallable) {
      const result = await install();
      if (result === 'accepted') return;
    }
    setIsModalOpen(true);
  };

  const modalPortal = isModalOpen ? (
    <Suspense fallback={null}>
      <InstallAppModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Suspense>
  ) : null;

  if (variant === 'menu') {
    return (
      <>
        <button
          onClick={handleClick}
          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-xs cursor-pointer ${className}`}
        >
          <div className="flex items-center gap-2">
            {isIOS ? <Smartphone className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{buttonLabel} (ایپ ڈاؤن لوڈ کریں)</span>
          </div>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Install</span>
        </button>

        {modalPortal}
      </>
    );
  }

  if (variant === 'header') {
    return (
      <>
        <button
          onClick={handleClick}
          aria-label="Download the App"
          title="Download the App — Direct Mobile Install & Auto-Update"
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white shadow-xs transition-all min-h-[38px] sm:min-h-[40px] cursor-pointer shrink-0 active:scale-95 ${className}`}
        >
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
          <span className="hidden sm:inline">{buttonLabel}</span>
          <span className="sm:hidden text-[11px] font-black">Get App</span>
        </button>

        {modalPortal}
      </>
    );
  }

  return (
    <>
      <button
        onClick={handleClick}
        aria-label="Download the App"
        className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-extrabold shadow-lg shadow-sky-600/25 transition-all active:scale-95 cursor-pointer ${
          compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
        } ${className}`}
      >
        {isIOS ? (
          <Smartphone className="w-4 h-4 shrink-0" />
        ) : (
          <Download className="w-4 h-4 shrink-0" />
        )}
        <span>{buttonLabel}</span>
      </button>

      {modalPortal}
    </>
  );
};

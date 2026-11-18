import React from 'react';

export const APP_LOGO_URL = '/pwa-192x192.png';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@EntertheWorldofLight';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'splash';
  showText?: boolean;
  showTaglines?: boolean;
  inverted?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  showTaglines = false,
  inverted = false,
  className = '',
  onClick,
}) => {
  const iconSizes = {
    xs: 'w-8 h-8',
    sm: 'w-10 h-10 sm:w-11 sm:h-11',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-16 h-16 sm:w-20 sm:h-20',
    splash: 'w-28 h-28 sm:w-36 sm:h-36',
  };

  const textSizes = {
    xs: 'text-sm font-bold tracking-tight',
    sm: 'text-base sm:text-lg font-extrabold tracking-tight',
    md: 'text-lg sm:text-xl font-black tracking-tight',
    lg: 'text-2xl sm:text-3xl font-black tracking-tight',
    splash: 'text-3xl sm:text-4xl font-black text-center tracking-tight',
  };

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${size === 'splash' ? 'flex-col justify-center' : ''} ${className}`}
    >
      {/* Official Brand Logo Emblem (Links to Official YouTube Channel in New Tab) */}
      <a
        href={YOUTUBE_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        title="Visit Official YouTube Channel (@EntertheWorldofLight)"
        aria-label="Enter the World of Light & Laughter Official YouTube Channel"
        className={`relative ${iconSizes[size]} shrink-0 rounded-full overflow-hidden flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer ${
          inverted
            ? 'bg-white/10 ring-2 ring-white/40'
            : 'bg-white ring-2 ring-amber-300/80 shadow-sky-500/20'
        }`}
      >
        <img
          src={size === 'splash' ? '/pwa-512x512.png' : APP_LOGO_URL}
          alt="Enter the World of Light & Laughter Logo"
          decoding="async"
          className="w-full h-full object-cover rounded-full"
        />
      </a>

      {showText && (
        <div className={`leading-tight ${size === 'splash' ? 'text-center' : ''}`}>
          <div
            className={`font-sans ${textSizes[size]} ${
              inverted ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span className="hidden md:inline">Enter the </span>
            <span className="hidden sm:inline">World of </span>
            <span className="text-sky-600">Light</span>
            <span className="text-amber-500 font-semibold"> & </span>
            <span className="text-amber-600">Laughter</span>
          </div>

          {showTaglines && (
            <div className="mt-2.5 space-y-1">
              <p className="text-sm sm:text-base font-bold tracking-wide text-sky-800">
                Learn • Play • Practice
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Read • Listen • Explore
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

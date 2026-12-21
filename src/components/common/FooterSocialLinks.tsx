import React from 'react';

export interface FooterSocialItem {
  id: string;
  name: string;
  url: string;
  brandColor: string;
  hoverBg: string;
  borderColor: string;
}

export const FOOTER_SOCIAL_ITEMS: FooterSocialItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/EntertheWorldofLight',
    brandColor: '#1877F2',
    hoverBg: 'hover:bg-[#1877F2]/10',
    borderColor: 'border-[#1877F2]/25 hover:border-[#1877F2]',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/entertheworldoflight',
    brandColor: '#E4405F',
    hoverBg: 'hover:bg-[#E4405F]/10',
    borderColor: 'border-[#E4405F]/25 hover:border-[#E4405F]',
  },
  {
    id: 'blogger',
    name: 'Blogger',
    url: 'https://entertheworldoflightandlaughter.blogspot.com',
    brandColor: '#FF5722',
    hoverBg: 'hover:bg-[#FF5722]/10',
    borderColor: 'border-[#FF5722]/25 hover:border-[#FF5722]',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    url: 'https://ca.pinterest.com/EntertheWorldofLight',
    brandColor: '#E60023',
    hoverBg: 'hover:bg-[#E60023]/10',
    borderColor: 'border-[#E60023]/25 hover:border-[#E60023]',
  },
  {
    id: 'threads',
    name: 'Threads',
    url: 'https://www.threads.com/@entertheworldoflight',
    brandColor: '#000000',
    hoverBg: 'hover:bg-slate-900/10',
    borderColor: 'border-slate-900/20 hover:border-slate-900',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@entertheworldoflight',
    brandColor: '#000000',
    hoverBg: 'hover:bg-slate-900/10',
    borderColor: 'border-slate-900/20 hover:border-slate-900',
  },
  {
    id: 'x-twitter',
    name: 'X - Twitter',
    url: 'https://x.com/Entertheworldpk',
    brandColor: '#000000',
    hoverBg: 'hover:bg-slate-900/10',
    borderColor: 'border-slate-900/20 hover:border-slate-900',
  },
];

const renderBrandIcon = (id: string) => {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="#1877F2" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true">
          <defs>
            <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="45%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ig-brand-grad)"
            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
          />
        </svg>
      );
    case 'blogger':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="#FF5722" aria-hidden="true">
          <path d="M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H22.05C23.1 0 24 .9 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM18.6 10.65h-1.275c-.525 0-.675-.375-.675-.675V8.775c0-2.7-2.25-4.95-4.95-4.95H9.15c-2.7 0-4.95 2.25-4.95 4.95v6.45c0 2.7 2.25 4.95 4.95 4.95h5.7c2.7 0 4.95-2.25 4.95-4.95v-3.375c0-.675-.525-1.2-1.2-1.2zM8.925 8.1h3.375c.6 0 1.05.45 1.05 1.05s-.45 1.05-1.05 1.05H8.925c-.6 0-1.05-.45-1.05-1.05s.45-1.05 1.05-1.05zm6.15 7.8H8.925c-.6 0-1.05-.45-1.05-1.05s.45-1.05 1.05-1.05h6.15c.6 0 1.05.45 1.05 1.05s-.45 1.05-1.05 1.05z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="#E60023" aria-hidden="true">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="#000000" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true">
          <path
            fill="#25F4EE"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
            transform="translate(-0.7, -0.7)"
          />
          <path
            fill="#FE2C55"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
            transform="translate(0.7, 0.7)"
          />
          <path
            fill="#000000"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
          />
        </svg>
      );
    case 'x-twitter':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="#000000" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return null;
  }
};

interface FooterSocialLinksProps {
  className?: string;
  centered?: boolean;
  excludeIds?: string[];
}

export const FooterSocialLinks: React.FC<FooterSocialLinksProps> = ({
  className = '',
  centered = false,
  excludeIds = [],
}) => {
  const items =
    excludeIds.length > 0
      ? FOOTER_SOCIAL_ITEMS.filter((item) => !excludeIds.includes(item.id))
      : FOOTER_SOCIAL_ITEMS;

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 sm:gap-2 ${
        centered ? 'justify-center' : 'justify-center md:justify-start'
      } ${className}`}
      aria-label="Official Social Media Links"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`${item.name} — Enter the World of Light & Laughter`}
          aria-label={item.name}
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border ${item.borderColor} ${item.hoverBg} flex items-center justify-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-95 shrink-0`}
        >
          {renderBrandIcon(item.id)}
        </a>
      ))}
    </div>
  );
};

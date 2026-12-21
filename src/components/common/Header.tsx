import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  Search,
  Bell,
  ShieldCheck,
  Flame,
  Baby,
  User as UserIcon,
  Zap,
  Globe,
  Menu,
  X,
  BookOpen,
  Gamepad2,
  PenTool,
  Feather,
  BookmarkCheck,
  Video,
  Calendar,
  Sparkles,
  Compass,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Youtube,
  MessageCircle,
  Share2,
  Trophy,
  RotateCcw,
  Download,
  MoreHorizontal,
  Info,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { BrandLogo } from './BrandLogo';
import { ScreenType } from '../../types';
import { reloadApp } from '../../services/contentService';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { usePWAInstall } from '../../hooks/usePWAInstall';

const AppPromotionModal = lazy(() =>
  import('./AppPromotionModal').then((m) => ({ default: m.AppPromotionModal }))
);
const InstallAppModal = lazy(() =>
  import('../pwa/InstallAppModal').then((m) => ({ default: m.InstallAppModal }))
);

interface HeaderProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenCacheCleaner?: () => void;
  onOpenAchievements?: () => void;
  isKidsMode: boolean;
  onToggleKidsMode: () => void;
  unreadCount?: number;
  user?: User | null;
  onOpenAuth?: () => void;
  isAdmin?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  onOpenSearch,
  onOpenNotifications,
  onOpenCacheCleaner,
  onOpenAchievements,
  isKidsMode,
  onToggleKidsMode,
  unreadCount = 3,
  user,
  onOpenAuth,
  isAdmin: propIsAdmin,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const { isInstallable, isInstalled, install } = usePWAInstall();

  useEffect(() => {
    if (!isMoreMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMoreMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMoreMenuOpen]);

  const handleInstallFromMore = async () => {
    setIsMoreMenuOpen(false);
    if (isInstallable) {
      const result = await install();
      if (result === 'accepted') return;
    }
    setIsInstallModalOpen(true);
  };

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Learner';
  const initial = (displayName[0] || 'U').toUpperCase();
  const ADMIN_EMAILS = ['deluxeholidaysfromlahore@gmail.com'];
  const isAdmin = Boolean(propIsAdmin || (user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase().trim())));

  const handleNavClick = (screen: ScreenType) => {
    setIsMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
    onNavigate(screen);
  };

  const navItems: { s: ScreenType; label: string }[] = [
    { s: 'home', label: 'Home' },
    { s: 'learn', label: 'Learn' },
    { s: 'play', label: 'Play' },
    { s: 'practice', label: 'Practice' },
    { s: 'poetry', label: 'Poetry' },
    { s: 'stories', label: 'Stories' },
    { s: 'videos', label: 'Videos' },
    { s: 'explore', label: 'Explore' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Zone 1: Brand Wordmark & Emblem */}
        <div className="flex items-center shrink-0 min-w-0">
          <BrandLogo
            size="sm"
            showText={true}
            onClick={() => onNavigate('home')}
          />
        </div>

        {/* Zone 2: Primary Desktop Navigation Links (Visible on xl) */}
        <nav className="hidden xl:flex items-center gap-0.5 text-sm font-semibold text-slate-600 min-w-0">
          {navItems.map((item) => {
            const isActive = currentScreen === item.s;
            return (
              <button
                key={item.s}
                onClick={() => onNavigate(item.s)}
                className={`px-2.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-sky-700 bg-sky-50 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Actions (Search Icon -> More... -> Bell -> Sign In) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact Search Icon (Placed directly before More...) */}
          <button
            onClick={onOpenSearch}
            aria-label="Search repository"
            title="Search (⌘K)"
            className="flex items-center justify-center p-2 sm:p-2.5 text-slate-600 bg-slate-100 hover:bg-slate-200/80 hover:text-slate-900 rounded-xl transition-colors border border-slate-200/70 shadow-2xs min-h-[38px] sm:min-h-[40px] min-w-[38px] sm:min-w-[40px] cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Desktop More... Dropdown Menu (Houses secondary actions to prevent header overflow) */}
          <div ref={moreMenuRef} className="hidden xl:block relative">
            <button
              type="button"
              onClick={() => setIsMoreMenuOpen((prev) => !prev)}
              aria-expanded={isMoreMenuOpen}
              aria-haspopup="menu"
              aria-label="More actions"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold border transition-all min-h-[40px] cursor-pointer whitespace-nowrap ${
                isMoreMenuOpen
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 shadow-2xs'
              }`}
            >
              <MoreHorizontal className="w-4 h-4 shrink-0" />
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isMoreMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2.5 space-y-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                {/* Kids Mode */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    onToggleKidsMode();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    isKidsMode
                      ? 'bg-amber-400 text-amber-950 ring-2 ring-amber-300'
                      : 'bg-amber-100/90 hover:bg-amber-200 text-amber-950 border border-amber-300/70'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Baby className="w-4 h-4 text-amber-800" />
                    <span>{isKidsMode ? 'Exit Kids Mode' : 'Kids Mode'}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>

                {/* Achievements */}
                {onOpenAchievements && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      onOpenAchievements();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-900 hover:bg-amber-50 transition-colors cursor-pointer"
                  >
                    <Trophy className="w-4 h-4 text-amber-600 fill-amber-400 shrink-0" />
                    <span>Achievements &amp; Badges</span>
                  </button>
                )}

                {/* Free Memory */}
                {onOpenCacheCleaner && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      onOpenCacheCleaner();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-900 hover:bg-amber-50 transition-colors cursor-pointer"
                    title="Clear Extra Cache & Free Memory"
                  >
                    <Zap className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                    <span>Free Memory</span>
                  </button>
                )}

                {/* About Us */}
                <button
                  type="button"
                  onClick={() => handleNavClick('about')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    currentScreen === 'about'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <Info className={`w-4 h-4 shrink-0 ${currentScreen === 'about' ? 'text-amber-300' : 'text-sky-600'}`} />
                  <span>About Us (ہمارے بارے میں)</span>
                </button>

                {/* Reload App */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    reloadApp(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-sky-800 hover:bg-sky-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>Reload App</span>
                </button>

                <div className="my-1 border-t border-slate-100" />

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@EntertheWorldofLight"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Youtube className="w-4 h-4 fill-white text-red-600 shrink-0" />
                    <span>YouTube</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                {/* Download the App */}
                {!isInstalled && (
                  <button
                    type="button"
                    onClick={handleInstallFromMore}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Download the App</span>
                    </span>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">Install</span>
                  </button>
                )}

                {/* Promote App */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    setIsPromoteModalOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>Promote App</span>
                  </span>
                  <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">Share</span>
                </button>

                {/* Admin-only Controls */}
                {isAdmin && (
                  <>
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      type="button"
                      onClick={() => handleNavClick('blogger')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        currentScreen === 'blogger'
                          ? 'bg-sky-600 text-white'
                          : 'text-sky-800 hover:bg-sky-50'
                      }`}
                    >
                      <Globe className="w-4 h-4 shrink-0" />
                      <span>Blogger Chat</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick(currentScreen === 'admin' ? 'home' : 'admin')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        currentScreen === 'admin'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Admin Console</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative p-2 sm:p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl border border-slate-200/70 transition-colors min-h-[38px] sm:min-h-[40px] min-w-[38px] sm:min-w-[40px] flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* Desktop / Tablet: User Avatar or Sign In */}
          <div className="hidden sm:flex items-center">
            {user ? (
              <button
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-1.5 pl-2 pr-2.5 py-1 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-xs transition-colors min-h-[38px] cursor-pointer"
                title={`Signed in as ${displayName}`}
              >
                <span className="flex items-center text-xs font-extrabold text-amber-600">
                  <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-0.5" />
                  7
                </span>
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={displayName}
                    className="w-6 h-6 rounded-xl object-cover shadow-xs border border-white"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                    {initial}
                  </div>
                )}
              </button>
            ) : (
              <button
                onClick={onOpenAuth || (() => onNavigate('profile'))}
                className="flex items-center gap-1 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs min-h-[38px] sm:min-h-[40px] cursor-pointer whitespace-nowrap"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          {/* Mobile & Tablet Navigation Drawer Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="xl:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200/80 transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Navigation Drawer / Sheet */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end animate-in fade-in">
          {/* Backdrop Click to close */}
          <div
            className="flex-1"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Slide-out Menu Panel */}
          <div className="w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto p-4 sm:p-6 space-y-5 animate-in slide-in-from-right">
            {/* User Account / Profile Card */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
              {user ? (
                <div
                  onClick={() => handleNavClick('profile')}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center text-sm font-black shadow-xs">
                    {initial}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 line-clamp-1">
                      {displayName}
                    </h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 font-bold">
                      <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                      7 Day Streak
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onOpenAuth) onOpenAuth();
                    else onNavigate('profile');
                  }}
                  className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Sign In / Create Account</span>
                </button>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Kids Mode Feature Card */}
            <div
              onClick={() => {
                setIsMobileMenuOpen(false);
                onToggleKidsMode();
              }}
              className="p-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 rounded-2xl shadow-sm cursor-pointer flex items-center justify-between transition-transform active:scale-95"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/30 backdrop-blur-xs flex items-center justify-center text-lg">
                  👶
                </div>
                <div>
                  <h4 className="text-xs font-black">Kids Light World</h4>
                  <p className="text-[11px] font-bold opacity-90">Safe Learning & Fun Games</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-900" />
            </div>

            {/* Primary Navigation Sections */}
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 pb-1">
                Navigation Hub
              </p>
              {[
                { s: 'home' as ScreenType, label: 'Home Page', icon: Sparkles, color: 'text-sky-600' },
                { s: 'learn' as ScreenType, label: 'Learn & Phonics', icon: BookOpen, color: 'text-blue-600' },
                { s: 'play' as ScreenType, label: 'Play Arcade', icon: Gamepad2, color: 'text-emerald-600' },
                { s: 'practice' as ScreenType, label: 'Practice Lab', icon: PenTool, color: 'text-indigo-600' },
                { s: 'poetry' as ScreenType, label: 'Urdu Poetry & Shayari', icon: Feather, color: 'text-rose-600' },
                { s: 'stories' as ScreenType, label: 'Stories & Fables', icon: BookmarkCheck, color: 'text-amber-600' },
                { s: 'videos' as ScreenType, label: 'Video Lessons', icon: Video, color: 'text-red-600' },
                { s: 'shorts' as ScreenType, label: 'Shorts & Wisdom', icon: Video, color: 'text-purple-600' },
                { s: 'daily' as ScreenType, label: 'Daily Sparks', icon: Calendar, color: 'text-teal-600' },
                { s: 'explore' as ScreenType, label: 'Explore All Collections', icon: Compass, color: 'text-slate-700' },
                { s: 'about' as ScreenType, label: 'About Us (ہمارے بارے میں)', icon: Info, color: 'text-sky-700' },
              ].map((item) => {
                const isActive = currentScreen === item.s;
                const Icon = item.icon;
                return (
                  <button
                    key={item.s}
                    onClick={() => handleNavClick(item.s)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-sky-50 text-sky-900 font-black'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-sky-600" />}
                  </button>
                );
              })}
            </div>

            {/* Utility Tools & Console */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 pb-1">
                Utilities & Socials
              </p>

              {onOpenAchievements && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenAchievements();
                  }}
                  className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-amber-900 hover:bg-amber-50"
                >
                  <Trophy className="w-4 h-4 text-amber-600 fill-amber-400" />
                  <span>Achievements & Badges</span>
                </button>
              )}

              {onOpenCacheCleaner && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenCacheCleaner();
                  }}
                  className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-amber-900 hover:bg-amber-50"
                >
                  <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
                  <span>Free Memory & Clear Cache</span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  reloadApp(true);
                }}
                className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-sky-800 hover:bg-sky-50"
              >
                <RotateCcw className="w-4 h-4 text-sky-600" />
                <span>Reload App (ایپ ری لوڈ کریں)</span>
              </button>

              {isAdmin && (
                <>
                  <button
                    onClick={() => handleNavClick('blogger')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-sky-800 hover:bg-sky-50"
                  >
                    <Globe className="w-4 h-4 text-sky-600" />
                    <span>Blogger Chat (15)</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('admin')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <ShieldCheck className="w-4 h-4 text-slate-600" />
                    <span>Admin Console</span>
                  </button>
                </>
              )}

              {/* YouTube Channel Link */}
              <a
                href="https://www.youtube.com/@EntertheWorldofLight"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50"
              >
                <div className="flex items-center gap-2">
                  <span>▶️</span>
                  <span>YouTube Channel</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              {/* WhatsApp Channel Link */}
              <a
                href="https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold text-emerald-800 hover:bg-emerald-50"
              >
                <div className="flex items-center gap-2">
                  <span>💬</span>
                  <span>WhatsApp Community</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              {/* Download the App inside Mobile Drawer */}
              <PWAInstallButton
                variant="menu"
                label="Download the App"
                onAfterClick={() => setIsMobileMenuOpen(false)}
              />

              {/* Promote & Share App Modal Trigger */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsPromoteModalOpen(true);
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  <span>Promote App (ایپ شیئر کریں)</span>
                </div>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Share</span>
              </button>
            </div>

            {/* Close Button at bottom */}
            <div className="pt-2">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
              >
                Close Menu (بند کریں)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive App Promotion & Viral Sharing Modal */}
      {isPromoteModalOpen && (
        <Suspense fallback={null}>
          <AppPromotionModal
            isOpen={isPromoteModalOpen}
            onClose={() => setIsPromoteModalOpen(false)}
          />
        </Suspense>
      )}

      {/* Install App Modal (Triggered from Desktop More... Menu) */}
      {isInstallModalOpen && (
        <Suspense fallback={null}>
          <InstallAppModal
            isOpen={isInstallModalOpen}
            onClose={() => setIsInstallModalOpen(false)}
          />
        </Suspense>
      )}
    </header>
  );
};

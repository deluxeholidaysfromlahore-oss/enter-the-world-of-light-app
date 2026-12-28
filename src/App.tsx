/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { User } from 'firebase/auth';
import { ScreenType, ContentItem } from './types';
import { StoryLanguageCode } from './types/stories';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { Header } from './components/common/Header';
import { AppSubNav } from './components/common/AppSubNav';
import { BottomNav } from './components/common/BottomNav';
import { BrandLogo } from './components/common/BrandLogo';
import { HomeScreen } from './components/screens/HomeScreen';
import { SEOHead } from './components/common/SEOHead';
import { FooterSocialLinks } from './components/common/FooterSocialLinks';

// Code-split secondary screens & heavy modals with transient-network retry protection
const SplashScreen = lazyWithRetry(() => import('./components/screens/SplashScreen').then((m) => ({ default: m.SplashScreen })));
const LearnScreen = lazyWithRetry(() => import('./components/screens/LearnScreen').then((m) => ({ default: m.LearnScreen })));
const PlayScreen = lazyWithRetry(() => import('./components/screens/PlayScreen').then((m) => ({ default: m.PlayScreen })));
const PracticeScreen = lazyWithRetry(() => import('./components/screens/PracticeScreen').then((m) => ({ default: m.PracticeScreen })));
const ExploreScreen = lazyWithRetry(() => import('./components/screens/ExploreScreen').then((m) => ({ default: m.ExploreScreen })));
const PoetryScreen = lazyWithRetry(() => import('./components/screens/PoetryScreen').then((m) => ({ default: m.PoetryScreen })));
const StoriesScreen = lazyWithRetry(() => import('./components/screens/StoriesScreen').then((m) => ({ default: m.StoriesScreen })));
const VideosScreen = lazyWithRetry(() => import('./components/screens/VideosScreen').then((m) => ({ default: m.VideosScreen })));
const ShortsScreen = lazyWithRetry(() => import('./components/screens/ShortsScreen').then((m) => ({ default: m.ShortsScreen })));
const DailyScreen = lazyWithRetry(() => import('./components/screens/DailyScreen').then((m) => ({ default: m.DailyScreen })));
const ProfileScreen = lazyWithRetry(() => import('./components/screens/ProfileScreen').then((m) => ({ default: m.ProfileScreen })));
const KidsModeScreen = lazyWithRetry(() => import('./components/screens/KidsModeScreen').then((m) => ({ default: m.KidsModeScreen })));
const AIAssistantScreen = lazyWithRetry(() => import('./components/screens/AIAssistantScreen').then((m) => ({ default: m.AIAssistantScreen })));
const AdminPanelScreen = lazyWithRetry(() => import('./components/screens/AdminPanelScreen').then((m) => ({ default: m.AdminPanelScreen })));
const AboutScreen = lazyWithRetry(() => import('./components/screens/AboutScreen').then((m) => ({ default: m.AboutScreen })));
const BloggerChatScreen = lazyWithRetry(() => import('./components/chat/BloggerChatScreen').then((m) => ({ default: m.BloggerChatScreen })));
const AdminLockGate = lazyWithRetry(() => import('./components/common/AdminLockGate').then((m) => ({ default: m.AdminLockGate })));
const ReaderModal = lazyWithRetry(() => import('./components/common/ReaderModal').then((m) => ({ default: m.ReaderModal })));
const VideoPlayerModal = lazyWithRetry(() => import('./components/common/VideoPlayerModal').then((m) => ({ default: m.VideoPlayerModal })));
const SearchModal = lazyWithRetry(() => import('./components/common/SearchModal').then((m) => ({ default: m.SearchModal })));
const NotificationModal = lazyWithRetry(() => import('./components/common/NotificationModal').then((m) => ({ default: m.NotificationModal })));
const AuthModal = lazyWithRetry(() => import('./components/common/AuthModal').then((m) => ({ default: m.AuthModal })));
const JoinUsModal = lazyWithRetry(() => import('./components/common/JoinUsModal').then((m) => ({ default: m.JoinUsModal })));
const CacheCleanerModal = lazyWithRetry(() => import('./components/common/CacheCleanerModal').then((m) => ({ default: m.CacheCleanerModal })));
const DailyWisdomToast = lazyWithRetry(() => import('./components/common/DailyWisdomToast').then((m) => ({ default: m.DailyWisdomToast })));
const DailyStoryToast = lazyWithRetry(() => import('./components/common/DailyStoryToast').then((m) => ({ default: m.DailyStoryToast })));

// Services
import {
  subscribeToAuth,
  getFavorites,
  addFavorite,
  removeFavorite,
  logWatchHistory,
} from './services/firebase';
import {
  AdminInviteRecord,
  checkIsAuthorizedAdmin,
  listAdminInvites,
} from './services/adminSecurity';
import { dailyWisdomService, DailyWisdomSnapshot } from './services/dailyWisdomService';
import {
  dailyStorySpotlightService,
  DailyStorySpotlightSnapshot,
} from './services/dailyStorySpotlightService';
import { readingProgressService } from './services/readingProgressService';

const VALID_SCREENS: ScreenType[] = [
  'splash',
  'home',
  'learn',
  'play',
  'practice',
  'explore',
  'poetry',
  'stories',
  'videos',
  'shorts',
  'daily',
  'profile',
  'kids',
  'ai',
  'blogger',
  'admin',
  'about',
];

function resolveScreenFromLocation(): ScreenType {
  if (typeof window === 'undefined') return 'home';
  try {
    const url = new URL(window.location.href);
    const paramScreen = (
      url.searchParams.get('screen') ||
      url.searchParams.get('page') ||
      ''
    )
      .toLowerCase()
      .trim();

    if (paramScreen && VALID_SCREENS.includes(paramScreen as ScreenType)) {
      return paramScreen as ScreenType;
    }

    const segments = url.pathname
      .toLowerCase()
      .split('/')
      .filter(Boolean);

    if (segments.length > 0) {
      const firstSegment = segments[0];
      if (firstSegment === 'kids') return 'kids';
      if (VALID_SCREENS.includes(firstSegment as ScreenType)) {
        return firstSegment as ScreenType;
      }
    }

    const tabParam = (url.searchParams.get('tab') || '').toLowerCase().trim();
    if (tabParam && VALID_SCREENS.includes(tabParam as ScreenType)) {
      return tabParam as ScreenType;
    }
  } catch {}
  return 'home';
}

function resolveStoryRouteFromLocation(): {
  categoryCode: string | null;
  storyCode: string | null;
  language?: StoryLanguageCode | null;
} {
  if (typeof window === 'undefined') return { categoryCode: null, storyCode: null, language: null };
  try {
    const parsedUrl = new URL(window.location.href);
    const rawLang = (parsedUrl.searchParams.get('lang') || '').toLowerCase().trim();
    const language: StoryLanguageCode | null =
      rawLang === 'en' || rawLang === 'ur' || rawLang === 'rmu' ? rawLang : null;

    const segments = parsedUrl.pathname
      .split('/')
      .map((s) => s.trim())
      .filter(Boolean);

    if (segments[0]?.toLowerCase() === 'stories') {
      if (segments[1]?.toLowerCase() === 'category' && segments[2]) {
        const match = /^C-\d{3}$/i.exec(segments[2]);
        if (match) {
          return { categoryCode: match[0].toUpperCase(), storyCode: null, language };
        }
      }
      if (segments[1]) {
        const storyMatch = /^CS-\d{3}$/i.exec(segments[1]);
        if (storyMatch) {
          return { categoryCode: null, storyCode: storyMatch[0].toUpperCase(), language };
        }
        const catMatch = /^C-\d{3}$/i.exec(segments[1]);
        if (catMatch) {
          return { categoryCode: catMatch[0].toUpperCase(), storyCode: null, language };
        }
      }
    }
    return { categoryCode: null, storyCode: null, language };
  } catch {}
  return { categoryCode: null, storyCode: null, language: null };
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(() =>
    resolveScreenFromLocation()
  );
  const [isKidsMode, setIsKidsMode] = useState<boolean>(
    () => resolveScreenFromLocation() === 'kids'
  );
  const [storyRoute, setStoryRoute] = useState<{
    categoryCode: string | null;
    storyCode: string | null;
    language?: StoryLanguageCode | null;
  }>(() => resolveStoryRouteFromLocation());
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [adminAccess, setAdminAccess] = useState<{
    isAdmin: boolean;
    isOwner: boolean;
    checking: boolean;
  }>({ isAdmin: false, isOwner: false, checking: false });
  // STRICTLY memory-only (never localStorage/sessionStorage) so every open prompts for the 4-digit PIN
  const [isAdminPinUnlocked, setIsAdminPinUnlocked] = useState(false);
  const [acceptedInviteAlerts, setAcceptedInviteAlerts] = useState<AdminInviteRecord[]>([]);

  const isAdmin = adminAccess.isAdmin;
  const isOwnerAdmin = adminAccess.isOwner;

  // Modals state
  const [activeReaderItem, setActiveReaderItem] = useState<ContentItem | null>(null);
  const [activeVideoItem, setActiveVideoItem] = useState<ContentItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isJoinUsOpen, setIsJoinUsOpen] = useState(false);
  const [isCacheCleanerOpen, setIsCacheCleanerOpen] = useState(false);

  // Daily Wisdom first-visit state
  const [wisdomSnap, setWisdomSnap] = useState<DailyWisdomSnapshot>(() =>
    dailyWisdomService.getSnapshot()
  );

  // Daily Story Spotlight state (opens right after Daily Wisdom is closed)
  const [storySpotlightSnap, setStorySpotlightSnap] = useState<DailyStorySpotlightSnapshot>(() =>
    dailyStorySpotlightService.getSnapshot()
  );

  // Favorites state
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    'poet-1': true,
    'story-1': true,
  });

  // Check for first visit of the calendar day & subscribe to Daily Wisdom + Daily Story updates
  useEffect(() => {
    const initialSnap = dailyWisdomService.checkAndTriggerFirstDailyVisit();
    setWisdomSnap(initialSnap);
    const unsubWisdom = dailyWisdomService.subscribe((snap) => {
      setWisdomSnap(snap);
    });
    const unsubStory = dailyStorySpotlightService.subscribe((snap) => {
      setStorySpotlightSnap(snap);
    });
    const rolloverInterval = window.setInterval(() => {
      dailyWisdomService.checkDayRollover();
      dailyStorySpotlightService.checkDayRollover();
    }, 60 * 1000);
    return () => {
      unsubWisdom();
      unsubStory();
      window.clearInterval(rolloverInterval);
    };
  }, []);

  // Schedule 3rd popup ("Join Us") 12 minutes after the 2 existing popups clear
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (currentUser || isKidsMode || isAuthOpen) return;
    const bothInitialPopupsDone =
      !wisdomSnap.shouldShowBanner && !storySpotlightSnap.shouldShowBanner;
    if (!bothInitialPopupsDone) return;

    const todayKey = new Date().toISOString().slice(0, 10);
    const dismissedKey = `join_us_popup_dismissed_${todayKey}`;
    try {
      if (
        window.localStorage.getItem(dismissedKey) === '1' ||
        window.sessionStorage.getItem(dismissedKey) === '1'
      ) {
        return;
      }
    } catch {
      // ignore storage access issues
    }

    const JOIN_US_DELAY_MS = 12 * 60 * 1000; // 12 minutes (within 10-15 min range)
    const timer = window.setTimeout(() => {
      setIsJoinUsOpen(true);
    }, JOIN_US_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [
    currentUser,
    isKidsMode,
    isAuthOpen,
    wisdomSnap.shouldShowBanner,
    storySpotlightSnap.shouldShowBanner,
  ]);

  const dismissJoinUsForToday = () => {
    setIsJoinUsOpen(false);
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const dismissedKey = `join_us_popup_dismissed_${todayKey}`;
      window.localStorage.setItem(dismissedKey, '1');
      window.sessionStorage.setItem(dismissedKey, '1');
    } catch {
      // ignore storage errors
    }
  };

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const resolved = resolveScreenFromLocation();
      setCurrentScreen(resolved);
      setIsKidsMode(resolved === 'kids');
      setStoryRoute(resolveStoryRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Subscribe to real Firebase Authentication & resolve owner/invited admin access
  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeToAuth(async (user) => {
      if (!active) return;
      setCurrentUser(user);
      setIsAdminPinUnlocked(false);

      if (!user) {
        setAdminAccess({ isAdmin: false, isOwner: false, checking: false });
        setAcceptedInviteAlerts([]);
        return;
      }

      setAdminAccess((prev) => ({ ...prev, checking: true }));
      const resolved = await checkIsAuthorizedAdmin(user);
      if (active) {
        setAdminAccess({
          isAdmin: resolved.isAdmin,
          isOwner: resolved.isOwner,
          checking: false,
        });
      }

      if (active && resolved.isOwner) {
        listAdminInvites()
          .then((list) => {
            if (!active) return;
            setAcceptedInviteAlerts(
              list.filter((inv) => inv.status === 'accepted' && inv.ownerNotified === false)
            );
          })
          .catch(() => {});
      } else if (active) {
        setAcceptedInviteAlerts([]);
      }

      readingProgressService.loadFromFirebase(user.uid).catch(() => {});
      try {
        const userFavs = await getFavorites(user.uid);
        if (active && userFavs && userFavs.length > 0) {
          const favMap: Record<string, boolean> = {};
          userFavs.forEach((f) => {
            favMap[f.contentId] = true;
          });
          setFavorites(favMap);
        }
      } catch (e) {
        console.warn('Could not fetch user favorites from cloud:', e);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const toggleFavorite = async (item: ContentItem) => {
    const isNowFav = !favorites[item.id];
    setFavorites((prev) => ({
      ...prev,
      [item.id]: isNowFav,
    }));

    if (currentUser) {
      try {
        if (isNowFav) {
          await addFavorite(currentUser.uid, item.id, item.category, item.title);
        } else {
          await removeFavorite(currentUser.uid, item.id);
        }
      } catch (err) {
        console.warn('Sync favorite error:', err);
      }
    }
  };

  const handleSelectVideo = (item: ContentItem) => {
    setActiveVideoItem(item);
    if (currentUser) {
      logWatchHistory(currentUser.uid, item.id, item.title, 0, false).catch(() => {});
    }
  };

  // Keyboard shortcut ⌘K / Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const syncBrowserUrl = (screen: ScreenType) => {
    try {
      const targetUrl = screen === 'home' ? '/' : `/${screen}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    } catch {}
  };

  const handleNavigate = (screen: ScreenType) => {
    if (screen === 'kids') {
      setIsKidsMode(true);
    } else {
      setIsKidsMode(false);
    }
    // Re-lock Admin Panel / Blogger whenever navigating away to a public screen
    if (screen !== 'admin' && screen !== 'blogger') {
      setIsAdminPinUnlocked(false);
    }
    setStoryRoute({ categoryCode: null, storyCode: null });
    setCurrentScreen(screen);
    syncBrowserUrl(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStoryDeepLink = (storyCode: string, language?: StoryLanguageCode) => {
    const normalized = storyCode.toUpperCase();
    setIsKidsMode(false);
    setCurrentScreen('stories');
    setStoryRoute({ categoryCode: null, storyCode: normalized, language: language || null });
    try {
      const targetUrl = language ? `/stories/${normalized}?lang=${language}` : `/stories/${normalized}`;
      if (`${window.location.pathname}${window.location.search}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleKidsMode = () => {
    if (!isKidsMode) {
      setIsKidsMode(true);
      setCurrentScreen('kids');
      syncBrowserUrl('kids');
    } else {
      setIsKidsMode(false);
      setCurrentScreen('home');
      syncBrowserUrl('home');
    }
  };

  const screenFallback = (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-500">
      <div className="w-9 h-9 rounded-full border-3 border-sky-200 border-t-sky-600 animate-spin" />
      <p className="text-xs font-bold tracking-wide">Loading module...</p>
    </div>
  );

  // If user chooses Splash Screen preview
  if (currentScreen === 'splash') {
    return (
      <Suspense fallback={screenFallback}>
        <SplashScreen
          onGetStarted={() => setCurrentScreen('home')}
          onSignIn={() => setIsAuthOpen(true)}
        />
        {isAuthOpen && (
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onSuccess={() => {
              setIsAuthOpen(false);
              setCurrentScreen('home');
            }}
          />
        )}
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased">
      {/* Dynamic SEO Meta Tags, Canonical URL & Schema.org JSON-LD */}
      <SEOHead
        currentScreen={currentScreen}
        isKidsMode={isKidsMode}
        storyCode={storyRoute.storyCode}
        categoryCode={storyRoute.categoryCode}
      />

      {/* Global Top Header (Hidden in dedicated Kids Mode for simplified experience) */}
      {!isKidsMode && (
        <Header
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenCacheCleaner={() => setIsCacheCleanerOpen(true)}
          isKidsMode={isKidsMode}
          onToggleKidsMode={handleToggleKidsMode}
          unreadCount={1 + (wisdomSnap.unread ? 1 : 0) + acceptedInviteAlerts.length}
          user={currentUser}
          onOpenAuth={() => setIsAuthOpen(true)}
          isAdmin={isAdmin}
        />
      )}

      {/* Responsive Horizontal Sub-Nav Pill Bar across all screens */}
      {!isKidsMode && (
        <AppSubNav
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          onToggleKidsMode={handleToggleKidsMode}
        />
      )}

      {/* Screen Router with responsive padding for mobile bottom nav */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-28 lg:pb-12">
        <Suspense fallback={screenFallback}>
          {currentScreen === 'home' && (
            <HomeScreen
              onNavigate={handleNavigate}
              onSelectContent={(item) => setActiveReaderItem(item)}
              onSelectPoetry={(item) => setActiveReaderItem(item)}
              onSelectVideo={handleSelectVideo}
              onToggleKidsMode={handleToggleKidsMode}
            />
          )}

          {currentScreen === 'learn' && (
            <LearnScreen
              onSelectContent={(item) => setActiveReaderItem(item)}
            />
          )}

          {currentScreen === 'play' && <PlayScreen />}

          {currentScreen === 'practice' && <PracticeScreen />}

          {currentScreen === 'explore' && (
            <ExploreScreen
              onNavigate={handleNavigate}
              onSelectContent={(item) => setActiveReaderItem(item)}
              onSelectPoetry={(item) => setActiveReaderItem(item)}
              onFavorite={toggleFavorite}
              favorites={favorites}
            />
          )}

          {currentScreen === 'poetry' && (
            <PoetryScreen
              onSelectPoetry={(item) => setActiveReaderItem(item)}
              onFavorite={toggleFavorite}
              favorites={favorites}
            />
          )}

          {currentScreen === 'stories' && (
            <StoriesScreen
              onSelectStory={(item) => setActiveReaderItem(item)}
              onFavorite={toggleFavorite}
              favorites={favorites}
              isAdmin={isAdmin}
              ownerEmail={currentUser?.email || undefined}
              initialCategoryCode={storyRoute.categoryCode}
              initialStoryCode={storyRoute.storyCode}
              initialLanguage={storyRoute.language || null}
              onStoryRouteChange={(categoryCode, storyCode) =>
                setStoryRoute((prev) => ({
                  categoryCode,
                  storyCode,
                  language: prev.language || null,
                }))
              }
            />
          )}

          {currentScreen === 'videos' && (
            <VideosScreen
              onSelectVideo={handleSelectVideo}
            />
          )}

          {currentScreen === 'shorts' && <ShortsScreen />}

          {currentScreen === 'daily' && <DailyScreen />}

          {currentScreen === 'profile' && (
            <ProfileScreen
              onNavigate={handleNavigate}
              user={currentUser}
              onOpenAuth={() => setIsAuthOpen(true)}
              favoritesCount={Object.values(favorites).filter(Boolean).length}
            />
          )}

          {currentScreen === 'kids' && (
            <KidsModeScreen
              onExit={() => {
                setIsKidsMode(false);
                setCurrentScreen('home');
              }}
              onSelectStory={(item) => setActiveReaderItem(item)}
              onSelectContent={(item) => setActiveReaderItem(item)}
              currentUser={currentUser}
              isAdmin={isAdmin}
            />
          )}

          {currentScreen === 'ai' && (
            <AIAssistantScreen
              isKidsMode={isKidsMode}
              onNavigate={handleNavigate}
              isAdmin={isAdmin}
            />
          )}

          {currentScreen === 'blogger' &&
            (isAdmin && isAdminPinUnlocked ? (
              <BloggerChatScreen onNavigate={handleNavigate} />
            ) : (
              <AdminLockGate
                currentUser={currentUser}
                isAuthorizedAdmin={isAdmin}
                isOwnerAdmin={isOwnerAdmin}
                isCheckingAccess={adminAccess.checking}
                onOpenAuth={() => setIsAuthOpen(true)}
                onNavigateHome={() => handleNavigate('home')}
                onUnlocked={() => setIsAdminPinUnlocked(true)}
              />
            ))}

          {currentScreen === 'about' && (
            <AboutScreen
              onNavigate={handleNavigate}
              onToggleKidsMode={handleToggleKidsMode}
            />
          )}

          {currentScreen === 'admin' &&
            (isAdmin && isAdminPinUnlocked ? (
              <AdminPanelScreen
                currentUser={currentUser}
                isOwnerAdmin={isOwnerAdmin}
                onLockAdmin={() => {
                  setIsAdminPinUnlocked(false);
                  handleNavigate('home');
                }}
                onInvitesChanged={(list) =>
                  setAcceptedInviteAlerts(
                    list.filter((inv) => inv.status === 'accepted' && inv.ownerNotified === false)
                  )
                }
              />
            ) : (
              <AdminLockGate
                currentUser={currentUser}
                isAuthorizedAdmin={isAdmin}
                isOwnerAdmin={isOwnerAdmin}
                isCheckingAccess={adminAccess.checking}
                onOpenAuth={() => setIsAuthOpen(true)}
                onNavigateHome={() => handleNavigate('home')}
                onUnlocked={() => setIsAdminPinUnlocked(true)}
              />
            ))}
        </Suspense>
      </main>

      {/* Mobile Fixed Bottom Navigation (Tabs neche ajate hai) */}
      {!isKidsMode && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          onToggleKidsMode={handleToggleKidsMode}
          isAdmin={isAdmin}
        />
      )}

      {/* Global Modals & Drawers (Lazy-mounted only when opened) */}
      <Suspense fallback={null}>
        {activeReaderItem && (
          <ReaderModal
            item={activeReaderItem}
            onClose={() => setActiveReaderItem(null)}
            onFavorite={toggleFavorite}
            isFavorited={!!favorites[activeReaderItem.id]}
          />
        )}

        {activeVideoItem && (
          <VideoPlayerModal
            item={activeVideoItem}
            onClose={() => setActiveVideoItem(null)}
          />
        )}

        {isSearchOpen && (
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onSelectContent={(item) => setActiveReaderItem(item)}
            onNavigate={handleNavigate}
            onSelectStoryCode={handleOpenStoryDeepLink}
          />
        )}

        {isNotificationsOpen && (
          <NotificationModal
            isOpen={isNotificationsOpen}
            onClose={() => setIsNotificationsOpen(false)}
            onNavigateToDaily={() => handleNavigate('daily')}
            acceptedInvites={isOwnerAdmin ? acceptedInviteAlerts : []}
            onOpenAdmin={isOwnerAdmin ? () => handleNavigate('admin') : undefined}
          />
        )}

        {isAuthOpen && (
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onSuccess={() => setIsAuthOpen(false)}
          />
        )}

        {isJoinUsOpen && !currentUser && (
          <JoinUsModal
            isOpen={isJoinUsOpen}
            onClose={dismissJoinUsForToday}
            onSuccess={dismissJoinUsForToday}
          />
        )}

        {isCacheCleanerOpen && (
          <CacheCleanerModal
            isOpen={isCacheCleanerOpen}
            onClose={() => setIsCacheCleanerOpen(false)}
          />
        )}

        {!isKidsMode && wisdomSnap.shouldShowBanner && (
          <DailyWisdomToast
            snapshot={wisdomSnap}
            onDismiss={() => dailyStorySpotlightService.triggerAfterWisdomDismiss()}
            onMarkRead={() => dailyStorySpotlightService.triggerAfterWisdomDismiss()}
            onNavigateToDaily={() => {
              dailyWisdomService.markAsRead();
              handleNavigate('daily');
            }}
          />
        )}

        {!isKidsMode &&
          !wisdomSnap.shouldShowBanner &&
          storySpotlightSnap.shouldShowBanner && (
            <DailyStoryToast
              snapshot={storySpotlightSnap}
              onOpenStory={(storyCode, language) =>
                handleOpenStoryDeepLink(storyCode, language)
              }
            />
          )}
      </Suspense>

      {/* Quick Nav Footer Bar for Development & Exploration */}
      {!isKidsMode && (
        <footer className="w-full bg-white border-t border-slate-200/90 mt-10 py-8 text-sm text-slate-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-3.5 text-center md:text-left">
              <BrandLogo size="md" showText={false} className="shrink-0" />
              <div>
                <p className="font-bold text-base text-slate-900">
                  Enter the World of Light & Laughter
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                  Learn • Play • Practice &bull; Read • Listen • Explore
                </p>
                <FooterSocialLinks className="mt-2.5" />
              </div>
            </div>

            {/* Quick Screen Switcher for reviewing all screens */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-2xl">
              <span className="text-xs uppercase font-extrabold text-slate-400 mr-1.5">
                Screens:
              </span>
              {[
                { s: 'splash', label: 'Splash' },
                { s: 'home', label: 'Home' },
                { s: 'learn', label: 'Learn' },
                { s: 'play', label: 'Play' },
                { s: 'practice', label: 'Practice' },
                { s: 'explore', label: 'Explore' },
                { s: 'poetry', label: 'Poetry' },
                { s: 'stories', label: 'Stories' },
                { s: 'videos', label: 'Videos' },
                { s: 'shorts', label: 'Shorts' },
                { s: 'daily', label: 'Daily' },
                { s: 'profile', label: 'Profile' },
                { s: 'kids', label: 'Kids Mode' },
                { s: 'ai', label: 'AI Assistant' },
                { s: 'about', label: 'About Us' },
                ...(isAdmin
                  ? [
                      { s: 'blogger', label: 'Blogger Chat (15)' },
                      { s: 'admin', label: 'Admin Console' },
                    ]
                  : []),
              ].map((item) => (
                <button
                  key={item.s}
                  onClick={() => handleNavigate(item.s as ScreenType)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentScreen === item.s
                      ? 'bg-sky-600 text-white shadow-xs font-extrabold'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

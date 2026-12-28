import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe,
  Image as ImageIcon,
  Layers,
  Loader2,
  LogOut,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Upload,
  AlertCircle,
  Film,
  X,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  getCachedDriveToken,
  initDriveAuth,
  logoutDrive,
  signInWithGoogleBloggerAndDrive,
} from '../../services/googleDriveService';
import { saveBloggerRecord } from '../../services/bloggerService';
import { YouTubeShortsPromoStudio } from './YouTubeShortsPromoStudio';
import { KidsModeShortsPromoStudio } from './KidsModeShortsPromoStudio';

type StoryLang = 'en' | 'ur' | 'rmu';

interface CatalogStory {
  storyCode: string;
  categoryCode: string;
  categoryNameEn: string;
  categoryNameUr: string;
  categoryNameRmu: string;
  ageGroup: string;
  titles: { en: string; ur: string; rmu: string };
  morals: { en: string; ur: string; rmu: string };
  wordCounts: { en: number; ur: number; rmu: number; combined: number };
  hasImage: boolean;
  backendImagePath: string | null;
}

interface LedgerEntry {
  key: string;
  storyCode: string;
  language: StoryLang;
  blogId: string;
  blogDomain: string;
  postId: string;
  postUrl: string;
  title: string;
  wordCount: number;
  publicImageUrl: string | null;
  publishedAt: string;
}

interface PreviewPackage {
  storyCode: string;
  language: StoryLang;
  blogId: string;
  blogDomain: string;
  title: string;
  labels: string[];
  publicImageUrl: string;
  wordCount: number;
  meets2026Standard: boolean;
  html: string;
}

const BLOG_OPTIONS = [
  {
    id: '5550406854147347257',
    label: 'Enter the World of Light & Laughter (Office Blog — Recommended)',
    domain: 'https://entertheworldoflightandlaughter.blogspot.com',
  },
  {
    id: '3870971020533851761',
    label: 'Enter the World of Light - Kids Mode (Secondary Blog)',
    domain: 'https://entertheworldoflightinsights.blogspot.com',
  },
];

export const StoriesBloggerStudio: React.FC = () => {
  const [oauthUser, setOauthUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(() => getCachedDriveToken());
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [studioTab, setStudioTab] = useState<'kids_shorts' | 'shorts' | 'blogger'>('kids_shorts');
  const [stories, setStories] = useState<CatalogStory[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [ledger, setLedger] = useState<Record<string, LedgerEntry>>({});
  const [driveCache, setDriveCache] = useState<Record<string, any>>({});
  const [selectedBlogId, setSelectedBlogId] = useState<string>(BLOG_OPTIONS[0].id);
  const [filterMode, setFilterMode] = useState<'with_image' | 'all'>('with_image');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDriveSyncing, setIsDriveSyncing] = useState(false);
  const [driveSyncProgress, setDriveSyncProgress] = useState<string | null>(null);
  const [isResettingLedger, setIsResettingLedger] = useState(false);
  const [confirmResetLedger, setConfirmResetLedger] = useState(false);

  const [publishingKey, setPublishingKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [previewPkg, setPreviewPkg] = useState<PreviewPackage | null>(null);
  const [confirmRequest, setConfirmRequest] = useState<{
    story: CatalogStory;
    langs: StoryLang[];
  } | null>(null);

  useEffect(() => {
    const unsub = initDriveAuth(
      (user, token) => {
        setOauthUser(user);
        setAccessToken(token);
      },
      () => {
        setOauthUser(null);
        setAccessToken(null);
      }
    );
    return () => unsub();
  }, []);

  const loadAll = async (tokenOverride?: string | null) => {
    setIsLoading(true);
    try {
      const tok = tokenOverride || accessToken || getCachedDriveToken();
      const [catRes, statusRes] = await Promise.all([
        fetch('/api/stories/backend-catalog'),
        fetch('/api/stories/blogger-status', {
          headers: tok ? { Authorization: `Bearer ${tok}` } : undefined,
        }),
      ]);
      const catData = await catRes.json();
      const statusData = await statusRes.json();
      if (catData.success) {
        setStories(catData.stories || []);
        setSummary(catData.summary || null);
      }
      if (statusData.success) {
        setLedger(statusData.ledger || {});
        setDriveCache(statusData.driveImageCache || {});
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err?.message || 'Failed to load catalog' });
    } finally {
      setIsLoading(false);
    }
  };

  const autoDriveSyncedCountRef = useRef<number>(-1);
  const autoBloggerSyncedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    const token = accessToken || getCachedDriveToken();
    if (token && autoBloggerSyncedTokenRef.current !== token) {
      autoBloggerSyncedTokenRef.current = token;
      void loadAll(token);
      return;
    }
    const readyCount = Number(summary?.totalWithImages || 0);
    const cachedCount = Object.keys(driveCache).length;
    if (
      studioTab === 'blogger' &&
      token &&
      !isLoading &&
      !isDriveSyncing &&
      readyCount > cachedCount &&
      autoDriveSyncedCountRef.current !== readyCount
    ) {
      autoDriveSyncedCountRef.current = readyCount;
      void handleSyncToDriveForAppsScript();
    }
  }, [studioTab, accessToken, isLoading, summary?.totalWithImages, Object.keys(driveCache).length]);

  const handleGoogleConnect = async () => {
    setIsSigningIn(true);
    setStatusMessage(null);
    try {
      const { user, accessToken: tok } = await signInWithGoogleBloggerAndDrive();
      setOauthUser(user);
      setAccessToken(tok);
      setStatusMessage({
        type: 'success',
        text: `Google Blogger & Drive connected (${user.email}). Ready for direct publishing!`,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Google Sign-In failed or was cancelled.',
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleDisconnect = async () => {
    await logoutDrive();
    setOauthUser(null);
    setAccessToken(null);
  };

  const handleSyncBackendNow = async () => {
    setIsSyncing(true);
    try {
      await fetch('/api/stories/sync-backend', { method: 'POST' });
      await loadAll();
      setStatusMessage({ type: 'success', text: 'Stories & character images synced cleanly.' });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err?.message || 'Sync failed' });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSyncToDriveForAppsScript = async () => {
    const token = accessToken || getCachedDriveToken();
    if (!token) {
      setStatusMessage({
        type: 'error',
        text: 'Please click "Sign in with Google (Blogger + Drive)" first so story images and catalog JSON can be saved to Google Drive.',
      });
      return;
    }

    setIsDriveSyncing(true);
    setStatusMessage(null);
    setDriveSyncProgress('Starting batch upload of ready stories & images to Google Drive...');

    try {
      let pending = 1;
      let batch = 0;
      let lastData: any = null;

      while (pending > 0 && batch < 20) {
        batch++;
        const res = await fetch('/api/stories/drive-sync-catalog', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ maxImages: 25 }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || `Drive sync failed on batch ${batch}`);
        }
        lastData = data;
        pending = Number(data.pendingImagesUpload ?? 0);
        setDriveSyncProgress(
          `Batch ${batch}: ${data.totalReadyStories} ready stories cached on Drive (${pending} images remaining)...`
        );
        if (data.newlyUploadedImages === 0 && pending > 0) {
          break;
        }
      }

      await loadAll();
      setStatusMessage({
        type: 'success',
        text: `Google Drive 24/7 Sync Complete! ${lastData?.totalReadyStories ?? 0} stories + images saved in stories_blogger_catalog_ready.json (Folder ID: 1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4) for Apps Script auto-posting.`,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed syncing stories & images to Google Drive.',
      });
    } finally {
      setIsDriveSyncing(false);
      setDriveSyncProgress(null);
    }
  };

  const handleResetLedger = async () => {
    setConfirmResetLedger(false);
    setIsResettingLedger(true);
    try {
      const res = await fetch('/api/stories/blogger-reset-ledger', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed resetting ledger');
      }
      await loadAll();
      setStatusMessage({
        type: 'success',
        text: 'Story Blogger ledger reset cleanly — ready to publish fresh from CS-001.',
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Reset ledger failed',
      });
    } finally {
      setIsResettingLedger(false);
    }
  };

  const handlePreview = async (storyCode: string, language: StoryLang) => {
    try {
      const res = await fetch('/api/stories/blogger-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storyCode, language, blogId: selectedBlogId }),
      });
      const data = await res.json();
      if (data.success && data.package) {
        setPreviewPkg(data.package);
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Preview failed' });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err?.message || 'Preview error' });
    }
  };

  const executePublish = async (story: CatalogStory, langs: StoryLang[]) => {
    setConfirmRequest(null);
    let token = accessToken || getCachedDriveToken();
    if (!token) {
      setStatusMessage({
        type: 'error',
        text: 'Please connect Google Blogger & Drive first using the Sign in with Google button above.',
      });
      return;
    }

    const publishedResults: string[] = [];
    for (const lang of langs) {
      setPublishingKey(`${story.storyCode}-${lang}`);
      try {
        const res = await fetch('/api/stories/blogger-publish', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            storyCode: story.storyCode,
            language: lang,
            blogId: selectedBlogId,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || `Failed publishing ${story.storyCode} (${lang.toUpperCase()})`);
        }

        const entry: LedgerEntry = data.entry;
        publishedResults.push(
          `${lang.toUpperCase()}: ${data.alreadyPublished ? 'Already Live' : 'Published'} (ID ${entry.postId})`
        );

        // Mirror metadata to Firestore /bloggerPosts if signed in as verified owner
        if (
          oauthUser?.emailVerified &&
          oauthUser?.email?.toLowerCase().trim() === 'deluxeholidaysfromlahore@gmail.com'
        ) {
          try {
            await saveBloggerRecord({
              id: `story_${entry.storyCode}_${entry.language}`,
              type: 'post',
              title: entry.title.slice(0, 250),
              titleUrdu: lang === 'ur' ? story.titles.ur : story.titles.ur || '',
              slug: `${entry.storyCode.toLowerCase()}-${entry.language}`,
              category: story.categoryNameEn,
              labels: ['Kids Mode', 'Stories', lang.toUpperCase(), entry.storyCode],
              youtubeShortId: '',
              relatedContentId: entry.storyCode,
              summary: `${story.morals[lang]} (${entry.wordCount} words)`,
              contentHtml: `<p>${entry.title}</p><p><a href="${entry.postUrl}">${entry.postUrl}</a></p>`,
              status: 'published',
              bloggerUrl: entry.postUrl,
              publishedAt: entry.publishedAt,
              createdAt: entry.publishedAt,
              updatedAt: new Date().toISOString(),
            });
          } catch {
            // Live Blogger publish already succeeded; Firestore mirror is best-effort
          }
        }
      } catch (err: any) {
        setStatusMessage({
          type: 'error',
          text: `${story.storyCode} (${lang.toUpperCase()}): ${err?.message || 'Publish failed'}`,
        });
        setPublishingKey(null);
        await loadAll();
        return;
      }
    }

    setPublishingKey(null);
    await loadAll();
    setStatusMessage({
      type: 'success',
      text: `${story.storyCode} completed — ${publishedResults.join(' | ')}`,
    });
  };

  const filteredStories = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return stories
      .filter((s) => (filterMode === 'with_image' ? s.hasImage : true))
      .filter((s) => {
        if (!q) return true;
        return (
          s.storyCode.toLowerCase().includes(q) ||
          s.titles.en.toLowerCase().includes(q) ||
          s.titles.rmu.toLowerCase().includes(q) ||
          s.titles.ur.includes(searchTerm.trim()) ||
          s.categoryNameEn.toLowerCase().includes(q)
        );
      })
      .slice(0, 60);
  }, [stories, filterMode, searchTerm]);

  const totalPublishedCount = Object.keys(ledger).length;

  return (
    <div className="space-y-6">
      {/* 1. OAuth Connection Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-indigo-950 text-white rounded-3xl p-6 border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300 bg-sky-500/15 px-3 py-1 rounded-full border border-sky-400/30">
              <Globe className="w-3.5 h-3.5" />
              <span>Stories → Blogger 2026 Studio (Direct + 24/7 Apps Script Drive Sync)</span>
            </span>
            <h3 className="text-xl font-black text-white">
              Publish 500+ Word Bilingual &amp; Urdu Stories or Sync All to Drive for 24/7 Auto-Posting
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Publish directly to Office Blog (<code className="text-sky-200">5550406854147347257</code>) OR sync all ready images &amp; catalog JSON to Google Drive once so Apps Script auto-posts 1 language per night (10–11 PM PKT) under a strict EN → UR → RMU 3-language lock alongside YouTube Shorts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {accessToken && oauthUser ? (
              <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/40 rounded-2xl px-4 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="text-left">
                  <div className="text-xs font-bold text-emerald-200">Blogger + Drive Connected</div>
                  <div className="text-[11px] text-emerald-300/90">{oauthUser.email}</div>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="ml-2 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  title="Sign out Google OAuth"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleGoogleConnect}
                disabled={isSigningIn}
                className="inline-flex items-center gap-3 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md border border-slate-300 cursor-pointer disabled:opacity-60 transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                <span>{isSigningIn ? 'Connecting...' : 'Sign in with Google (Blogger + Drive)'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Studio Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 w-fit">
        <button
          onClick={() => setStudioTab('kids_shorts')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black cursor-pointer transition-all ${
            studioTab === 'kids_shorts'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-slate-700 hover:bg-white/70'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Kids Mode Shorts 9:16 → Drive</span>
        </button>
        <button
          onClick={() => setStudioTab('shorts')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black cursor-pointer transition-all ${
            studioTab === 'shorts'
              ? 'bg-red-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-white/70'
          }`}
        >
          <Film className="w-4 h-4" />
          <span>YouTube Shorts 9:16 → Drive</span>
        </button>
        <button
          onClick={() => setStudioTab('blogger')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black cursor-pointer transition-all ${
            studioTab === 'blogger'
              ? 'bg-sky-700 text-white shadow-sm'
              : 'text-slate-700 hover:bg-white/70'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Stories → Blogger 2026</span>
        </button>
      </div>

      {studioTab === 'kids_shorts' ? (
        <KidsModeShortsPromoStudio
          accessToken={accessToken}
          oauthUserEmail={oauthUser?.email}
          onConnectGoogle={handleGoogleConnect}
          isSigningIn={isSigningIn}
        />
      ) : studioTab === 'shorts' ? (
        <YouTubeShortsPromoStudio
          stories={stories}
          accessToken={accessToken}
          oauthUserEmail={oauthUser?.email}
          onConnectGoogle={handleGoogleConnect}
          isSigningIn={isSigningIn}
          bloggerLedger={ledger}
          selectedBlogId={selectedBlogId}
        />
      ) : (
        <>
          {/* Status Alert */}
      {statusMessage && (
        <div
          className={`rounded-2xl p-4 border flex items-start justify-between gap-3 text-xs font-semibold ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Summary & Controls Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 uppercase">Total Stories</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{summary?.totalStories ?? stories.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 uppercase">With Images Ready</div>
          <div className="text-2xl font-black text-emerald-700 mt-1">{summary?.totalWithImages ?? 0}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 uppercase">Drive Public Cached</div>
          <div className="text-2xl font-black text-sky-700 mt-1">{Object.keys(driveCache).length}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-500 uppercase">Live Blog Posts</div>
          <div className="text-2xl font-black text-indigo-700 mt-1">{totalPublishedCount}</div>
        </div>
      </div>

      {/* 3. Target Blog & Filter Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="text-xs font-bold text-slate-700">Target Blog:</label>
          <select
            value={selectedBlogId}
            onChange={(e) => setSelectedBlogId(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {BLOG_OPTIONS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterMode('with_image')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                filterMode === 'with_image' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Images Ready ({summary?.totalWithImages ?? 0})
            </button>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                filterMode === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              All Stories ({summary?.totalStories ?? stories.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search CS-001 or title..."
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
            />
          </div>
          <button
            onClick={handleSyncBackendNow}
            disabled={isSyncing || isDriveSyncing}
            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            title="Sync local story catalog and images"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
          <button
            onClick={handleSyncToDriveForAppsScript}
            disabled={isDriveSyncing || isSyncing}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-xs"
            title="Upload all ready story images + stories_blogger_catalog_ready.json to Drive for 24/7 Apps Script"
          >
            {isDriveSyncing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>Sync Ready Stories &amp; Images to Drive (24/7 Apps Script)</span>
          </button>
          <button
            onClick={() => setConfirmResetLedger(true)}
            disabled={isResettingLedger || isDriveSyncing}
            className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            title="Clear local story_blogger_ledger.json to restart from CS-001"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isResettingLedger ? 'animate-spin' : ''}`} />
            <span>Reset Ledger</span>
          </button>
        </div>
      </div>

      {driveSyncProgress && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 text-xs font-semibold text-sky-900 flex items-center gap-2.5">
          <Loader2 className="w-4 h-4 animate-spin text-sky-600 shrink-0" />
          <span>{driveSyncProgress}</span>
        </div>
      )}

      {/* 4. Stories Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        {isLoading ? (
          <div className="p-12 text-center text-slate-500 text-xs flex flex-col items-center gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-sky-600" />
            <span>Loading synced stories catalog...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <th className="py-3 px-4">Story</th>
                  <th className="py-3 px-4">Image</th>
                  <th className="py-3 px-4">English Edition</th>
                  <th className="py-3 px-4">Urdu Edition</th>
                  <th className="py-3 px-4">Roman Urdu Edition</th>
                  <th className="py-3 px-4 text-right">Publish All 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStories.map((story) => {
                  const enEntry = ledger[`${story.storyCode}|en|${selectedBlogId}`];
                  const urEntry = ledger[`${story.storyCode}|ur|${selectedBlogId}`];
                  const rmuEntry = ledger[`${story.storyCode}|rmu|${selectedBlogId}`];

                  const renderLangCell = (lang: StoryLang, entry?: LedgerEntry) => {
                    const isBusy = publishingKey === `${story.storyCode}-${lang}`;
                    return (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handlePreview(story.storyCode, lang)}
                          className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer"
                          title="Preview 500+ words HTML"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Preview</span>
                        </button>
                        {entry?.postUrl ? (
                          <a
                            href={entry.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-lg font-bold flex items-center gap-1"
                            title={`Live Post ID: ${entry.postId}`}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Live</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <button
                            onClick={() => setConfirmRequest({ story, langs: [lang] })}
                            disabled={!story.hasImage || Boolean(publishingKey)}
                            className="px-2.5 py-1 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                          >
                            {isBusy ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Send className="w-3 h-3" />
                            )}
                            <span>Post</span>
                          </button>
                        )}
                      </div>
                    );
                  };

                  return (
                    <tr key={story.storyCode} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 max-w-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-[11px] bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                            {story.storyCode}
                          </span>
                          <span className="text-[11px] text-slate-500 truncate">{story.categoryNameEn}</span>
                        </div>
                        <div className="font-bold text-slate-900 mt-1 truncate">{story.titles.en}</div>
                        <div className="font-urdu text-xs text-amber-800 truncate">{story.titles.ur}</div>
                      </td>
                      <td className="py-3 px-4">
                        {story.hasImage && story.backendImagePath ? (
                          <div className="flex items-center gap-2">
                            <img
                              src={story.backendImagePath}
                              alt={story.titles.en}
                              className="w-11 h-11 rounded-xl object-cover border border-slate-200"
                            />
                            {driveCache[story.storyCode] && (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                Drive OK
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-amber-700 bg-amber-50 px-2 py-1 rounded-lg">
                            <ImageIcon className="w-3 h-3" />
                            <span>Pending</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">{renderLangCell('en', enEntry)}</td>
                      <td className="py-3 px-4">{renderLangCell('ur', urEntry)}</td>
                      <td className="py-3 px-4">{renderLangCell('rmu', rmuEntry)}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setConfirmRequest({ story, langs: ['en', 'ur', 'rmu'] })}
                          disabled={!story.hasImage || Boolean(publishingKey)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>Post 3</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reset Ledger Confirmation Modal */}
      {confirmResetLedger && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-rose-800 font-black text-base">
              <RotateCcw className="w-5 h-5 text-rose-600" />
              <span>Reset Story Blogger Ledger?</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              This clears the local published tracking ledger (<code>story_blogger_ledger.json</code>) so stories start fresh from <strong>CS-001</strong>. Your already-cached Google Drive public images stay safe so nothing has to be re-uploaded.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmResetLedger(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleResetLedger}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Confirm Reset Ledger
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog Modal (Required before external Blogger/Drive writes) */}
      {confirmRequest && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-black text-base">
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <span>Confirm Live Google Blogger Publish</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              This will upload <strong>{confirmRequest.story.storyCode}</strong>&apos;s character image to Google Drive (public view for thumbnail &amp; article) and publish{' '}
              <strong>{confirmRequest.langs.map((l) => l.toUpperCase()).join(', ')}</strong> (500+ word localized post{confirmRequest.langs.length > 1 ? 's' : ''}) to{' '}
              <strong>{BLOG_OPTIONS.find((b) => b.id === selectedBlogId)?.domain}</strong>.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmRequest(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => executePublish(confirmRequest.story, confirmRequest.langs)}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
              >
                Confirm &amp; Publish Live
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HTML & Word-Count Preview Modal */}
      {previewPkg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-600" />
                  <span className="font-black text-sm text-slate-900">{previewPkg.title}</span>
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 flex flex-wrap items-center gap-2">
                  <span className="font-bold text-emerald-700">
                    Word Count: {previewPkg.wordCount} words ({previewPkg.meets2026Standard ? '2026 Ready >= 500' : 'Below 500'})
                  </span>
                  <span>• Target: {previewPkg.blogDomain}</span>
                  <span>• Labels: {previewPkg.labels.join(', ')}</span>
                </div>
              </div>
              <button
                onClick={() => setPreviewPkg(null)}
                className="p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto bg-slate-100">
              <iframe
                srcDoc={previewPkg.html}
                sandbox=""
                title={previewPkg.title}
                className="w-full h-[65vh] border-0 rounded-2xl bg-white"
              />
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};

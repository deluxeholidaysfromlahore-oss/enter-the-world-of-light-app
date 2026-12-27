import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Loader2,
  PauseCircle,
  Search,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  DriveUploadedFile,
  KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
  KIDS_MODE_SHORTS_PARENT_FOLDER_URL,
  KIDS_MODE_SHORTS_SUBFOLDER_NAME,
  ensureDriveSubfolder,
  listDriveFolderFiles,
  upsertBlobToDriveFolder,
  upsertXlsxAsGoogleSheet,
} from '../../services/googleDriveService';

interface KidsModeShortsPromoStudioProps {
  accessToken: string | null;
  oauthUserEmail?: string | null;
  onConnectGoogle: () => void;
  isSigningIn: boolean;
}

interface KidsPosterItem {
  code: string;
  group?: string;
  title: string;
  titleUrdu: string;
  badge: string;
  theme: string;
  fileName: string;
  assetUrl: string;
}

interface PendingPosterItem {
  code: string;
  group: string;
  id: string;
  title: string;
  titleUrdu: string;
  badge: string;
  plannedTheme: string;
  plannedFileName: string;
}

interface OptionalPolishItem {
  code: string;
  fileName: string;
  group: string;
  note: string;
}

interface CompletedRecordPayload {
  status?: string;
  updatedAt?: string;
  totalCompleted?: number;
  countsByGroup?: Record<string, number>;
  posters: KidsPosterItem[];
}

interface PendingRecordPayload {
  status?: string;
  updatedAt?: string;
  totalPending?: number;
  countsByGroup?: Record<string, number>;
  quotaInfo?: {
    model?: string;
    reason?: string;
    nextBatchWindow?: string;
  };
  optionalPolishItems?: OptionalPolishItem[];
  posters: PendingPosterItem[];
}

interface Phase2PosterItem {
  code: string;
  group: string;
  id: string;
  title: string;
  titleUrdu: string;
  emoji?: string;
  exampleWords?: string[];
  plannedTheme: string;
  plannedFileName: string;
  status: string;
  note?: string;
}

interface Phase2RecordPayload {
  recordName?: string;
  executionOrder?: string;
  counts?: {
    englishAZTotal: number;
    englishAZNewWithoutSample: number;
    urduHaroofTotal: number;
    math1to10AlreadyCompleted: number;
    totalNewQueuedAfterPhase1: number;
  };
  math1to10Status?: {
    status: string;
    note: string;
    existingCodes: Array<{ code: string; title: string; titleUrdu: string; fileName: string }>;
  };
  englishAZ: Phase2PosterItem[];
  urduHaroof: Phase2PosterItem[];
}

interface SeoSheetRow {
  code: string;
  fileName: string;
  status: string;
  category: string;
  titleEn: string;
  titleUr: string;
  colorTheme: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  hashtags: string;
  directTopicLink: string;
  topicQuery?: string;
}

interface SeoSheetPayload {
  sheetTitle: string;
  updatedAt: string;
  defaultUrlMode?: 'vercel' | 'dev' | 'published';
  liveAppUrl?: string;
  devAppUrl?: string;
  publishedAppUrl?: string;
  publicAppUrl?: string;
  totalRows: number;
  rows: SeoSheetRow[];
}

interface UrlCheckEntry {
  url: string;
  status: number;
  ok: boolean;
  error?: string;
}

interface UrlCheckResponse {
  vercel?: UrlCheckEntry;
  dev: UrlCheckEntry;
  published: UrlCheckEntry;
  checkedAt: string;
}

const SEO_GOOGLE_SHEET_NAME = 'Kids Mode SEO Master Sheet (Phase 1-3 & Live Links)';
const STATIC_KIDS_SEO_XLSX_URL = '/storage/kids_shorts_promo/kids_mode_seo_master_sheet.xlsx';
const STATIC_KIDS_SEO_CSV_URL = '/storage/kids_shorts_promo/kids_mode_seo_sheet.csv';
const LIVE_VERCEL_APP_URL = 'https://enter-the-world-of-light-app-wv97.vercel.app';

const FALLBACK_POSTERS: KidsPosterItem[] = [
  {
    code: 'KM-001',
    group: 'Main',
    title: 'A for Apple (Sample)',
    titleUrdu: 'اے فار ایپل',
    badge: 'KIDS MODE · LEARN ABC',
    theme: 'Sunny Amber · Sky Blue · Emerald',
    fileName: 'KM-001_A_for_Apple_Short.jpg',
    assetUrl: '/storage/kids_shorts_promo/KM-001_A_for_Apple_Short.jpg?v=2',
  },
];

export const KidsModeShortsPromoStudio: React.FC<KidsModeShortsPromoStudioProps> = ({
  accessToken,
  oauthUserEmail,
  onConnectGoogle,
  isSigningIn,
}) => {
  const [posters, setPosters] = useState<KidsPosterItem[]>(FALLBACK_POSTERS);
  const [pendingItems, setPendingItems] = useState<PendingPosterItem[]>([]);
  const [phase2Data, setPhase2Data] = useState<Phase2RecordPayload | null>(null);
  const [phase2Filter, setPhase2Filter] = useState<'english' | 'urdu' | 'math'>('english');
  const [polishItems, setPolishItems] = useState<OptionalPolishItem[]>([]);
  const [seoRows, setSeoRows] = useState<SeoSheetRow[]>([]);
  const [seoUrlMode, setSeoUrlMode] = useState<'vercel' | 'dev' | 'published'>('vercel');
  const [urlStatus, setUrlStatus] = useState<UrlCheckResponse | null>(null);
  const [isCheckingUrls, setIsCheckingUrls] = useState<boolean>(false);
  const [seoSearch, setSeoSearch] = useState<string>('');
  const [seoStatusFilter, setSeoStatusFilter] = useState<string>('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isCreatingSheet, setIsCreatingSheet] = useState<boolean>(false);
  const [createdSheetFile, setCreatedSheetFile] = useState<DriveUploadedFile | null>(null);
  const [quotaNote, setQuotaNote] = useState<string>('');
  const [recordTab, setRecordTab] = useState<'completed' | 'pending' | 'sheet'>('completed');
  const [targetTotal, setTargetTotal] = useState<number>(88);
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [selectedCode, setSelectedCode] = useState<string>('KL-01');
  const [isLoadingManifest, setIsLoadingManifest] = useState<boolean>(true);
  const [isBulkUploading, setIsBulkUploading] = useState(false);
  const [uploadingCode, setUploadingCode] = useState<string | null>(null);
  const [downloadingCode, setDownloadingCode] = useState<string | null>(null);
  const [targetFolder, setTargetFolder] = useState<DriveUploadedFile | null>(null);
  const [driveFilesByName, setDriveFilesByName] = useState<Record<string, DriveUploadedFile>>({});
  const [bulkProgress, setBulkProgress] = useState<{
    done: number;
    total: number;
    uploaded: number;
    skipped: number;
    failed: number;
    currentTitle: string;
  } | null>(null);
  const [statusAlert, setStatusAlert] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const pauseRequestedRef = useRef(false);
  const autoSyncDoneRef = useRef(false);

  const refreshUrlStatus = async () => {
    setIsCheckingUrls(true);
    try {
      const res = await fetch('/api/kids-shorts/check-url-status', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as UrlCheckResponse;
        setUrlStatus(data);
      }
    } catch {
      // Ignore transient network check errors
    } finally {
      setIsCheckingUrls(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadSeoByMode = async (mode: 'vercel' | 'dev' | 'published') => {
      try {
        const res = await fetch(`/api/kids-shorts/seo-sheet.json?mode=${mode}`, {
          cache: 'no-store',
        });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const seoData = (await res.json()) as SeoSheetPayload;
          if (active && Array.isArray(seoData.rows)) {
            setSeoRows(seoData.rows);
          }
          return;
        }
      } catch {
        // fallback to static JSON below
      }
      try {
        const staticRes = await fetch('/storage/kids_shorts_promo/kids_mode_seo_sheet.json', {
          cache: 'no-store',
        });
        if (staticRes.ok) {
          const seoData = (await staticRes.json()) as SeoSheetPayload;
          if (active && Array.isArray(seoData.rows)) {
            setSeoRows(seoData.rows);
          }
        }
      } catch {
        // Ignore
      }
    };
    void loadSeoByMode(seoUrlMode);
    return () => {
      active = false;
    };
  }, [seoUrlMode]);

  useEffect(() => {
    let active = true;
    const loadRecords = async () => {
      try {
        const [compRes, pendRes, phase2Res] = await Promise.all([
          fetch('/storage/kids_shorts_promo/completed_record.json', { cache: 'no-store' }),
          fetch('/storage/kids_shorts_promo/pending_record.json', { cache: 'no-store' }),
          fetch('/storage/kids_shorts_promo/phase2_individual_posters_record.json', {
            cache: 'no-store',
          }),
        ]);
        if (!compRes.ok) throw new Error(`Completed record HTTP ${compRes.status}`);
        const compData = (await compRes.json()) as CompletedRecordPayload;
        const pendData = pendRes.ok
          ? ((await pendRes.json()) as PendingRecordPayload)
          : null;
        const p2Data = phase2Res.ok
          ? ((await phase2Res.json()) as Phase2RecordPayload)
          : null;
        if (!active) return;
        setPhase2Data(p2Data);
        const completedList = Array.isArray(compData.posters) ? compData.posters : [];
        const nextPendingList = pendData && Array.isArray(pendData.posters) ? pendData.posters : [];
        if (completedList.length > 0) {
          setPosters(completedList);
          setSelectedCode((prev) =>
            completedList.some((p) => p.code === prev) ? prev : completedList[0].code
          );
        }
        setPendingItems(nextPendingList);
        setPolishItems(
          pendData && Array.isArray(pendData.optionalPolishItems)
            ? pendData.optionalPolishItems
            : []
        );
        setQuotaNote(pendData?.quotaInfo?.nextBatchWindow || '');
        setTargetTotal(completedList.length + nextPendingList.length || 88);
      } catch (err: any) {
        if (!active) return;
        setStatusAlert({
          type: 'error',
          text: err?.message || 'Could not load completed/pending records.',
        });
      } finally {
        if (active) setIsLoadingManifest(false);
      }
    };
    void loadRecords();
    void refreshUrlStatus();
    return () => {
      active = false;
    };
  }, []);

  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    posters.forEach((p) => {
      const g = p.group || 'Main';
      counts.set(g, (counts.get(g) || 0) + 1);
    });
    return [
      { key: 'All', label: `All (${posters.length})` },
      ...Array.from(counts.entries()).map(([key, count]) => ({
        key,
        label: `${key} (${count})`,
      })),
    ];
  }, [posters]);

  const filteredPosters = useMemo(() => {
    if (selectedGroup === 'All') return posters;
    return posters.filter((p) => (p.group || 'Main') === selectedGroup);
  }, [posters, selectedGroup]);

  const filteredSeoRows = useMemo(() => {
    const q = seoSearch.trim().toLowerCase();
    return seoRows.filter((row) => {
      if (seoStatusFilter !== 'All' && row.status !== seoStatusFilter) return false;
      if (!q) return true;
      return (
        row.code.toLowerCase().includes(q) ||
        row.titleEn.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q) ||
        row.seoKeywords.toLowerCase().includes(q) ||
        row.seoTitle.toLowerCase().includes(q)
      );
    });
  }, [seoRows, seoSearch, seoStatusFilter]);

  const handleCopyDescription = async (row: SeoSheetRow) => {
    const fullText = `${row.seoTitle}\n\n${row.seoDescription}\n\n${row.hashtags}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedCode(row.code);
      window.setTimeout(() => setCopiedCode((prev) => (prev === row.code ? null : prev)), 2000);
    } catch {
      setStatusAlert({ type: 'error', text: 'Clipboard copy blocked by browser.' });
    }
  };

  const handleCreateGoogleSheetInDrive = async () => {
    if (!accessToken) {
      setStatusAlert({
        type: 'error',
        text: 'Pehle "Sign in" par click karein taake formatted Google Sheet seedha "Kids Mode" folder mein ban sake.',
      });
      return;
    }
    setIsCreatingSheet(true);
    setStatusAlert({
      type: 'info',
      text: `"${SEO_GOOGLE_SHEET_NAME}" ko proper row/column sizes, wrap text & clickable topic links ke saath "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder mein create/update kiya ja raha hai...`,
    });
    try {
      const folder =
        targetFolder ||
        (await ensureDriveSubfolder(
          accessToken,
          KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
          KIDS_MODE_SHORTS_SUBFOLDER_NAME
        ));
      setTargetFolder(folder);

      let xlsxBlob: Blob | null = null;
      try {
        const xlsxRes = await fetch(`/api/kids-shorts/seo-sheet.xlsx?mode=${seoUrlMode}`, {
          cache: 'no-store',
        });
        const ct = xlsxRes.headers.get('content-type') || '';
        if (xlsxRes.ok && !ct.includes('text/html')) {
          xlsxBlob = await xlsxRes.blob();
        }
      } catch {
        // fallback to static .xlsx below
      }
      if (!xlsxBlob) {
        const staticRes = await fetch(`${STATIC_KIDS_SEO_XLSX_URL}?v=${Date.now()}`, {
          cache: 'no-store',
        });
        if (!staticRes.ok) throw new Error(`XLSX HTTP ${staticRes.status}`);
        xlsxBlob = await staticRes.blob();
      }

      const existingMap = await listDriveFolderFiles(accessToken, folder.id);
      const { file, replaced } = await upsertXlsxAsGoogleSheet(
        accessToken,
        folder.id,
        SEO_GOOGLE_SHEET_NAME,
        xlsxBlob,
        existingMap
      );
      setCreatedSheetFile(file);
      setStatusAlert({
        type: 'success',
        text: `4-Tab Google Sheet "${file.name}" "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder mein ${
          replaced ? 'update' : 'create'
        } ho gayi (Phase 1, Phase 2, Phase 3 & Summary & Live Links — pure live Vercel links)!`,
      });
    } catch (err: any) {
      setStatusAlert({
        type: 'error',
        text: err?.message || 'Google Sheet create failed.',
      });
    } finally {
      setIsCreatingSheet(false);
    }
  };

  const selectedPoster =
    posters.find((p) => p.code === selectedCode) || filteredPosters[0] || posters[0];

  const handleDownloadPoster = async (poster: KidsPosterItem) => {
    setDownloadingCode(poster.code);
    try {
      const res = await fetch(poster.assetUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = poster.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setStatusAlert({
        type: 'error',
        text: err?.message || `Download failed for ${poster.fileName}`,
      });
    } finally {
      setDownloadingCode(null);
    }
  };

  const uploadSinglePoster = async (poster: KidsPosterItem) => {
    if (!accessToken) {
      setStatusAlert({
        type: 'error',
        text: 'Pehle "Sign in to Auto-Upload" par click karein taake "Kids Mode" folder mein upload ho.',
      });
      return;
    }

    setUploadingCode(poster.code);
    setStatusAlert({
      type: 'info',
      text: `${poster.code} (${poster.title}) ko "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder mein upload/update kiya ja raha hai...`,
    });

    try {
      const folder =
        targetFolder ||
        (await ensureDriveSubfolder(
          accessToken,
          KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
          KIDS_MODE_SHORTS_SUBFOLDER_NAME
        ));
      setTargetFolder(folder);

      const existingMap = await listDriveFolderFiles(accessToken, folder.id);
      const imgRes = await fetch(poster.assetUrl);
      if (!imgRes.ok) throw new Error(`Fetch failed (HTTP ${imgRes.status})`);
      const blob = await imgRes.blob();

      const upsert = await upsertBlobToDriveFolder(
        accessToken,
        folder.id,
        poster.fileName,
        blob,
        existingMap
      );

      setDriveFilesByName((prev) => ({ ...prev, [poster.fileName]: upsert.file }));
      setStatusAlert({
        type: 'success',
        text: `${poster.fileName} "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder mein ${
          upsert.replaced ? 'update' : 'upload'
        } ho gayi!`,
      });
    } catch (err: any) {
      setStatusAlert({
        type: 'error',
        text: err?.message || 'Google Drive upload failed.',
      });
    } finally {
      setUploadingCode(null);
    }
  };

  const uploadAllToKidsFolder = async (skipExisting = true, isAuto = false) => {
    if (!accessToken) {
      setStatusAlert({
        type: 'error',
        text: 'Pehle "Sign in to Auto-Upload" par click karein.',
      });
      return;
    }
    if (posters.length === 0) return;

    pauseRequestedRef.current = false;
    setIsBulkUploading(true);
    setStatusAlert({
      type: 'info',
      text: isAuto
        ? `"${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder check/create kar ke tamam ${posters.length} posters sync kiye ja rahe hain...`
        : `Tamam ${posters.length} Kids Mode posters "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder mein upload kiye ja rahe hain...`,
    });

    try {
      const folder = await ensureDriveSubfolder(
        accessToken,
        KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
        KIDS_MODE_SHORTS_SUBFOLDER_NAME
      );
      setTargetFolder(folder);

      const existingMap = await listDriveFolderFiles(accessToken, folder.id);
      const filesSnapshot: Record<string, DriveUploadedFile> = {};
      existingMap.forEach((v, k) => {
        filesSnapshot[k] = v;
      });
      setDriveFilesByName(filesSnapshot);

      const total = posters.length;
      let done = 0;
      let uploaded = 0;
      let skipped = 0;
      let failed = 0;
      let paused = false;

      for (const poster of posters) {
        if (pauseRequestedRef.current) {
          paused = true;
          break;
        }
        setBulkProgress({ done, total, uploaded, skipped, failed, currentTitle: poster.title });

        if (skipExisting && existingMap.has(poster.fileName)) {
          done++;
          skipped++;
          setBulkProgress({ done, total, uploaded, skipped, failed, currentTitle: poster.title });
          continue;
        }

        try {
          const imgRes = await fetch(poster.assetUrl);
          if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
          const blob = await imgRes.blob();
          const upsert = await upsertBlobToDriveFolder(
            accessToken,
            folder.id,
            poster.fileName,
            blob,
            existingMap
          );
          existingMap.set(poster.fileName, upsert.file);
          filesSnapshot[poster.fileName] = upsert.file;
          setDriveFilesByName({ ...filesSnapshot });
          uploaded++;
        } catch {
          failed++;
        }
        done++;
        setBulkProgress({ done, total, uploaded, skipped, failed, currentTitle: poster.title });
      }

      setStatusAlert({
        type: paused ? 'info' : failed > 0 ? 'info' : 'success',
        text: paused
          ? `Paused at ${done}/${total}. ${uploaded} uploaded, ${skipped} skipped${
              failed > 0 ? `, ${failed} failed` : ''
            }. Resume karne ke liye "Upload All" dubara dabaein.`
          : `Sync complete! ${uploaded} uploaded, ${skipped} already present (skipped)${
              failed > 0 ? `, ${failed} failed` : ''
            } in "${KIDS_MODE_SHORTS_SUBFOLDER_NAME}" folder.`,
      });
    } catch (err: any) {
      const msg = err?.message || 'Drive sync failed.';
      setStatusAlert({
        type: 'error',
        text: /401|invalid authentication|expired/i.test(msg)
          ? 'Google session expire ho gaya — dubara "Sign in with Google" karein.'
          : msg,
      });
    } finally {
      setIsBulkUploading(false);
      pauseRequestedRef.current = false;
    }
  };

  useEffect(() => {
    if (!accessToken || isLoadingManifest || posters.length <= 1) return;
    if (autoSyncDoneRef.current || isBulkUploading) return;
    autoSyncDoneRef.current = true;
    void uploadAllToKidsFolder(true, true);
  }, [accessToken, isLoadingManifest, posters.length]);

  const syncedCount = posters.filter((p) => Boolean(driveFilesByName[p.fileName])).length;

  return (
    <div className="space-y-5">
      {/* Top Action Header */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 border border-amber-200/80 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>
              Kids Mode · 9:16 YouTube Shorts Posters ({posters.length}/{targetTotal} Saved)
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900">
            Saved Locally — Upload All {posters.length} to Drive in One Click
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Har poster ka apna unique color theme, description (
            <strong className="text-slate-800">Fun Learning App for Kids • ABC, Stories & Games</strong>
            ), aur compact 3-button footer (YouTube · WhatsApp · Blogger) hai. Target Drive subfolder:{' '}
            <strong className="text-slate-900">"{KIDS_MODE_SHORTS_SUBFOLDER_NAME}"</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={targetFolder?.webViewLink || KIDS_MODE_SHORTS_PARENT_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 text-xs font-bold text-slate-800 transition-colors"
          >
            <FolderOpen className="w-4 h-4 text-amber-600" />
            <span>{targetFolder ? 'Open "Kids Mode" Folder' : 'Open Parent Folder'}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          {!accessToken ? (
            <button
              type="button"
              onClick={onConnectGoogle}
              disabled={isSigningIn}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-black cursor-pointer transition-colors"
            >
              {isSigningIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>{isSigningIn ? 'Connecting...' : `Sign in & Upload All ${posters.length}`}</span>
            </button>
          ) : isBulkUploading ? (
            <button
              type="button"
              onClick={() => {
                pauseRequestedRef.current = true;
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black cursor-pointer transition-colors"
            >
              <PauseCircle className="w-4 h-4" />
              <span>
                Pause ({bulkProgress?.done ?? 0}/{posters.length})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void uploadAllToKidsFolder(true, false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload All {posters.length} to Drive</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {isBulkUploading && bulkProgress && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Syncing: {bulkProgress.currentTitle}</span>
            <span>
              {bulkProgress.done}/{bulkProgress.total} (New: {bulkProgress.uploaded} · Skipped:{' '}
              {bulkProgress.skipped}
              {bulkProgress.failed > 0 ? ` · Failed: ${bulkProgress.failed}` : ''})
            </span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${Math.round((bulkProgress.done / bulkProgress.total) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Status Alert */}
      {statusAlert && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-2.5 text-xs font-semibold ${
            statusAlert.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : statusAlert.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-sky-50 border-sky-200 text-sky-900'
          }`}
        >
          {statusAlert.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : statusAlert.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <Loader2 className="w-4 h-4 text-sky-600 animate-spin shrink-0 mt-0.5" />
          )}
          <span>{statusAlert.text}</span>
        </div>
      )}

      {/* Separate Record Switcher: Completed vs Pending */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRecordTab('completed')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-colors cursor-pointer ${
              recordTab === 'completed'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-50 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Completed Record ({posters.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setRecordTab('pending')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-colors cursor-pointer ${
              recordTab === 'pending'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-50 text-slate-700 hover:bg-amber-50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending Record — Tomorrow ({pendingItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setRecordTab('sheet')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-colors cursor-pointer ${
              recordTab === 'sheet'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-50 text-slate-700 hover:bg-sky-50'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>SEO Google Sheet ({seoRows.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={
              seoUrlMode === 'vercel'
                ? STATIC_KIDS_SEO_XLSX_URL
                : `/api/kids-shorts/seo-sheet.xlsx?mode=${seoUrlMode}`
            }
            download={
              seoUrlMode === 'vercel'
                ? 'kids_mode_seo_master_sheet.xlsx'
                : `kids_mode_seo_master_sheet_${seoUrlMode}.xlsx`
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-[11px] font-bold text-emerald-800"
          >
            <Download className="w-3 h-3" />
            <span>SEO Excel (4 Tabs .xlsx)</span>
          </a>
          <a
            href="/storage/kids_shorts_promo/YouTube_Shorts_401_Stories_SEO_Titles.xlsx"
            download="YouTube_Shorts_401_Stories_SEO_Titles.xlsx"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-[11px] font-bold text-indigo-800"
          >
            <Download className="w-3 h-3" />
            <span>401 Stories Excel (.xlsx)</span>
          </a>
          <a
            href={
              seoUrlMode === 'vercel'
                ? STATIC_KIDS_SEO_CSV_URL
                : `/api/kids-shorts/seo-sheet.csv?mode=${seoUrlMode}`
            }
            download={`kids_mode_seo_phase1_${seoUrlMode}.csv`}
            title="CSV mein sirf 1 tab (Phase 1) hota hai — sab 4 tabs ke liye Excel (.xlsx) download karein."
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-[11px] font-bold text-sky-800"
          >
            <Download className="w-3 h-3" />
            <span>Phase 1 CSV</span>
          </a>
          <a
            href="/storage/kids_shorts_promo/completed_record.json"
            download="kids_mode_completed_record.json"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-bold text-slate-700"
          >
            <Download className="w-3 h-3" />
            <span>Completed JSON</span>
          </a>
          <a
            href="/storage/kids_shorts_promo/pending_record.json"
            download="kids_mode_pending_record.json"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-[11px] font-bold text-amber-800"
          >
            <Download className="w-3 h-3" />
            <span>Pending JSON</span>
          </a>
        </div>
      </div>

      {recordTab === 'sheet' ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-emerald-50 to-amber-50 border border-sky-200 p-4 flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>Kids Mode SEO Master Sheet (4 Bottom Tabs: Phase 1, Phase 2, Phase 3 &amp; Summary &amp; Live Links)</span>
                </div>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  <strong>Excel (.xlsx) / Google Sheet</strong> mein neeche <strong>4 alag-alag tabs</strong> hain:{' '}
                  <strong>Phase 1</strong> (88 topics · 14 cols), <strong>Phase 2</strong> (46 English A–Z + Urdu
                  Haroof · 15 cols), <strong>Phase 3</strong> (300 educational topics · 16 cols), aur{' '}
                  <strong>Summary &amp; Live Links</strong> (39 rows — sab app tabs, Kids sub-tabs &amp; categories ke
                  pure live Vercel links, zero Blogger/404 links).{' '}
                  <span className="text-amber-800 font-bold">
                    Note: CSV file mein sirf 1 sheet aa sakti hai — sab 4 tabs ke liye hamesha Excel (.xlsx) ya Google Sheet kholein.
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {createdSheetFile && (
                  <a
                    href={createdSheetFile.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-black"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Google Sheet</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => void handleCreateGoogleSheetInDrive()}
                  disabled={isCreatingSheet || !accessToken}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-black cursor-pointer"
                >
                  {isCreatingSheet ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="w-4 h-4" />
                  )}
                  <span>
                    {isCreatingSheet
                      ? 'Creating 4-Tab Sheet...'
                      : createdSheetFile
                      ? 'Update 4-Tab Google Sheet'
                      : 'Create 4-Tab Google Sheet'}
                  </span>
                </button>
                <a
                  href={
                    seoUrlMode === 'vercel'
                      ? STATIC_KIDS_SEO_XLSX_URL
                      : `/api/kids-shorts/seo-sheet.xlsx?mode=${seoUrlMode}`
                  }
                  download={
                    seoUrlMode === 'vercel'
                      ? 'kids_mode_seo_master_sheet.xlsx'
                      : `kids_mode_seo_master_sheet_${seoUrlMode}.xlsx`
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download 4-Tab Excel (.xlsx)</span>
                </a>
                <a
                  href={
                    seoUrlMode === 'vercel'
                      ? STATIC_KIDS_SEO_CSV_URL
                      : `/api/kids-shorts/seo-sheet.csv?mode=${seoUrlMode}`
                  }
                  download={`kids_mode_seo_phase1_${seoUrlMode}.csv`}
                  title="CSV sirf 1 sheet (Phase 1) support karta hai."
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Phase 1 CSV</span>
                </a>
              </div>
            </div>

            {/* Live App Link Status & Mode Switcher */}
            <div className="rounded-xl bg-white/90 border border-slate-200 p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="text-slate-600">Link Mode:</span>
                <button
                  type="button"
                  onClick={() => setSeoUrlMode('vercel')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                    seoUrlMode === 'vercel'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <span>Live Public App (Vercel)</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                      urlStatus?.vercel && !urlStatus.vercel.ok
                        ? 'bg-rose-100 text-rose-900'
                        : 'bg-emerald-100 text-emerald-900'
                    }`}
                  >
                    {urlStatus?.vercel
                      ? urlStatus.vercel.ok
                        ? `${urlStatus.vercel.status} LIVE`
                        : `${urlStatus.vercel.status || 'ERR'}`
                      : '200 LIVE'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSeoUrlMode('dev')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                    seoUrlMode === 'dev'
                      ? 'bg-slate-700 text-white border-slate-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <span>AI Studio Preview (Login Req)</span>
                  {urlStatus && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-amber-100 text-amber-900">
                      {urlStatus.dev.ok ? `${urlStatus.dev.status}` : `${urlStatus.dev.status || 'ERR'}`}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSeoUrlMode('published')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                    seoUrlMode === 'published'
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <span>AI Studio Published (ais-pre)</span>
                  {urlStatus && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                        urlStatus.published.ok
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {urlStatus.published.ok
                        ? `${urlStatus.published.status} LIVE`
                        : `${urlStatus.published.status || '404'} Publish First`}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void refreshUrlStatus()}
                  disabled={isCheckingUrls}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                >
                  {isCheckingUrls ? 'Checking...' : 'Re-check URLs'}
                </button>
              </div>
              <div className="text-[11px] font-semibold text-emerald-800">
                Active Public Link: <strong>{LIVE_VERCEL_APP_URL}</strong> (HTTP 200 OK — zero login, zero Blogger).
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={seoSearch}
                onChange={(e) => setSeoSearch(e.target.value)}
                placeholder="Search A for Apple, B for Ball, Lion, Mars, Math..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-sky-400"
              />
            </div>
            {['All', 'Completed', 'Pending', 'Phonics Topic'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSeoStatusFilter(st)}
                className={`px-3 py-2 rounded-xl text-[11px] font-black border cursor-pointer ${
                  seoStatusFilter === st
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black uppercase text-[10px] sticky top-0 z-10">
                  <tr>
                    <th className="px-3 py-3">Code / Status</th>
                    <th className="px-3 py-3">SEO Title &amp; Keywords</th>
                    <th className="px-3 py-3 min-w-[300px]">Description (2-Line Hook + App CTA)</th>
                    <th className="px-3 py-3">Links &amp; Copy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSeoRows.map((row) => (
                    <tr key={row.code} className="hover:bg-sky-50/30 align-top">
                      <td className="px-3 py-3 whitespace-nowrap space-y-1">
                        <div className="font-black text-slate-900">{row.code}</div>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black ${
                            row.status === 'Completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : row.status === 'Pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {row.status}
                        </span>
                        <div className="text-[10px] font-bold text-slate-500">{row.category}</div>
                      </td>
                      <td className="px-3 py-3 max-w-[230px] space-y-1">
                        <div className="font-bold text-slate-900 leading-snug">{row.seoTitle}</div>
                        <div className="font-urdu text-xs font-bold text-sky-800">{row.titleUr}</div>
                        <div className="text-[10px] text-slate-500 line-clamp-2">{row.seoKeywords}</div>
                      </td>
                      <td className="px-3 py-3 max-w-[380px]">
                        <div className="whitespace-pre-line text-[11px] text-slate-700 leading-relaxed line-clamp-5">
                          {row.seoDescription}
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap space-y-1.5">
                        <div className="flex flex-col gap-1.5">
                          <a
                            href={row.directTopicLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Open Topic Link</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => void handleCopyDescription(row)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-black cursor-pointer w-fit"
                          >
                            {copiedCode === row.code ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Full Post</span>
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : recordTab === 'pending' ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 space-y-1">
            <div className="font-black text-sm">
              Pending Posters Record ({pendingItems.length} remaining)
            </div>
            <p className="text-amber-900/90 leading-relaxed">
              Ye alag backend record (<code>pending_record.json</code>) mein save hain.{' '}
              {quotaNote || 'Daily quota reset hone ke baad'} — inhe yahi se dekh kar agle batch
              mein banaya ja sakta hai.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Poster Title</th>
                    <th className="px-4 py-3">Urdu</th>
                    <th className="px-4 py-3">Planned Color Theme</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pendingItems.map((item) => (
                    <tr key={item.code} className="hover:bg-amber-50/40">
                      <td className="px-4 py-2.5 font-black text-amber-700 whitespace-nowrap">
                        {item.code}
                      </td>
                      <td className="px-4 py-2.5 font-bold text-slate-700 whitespace-nowrap">
                        {item.group}
                      </td>
                      <td className="px-4 py-2.5 font-bold text-slate-900">{item.title}</td>
                      <td className="px-4 py-2.5 font-urdu text-sm font-bold text-slate-700">
                        {item.titleUrdu}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600">{item.plannedTheme}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {polishItems.length > 0 && (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 text-xs text-sky-950 space-y-1.5">
              <div className="font-black">Optional Title Polish Notes ({polishItems.length})</div>
              <ul className="list-disc pl-4 space-y-1 text-sky-900">
                {polishItems.map((note) => (
                  <li key={note.code}>
                    <strong>{note.code}</strong> ({note.fileName}): {note.note}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Phase 2 Backlog Queue: Individual A-Z, Urdu Haroof & Math 1-10 */}
          {phase2Data && (
            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-black text-sm text-indigo-950">
                    Phase 2 Queue (After Phase 1 Pending 21) — Individual Letter &amp; Haroof Posters
                  </div>
                  <p className="text-xs text-indigo-900/90 max-w-2xl leading-relaxed">
                    Memory/backend record (<code>phase2_individual_posters_record.json</code>) mein save hai:
                    pehle upar wale <strong>21 Pending</strong> poore honge, phir exact app data ke mutabiq{' '}
                    <strong>English A–Z ({phase2Data.counts?.englishAZTotal ?? 26})</strong> aur{' '}
                    <strong>Urdu Haroof Alif–Yay ({phase2Data.counts?.urduHaroofTotal ?? 20})</strong> ki
                    alag-alag 9:16 images banengi. <strong>Math 1–10 (10)</strong> already{' '}
                    <code>KT-01..KT-10</code> mein complete hain.
                  </p>
                </div>
                <a
                  href="/storage/kids_shorts_promo/phase2_individual_posters_record.json"
                  download="kids_mode_phase2_individual_posters_record.json"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-indigo-300 text-indigo-900 text-[11px] font-black shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Phase 2 JSON</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPhase2Filter('english')}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black border cursor-pointer ${
                    phase2Filter === 'english'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-indigo-900 border-indigo-200'
                  }`}
                >
                  English A–Z ({phase2Data.englishAZ.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPhase2Filter('urdu')}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black border cursor-pointer ${
                    phase2Filter === 'urdu'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-indigo-900 border-indigo-200'
                  }`}
                >
                  Urdu Haroof ({phase2Data.urduHaroof.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPhase2Filter('math')}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black border cursor-pointer ${
                    phase2Filter === 'math'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-emerald-800 border-emerald-200'
                  }`}
                >
                  Math 1–10 (10 Already Done ✓)
                </button>
              </div>

              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
                  {phase2Filter === 'math' ? (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-emerald-50 border-b border-emerald-100 text-emerald-800 font-black uppercase text-[10px] sticky top-0">
                        <tr>
                          <th className="px-4 py-2.5">Code</th>
                          <th className="px-4 py-2.5">Title</th>
                          <th className="px-4 py-2.5">Urdu</th>
                          <th className="px-4 py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(phase2Data.math1to10Status?.existingCodes || []).map((m) => (
                          <tr key={m.code}>
                            <td className="px-4 py-2 font-black text-emerald-700">{m.code}</td>
                            <td className="px-4 py-2 font-bold text-slate-900">{m.title}</td>
                            <td className="px-4 py-2 font-urdu text-sm font-bold text-slate-700">
                              {m.titleUrdu}
                            </td>
                            <td className="px-4 py-2 text-[11px] font-bold text-emerald-700">
                              Saved in Completed ✓
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black uppercase text-[10px] sticky top-0">
                        <tr>
                          <th className="px-4 py-2.5">Code</th>
                          <th className="px-4 py-2.5">App Title</th>
                          <th className="px-4 py-2.5">Urdu</th>
                          <th className="px-4 py-2.5">App Words</th>
                          <th className="px-4 py-2.5">Planned Color Theme</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(phase2Filter === 'english' ? phase2Data.englishAZ : phase2Data.urduHaroof).map(
                          (item) => (
                            <tr key={item.code} className="hover:bg-indigo-50/40">
                              <td className="px-4 py-2 font-black text-indigo-700 whitespace-nowrap">
                                {item.code}
                              </td>
                              <td className="px-4 py-2 font-bold text-slate-900 whitespace-nowrap">
                                {item.emoji} {item.title}
                              </td>
                              <td className="px-4 py-2 font-urdu text-sm font-bold text-slate-700 whitespace-nowrap">
                                {item.titleUrdu}
                              </td>
                              <td className="px-4 py-2 text-slate-600 text-[11px]">
                                {(item.exampleWords || []).join(', ')}
                              </td>
                              <td className="px-4 py-2 text-slate-600 text-[11px]">
                                {item.plannedTheme}
                                {item.status === 'COMPLETED' && (
                                  <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-black">
                                    Completed ✓
                                  </span>
                                )}
                                {item.status === 'SAMPLE_EXISTS_KM001' && (
                                  <span className="ml-2 px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[9px] font-black">
                                    Sample KM-001 exists
                                  </span>
                                )}
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
      /* Featured Preview + Gallery Grid */
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Selected Large Preview */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-4 flex flex-col items-center gap-3 sticky top-4">
          <div className="w-full max-w-[270px] aspect-[9/16] rounded-2xl overflow-hidden shadow-lg border-2 border-slate-200 bg-slate-50">
            <img
              src={selectedPoster.assetUrl}
              alt={`${selectedPoster.title} 9:16 Kids Mode poster`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center space-y-1">
            <div className="text-[11px] font-black text-amber-700 uppercase">
              {selectedPoster.code} · {selectedPoster.theme}
            </div>
            <div className="text-sm font-black text-slate-900">{selectedPoster.title}</div>
            <div className="font-urdu text-sm font-bold text-slate-600">{selectedPoster.titleUrdu}</div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 w-full">
            <button
              type="button"
              onClick={() => void handleDownloadPoster(selectedPoster)}
              disabled={downloadingCode === selectedPoster.code}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
            >
              {downloadingCode === selectedPoster.code ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Download JPG</span>
            </button>
            <button
              type="button"
              onClick={() => void uploadSinglePoster(selectedPoster)}
              disabled={!accessToken || uploadingCode === selectedPoster.code}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
            >
              {uploadingCode === selectedPoster.code ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{driveFilesByName[selectedPoster.fileName] ? 'Update' : 'Upload'}</span>
            </button>
          </div>
          {driveFilesByName[selectedPoster.fileName] && (
            <a
              href={driveFilesByName[selectedPoster.fileName].webViewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 underline"
            >
              <span>Open in Google Drive</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* Filter Chips + Cards Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold text-slate-600">
            <span>
              Saved Posters: <strong className="text-slate-900">{posters.length}</strong> · Synced to Drive:{' '}
              <strong className="text-emerald-700">
                {syncedCount}/{posters.length}
              </strong>
            </span>
            {oauthUserEmail && <span className="text-emerald-700">Connected: {oauthUserEmail}</span>}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {groups.map((g) => {
              const active = selectedGroup === g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setSelectedGroup(g.key)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-colors cursor-pointer border ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredPosters.map((poster) => {
              const isSelected = poster.code === selectedCode;
              const isSynced = Boolean(driveFilesByName[poster.fileName]);
              return (
                <button
                  key={poster.code}
                  type="button"
                  onClick={() => setSelectedCode(poster.code)}
                  className={`group text-left rounded-2xl border p-2 transition-all cursor-pointer bg-white ${
                    isSelected
                      ? 'border-amber-500 ring-2 ring-amber-200 shadow-md'
                      : 'border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <div className="aspect-[9/16] rounded-xl overflow-hidden bg-slate-100 relative">
                    <img
                      src={poster.assetUrl}
                      alt={poster.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform"
                    />
                    {isSynced && (
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[9px] font-black">
                        Drive ✓
                      </span>
                    )}
                  </div>
                  <div className="pt-2 space-y-0.5">
                    <div className="text-[10px] font-black text-amber-700">{poster.code}</div>
                    <div className="text-[11px] font-extrabold text-slate-900 leading-tight line-clamp-2">
                      {poster.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </div>
      )}
    </div>
  );
};

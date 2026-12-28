import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  Upload,
} from 'lucide-react';
import {
  DriveUploadedFile,
  KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
  KIDS_MODE_SHORTS_SUBFOLDER_NAME,
  SHORTS_PROMO_PARENT_FOLDER_ID,
  SHORTS_PROMO_SUBFOLDER_NAME,
  ensureDriveSubfolder,
  getCachedDriveToken,
  initDriveAuth,
  listDriveFolderFiles,
  signInWithGoogleDrive,
  upsertXlsxAsGoogleSheet,
} from '../../services/googleDriveService';

const KIDS_SHEET_TITLE = 'Kids Mode SEO Master Sheet (Phase 1-3 & Live Links)';
const KIDS_API_URL = '/api/kids-shorts/seo-sheet.xlsx?mode=vercel';
const KIDS_STATIC_URL = '/storage/kids_shorts_promo/kids_mode_seo_master_sheet.xlsx';

const STORIES_SHEET_TITLE = 'YouTube Shorts 401 Stories SEO Titles';
const STORIES_API_URL = '/api/stories/seo-sheet.xlsx';
const STORIES_STATIC_URL = '/storage/kids_shorts_promo/YouTube_Shorts_401_Stories_SEO_Titles.xlsx';

async function fetchXlsxBlob(apiUrl: string, staticUrl: string): Promise<Blob> {
  for (const url of [apiUrl, `${staticUrl}?v=${Date.now()}`]) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && !ct.includes('text/html')) {
        return await res.blob();
      }
    } catch {
      // Try next URL
    }
  }
  throw new Error(`Could not load Excel file from ${staticUrl}`);
}

export const QuickGoogleSheetsBar: React.FC = () => {
  const [accessToken, setAccessToken] = useState<string | null>(() => getCachedDriveToken());
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(
    null
  );
  const [kidsFile, setKidsFile] = useState<DriveUploadedFile | null>(null);
  const [storiesFile, setStoriesFile] = useState<DriveUploadedFile | null>(null);

  useEffect(() => {
    const unsub = initDriveAuth(
      (user, token) => {
        setUserEmail(user.email || null);
        setAccessToken(token);
      },
      () => {
        setUserEmail(null);
        setAccessToken(null);
      }
    );
    return () => unsub();
  }, []);

  const handleSyncBothToDrive = async () => {
    setIsBusy(true);
    setStatus({
      type: 'info',
      text: 'Google Drive mein dono Sheets update ho rahi hain...',
    });

    try {
      let token = accessToken || getCachedDriveToken();
      if (!token) {
        const res = await signInWithGoogleDrive();
        token = res.accessToken;
        setAccessToken(token);
        setUserEmail(res.user.email || null);
      }

      const [kidsBlob, storiesBlob] = await Promise.all([
        fetchXlsxBlob(KIDS_API_URL, KIDS_STATIC_URL),
        fetchXlsxBlob(STORIES_API_URL, STORIES_STATIC_URL),
      ]);

      // 1) Kids Mode 4-Tab Google Sheet -> "Kids Mode" folder
      const kidsFolder = await ensureDriveSubfolder(
        token,
        KIDS_MODE_SHORTS_PARENT_FOLDER_ID,
        KIDS_MODE_SHORTS_SUBFOLDER_NAME
      );
      const kidsExisting = await listDriveFolderFiles(token, kidsFolder.id);
      const kidsRes = await upsertXlsxAsGoogleSheet(
        token,
        kidsFolder.id,
        KIDS_SHEET_TITLE,
        kidsBlob,
        kidsExisting
      );
      setKidsFile(kidsRes.file);

      // 2) 401 Stories SEO Google Sheet -> "YouTube Shorts Promo - 401 Stories" folder
      const storiesFolder = await ensureDriveSubfolder(
        token,
        SHORTS_PROMO_PARENT_FOLDER_ID,
        SHORTS_PROMO_SUBFOLDER_NAME
      );
      const storiesExisting = await listDriveFolderFiles(token, storiesFolder.id);
      const storiesRes = await upsertXlsxAsGoogleSheet(
        token,
        storiesFolder.id,
        STORIES_SHEET_TITLE,
        storiesBlob,
        storiesExisting
      );
      setStoriesFile(storiesRes.file);

      setStatus({
        type: 'success',
        text: 'Dono Google Sheets Drive mein update ho gayin! Neeche buttons se open karein.',
      });
    } catch (err: any) {
      const msg = err?.message || 'Google Drive upload failed.';
      setStatus({
        type: 'error',
        text: /401|invalid authentication|expired/i.test(msg)
          ? 'Google session expire ho gaya — dubara click kar ke Sign in karein.'
          : msg,
      });
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-4 sm:p-5 shadow-sm space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm sm:text-base font-black text-slate-900">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Dono Final Google Sheets (1-Click Drive Update)</span>
          </div>
          <p className="text-xs text-slate-600">
            <strong>1. Kids Mode Master Sheet</strong> (4 Tabs: Phase 1, 2, 3 &amp; Summary — 472 live links) ·{' '}
            <strong>2. 401 Stories SEO Sheet</strong> (9 Columns — 1,203 EN/UR/RMU live links)
            {userEmail ? <span className="ml-2 font-bold text-emerald-700">• {userEmail}</span> : null}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleSyncBothToDrive()}
            disabled={isBusy}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-black shadow-sm cursor-pointer transition-colors"
          >
            {isBusy ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{isBusy ? 'Updating Drive...' : 'Update Both Sheets in Drive'}</span>
          </button>

          <a
            href={KIDS_STATIC_URL}
            download="kids_mode_seo_master_sheet.xlsx"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-emerald-400 text-slate-800 text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kids Mode (4 Tabs .xlsx)</span>
          </a>

          <a
            href={STORIES_STATIC_URL}
            download="YouTube_Shorts_401_Stories_SEO_Titles.xlsx"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-sky-600" />
            <span>401 Stories (9 Cols .xlsx)</span>
          </a>
        </div>
      </div>

      {(status || kidsFile || storiesFile) && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-200/70">
          {status && (
            <div
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                status.type === 'success'
                  ? 'text-emerald-800'
                  : status.type === 'error'
                  ? 'text-rose-700'
                  : 'text-sky-800'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : status.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              ) : (
                <Loader2 className="w-4 h-4 animate-spin text-sky-600 shrink-0" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {kidsFile && (
              <a
                href={kidsFile.webViewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-black hover:bg-emerald-700"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open Kids Mode Sheet</span>
              </a>
            )}
            {storiesFile && (
              <a
                href={storiesFile.webViewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 text-white text-[11px] font-black hover:bg-sky-700"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open 401 Stories Sheet</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { STORY_CHARACTER_IMAGES } from '../../data/storyCharacterImages';
import {
  DriveUploadedFile,
  SHORTS_PROMO_PARENT_FOLDER_ID,
  SHORTS_PROMO_PARENT_FOLDER_URL,
  SHORTS_PROMO_SUBFOLDER_NAME,
  ensureDriveSubfolder,
  listDriveFolderFiles,
  uploadBlobToDriveFolder,
  upsertBlobToDriveFolder,
} from '../../services/googleDriveService';
import {
  buildShortPosterFileName,
  renderYouTubeShortPoster,
  renderYouTubeShortPosterBlob,
} from '../../utils/youtubeShortPosterRenderer';
import {
  BloggerLedgerLinkEntry,
  SHORTS_SEO_EXCEL_FILENAME,
  buildShortsSeoWorkbookBlob,
} from '../../utils/youtubeShortsSeoExcel';

export interface ShortsCatalogStory {
  storyCode: string;
  categoryNameEn?: string;
  ageGroup?: string;
  titles: { en: string; ur: string; rmu: string };
  morals?: { en: string; ur: string; rmu: string };
  hasImage: boolean;
}

interface YouTubeShortsPromoStudioProps {
  stories: ShortsCatalogStory[];
  accessToken: string | null;
  oauthUserEmail?: string | null;
  onConnectGoogle: () => void;
  isSigningIn: boolean;
  bloggerLedger?: Record<string, BloggerLedgerLinkEntry>;
  selectedBlogId?: string;
}

export const YouTubeShortsPromoStudio: React.FC<YouTubeShortsPromoStudioProps> = ({
  stories,
  accessToken,
  oauthUserEmail,
  onConnectGoogle,
  isSigningIn,
  bloggerLedger,
  selectedBlogId,
}) => {
  const readyStories = useMemo(() => {
    const map = new Map<string, ShortsCatalogStory>();
    for (const s of stories) {
      if (STORY_CHARACTER_IMAGES[s.storyCode]) {
        map.set(s.storyCode, s);
      }
    }
    return Array.from(map.values()).sort((a, b) => a.storyCode.localeCompare(b.storyCode));
  }, [stories]);

  const [selectedCode, setSelectedCode] = useState<string>('CS-001');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [badgeText, setBadgeText] = useState<string>('Kids Moral Story');
  const [channelHandle, setChannelHandle] = useState<string>('/@EntertheWorldofLight');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRenderingPreview, setIsRenderingPreview] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);

  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloadingExcel, setIsDownloadingExcel] = useState(false);
  const [isUploadingSample, setIsUploadingSample] = useState(false);
  const [sampleResult, setSampleResult] = useState<{
    file: DriveUploadedFile;
    replaced: boolean;
    excelFile: DriveUploadedFile;
    excelReplaced: boolean;
    folder: DriveUploadedFile;
  } | null>(null);
  const [targetFolder, setTargetFolder] = useState<DriveUploadedFile | null>(null);

  const [confirmBulkOpen, setConfirmBulkOpen] = useState(false);
  const [isBulkRunning, setIsBulkRunning] = useState(false);
  const pauseRequestedRef = useRef(false);
  const autoSampleUpdatedRef = useRef(false);
  const [bulkProgress, setBulkProgress] = useState<{
    total: number;
    done: number;
    uploaded: number;
    skipped: number;
    failed: number;
    currentCode: string;
    currentTitle: string;
  } | null>(null);
  const [bulkFailures, setBulkFailures] = useState<Array<{ code: string; error: string }>>([]);

  const [actionAlert, setActionAlert] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const selectedStory = useMemo(() => {
    return (
      readyStories.find((s) => s.storyCode === selectedCode) ||
      readyStories.find((s) => s.storyCode === 'CS-001') ||
      readyStories[0] ||
      null
    );
  }, [readyStories, selectedCode]);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return readyStories.slice(0, 80);
    return readyStories
      .filter(
        (s) =>
          s.storyCode.toLowerCase().includes(q) ||
          s.titles.en.toLowerCase().includes(q) ||
          s.titles.rmu.toLowerCase().includes(q)
      )
      .slice(0, 80);
  }, [readyStories, searchQuery]);

  // Render live 1080x1920 preview onto canvas whenever selection or header text changes
  useEffect(() => {
    if (!selectedStory || !canvasRef.current) return;
    const imageUrl = STORY_CHARACTER_IMAGES[selectedStory.storyCode];
    if (!imageUrl) return;

    let cancelled = false;
    setIsRenderingPreview(true);
    setPreviewError(null);

    renderYouTubeShortPoster(canvasRef.current, {
      storyCode: selectedStory.storyCode,
      title: selectedStory.titles.en,
      imageUrl,
      badgeText: badgeText.trim() || 'Kids Moral Story',
      channelHandle: channelHandle.trim() || '/@EntertheWorldofLight',
    })
      .catch((err: any) => {
        if (!cancelled) {
          setPreviewError(err?.message || 'Poster preview render failed.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsRenderingPreview(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedStory, badgeText, channelHandle]);

  const handleDownloadSample = async () => {
    if (!selectedStory) return;
    const imageUrl = STORY_CHARACTER_IMAGES[selectedStory.storyCode];
    if (!imageUrl) return;

    setIsDownloading(true);
    setActionAlert(null);
    try {
      const blob = await renderYouTubeShortPosterBlob(
        {
          storyCode: selectedStory.storyCode,
          title: selectedStory.titles.en,
          imageUrl,
          badgeText: badgeText.trim() || 'Kids Moral Story',
          channelHandle: channelHandle.trim() || '/@EntertheWorldofLight',
        },
        0.92
      );
      const fileName = buildShortPosterFileName(selectedStory.storyCode, selectedStory.titles.en);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setActionAlert({
        type: 'success',
        text: `Downloaded ${fileName} (1080×1920 JPG with Lilita One + Luckiest Guy + Baloo 2 + Montserrat).`,
      });
    } catch (err: any) {
      setActionAlert({
        type: 'error',
        text: err?.message || 'Download failed.',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const fetchStyledStoriesWorkbookBlob = async (
    linksMap: Map<string, string>
  ): Promise<Blob> => {
    try {
      const apiRes = await fetch('/api/stories/seo-sheet.xlsx', { cache: 'no-store' });
      const ct = apiRes.headers.get('content-type') || '';
      if (apiRes.ok && !ct.includes('text/html')) {
        return await apiRes.blob();
      }
    } catch {
      // Fallback to static pre-built ExcelJS file below
    }
    try {
      const staticRes = await fetch(
        `/storage/kids_shorts_promo/${SHORTS_SEO_EXCEL_FILENAME}?v=${Date.now()}`,
        { cache: 'no-store' }
      );
      const ct = staticRes.headers.get('content-type') || '';
      if (staticRes.ok && !ct.includes('text/html')) {
        return await staticRes.blob();
      }
    } catch {
      // Fallback to client SheetJS builder below
    }
    return buildShortsSeoWorkbookBlob({
      stories: readyStories,
      driveLinksByFileName: linksMap,
      channelHandle: channelHandle.trim() || '/@EntertheWorldofLight',
      bloggerLedger,
      selectedBlogId,
    });
  };

  const handleDownloadExcel = async () => {
    if (readyStories.length === 0) return;
    setIsDownloadingExcel(true);
    try {
      const linksMap = new Map<string, string>();
      if (sampleResult?.file?.name && sampleResult?.file?.webViewLink) {
        linksMap.set(sampleResult.file.name, sampleResult.file.webViewLink);
      }
      const blob = await fetchStyledStoriesWorkbookBlob(linksMap);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = SHORTS_SEO_EXCEL_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setActionAlert({
        type: 'success',
        text: `Downloaded ${SHORTS_SEO_EXCEL_FILENAME} (${readyStories.length} stories with EN/UR/RMU SEO titles, descriptions & live clickable links).`,
      });
    } catch (err: any) {
      setActionAlert({
        type: 'error',
        text: err?.message || 'Excel export failed.',
      });
    } finally {
      setIsDownloadingExcel(false);
    }
  };

  const uploadSampleAndExcel = async (storyToUpload: ShortsCatalogStory, isAuto = false) => {
    if (!accessToken) {
      setActionAlert({
        type: 'error',
        text: 'Pehle "Sign in with Google" par click karein taake updated poster aur Excel file aap ke Drive folder mein upload hon.',
      });
      return;
    }
    const imageUrl = STORY_CHARACTER_IMAGES[storyToUpload.storyCode];
    if (!imageUrl) return;

    setIsUploadingSample(true);
    setActionAlert({
      type: 'info',
      text: isAuto
        ? `Auto-updating ${storyToUpload.storyCode} (new fonts) and uploading SEO Excel file to Google Drive...`
        : `Updating ${storyToUpload.storyCode} (new fonts) and uploading SEO Excel file to Google Drive...`,
    });

    try {
      const folder = await ensureDriveSubfolder(
        accessToken,
        SHORTS_PROMO_PARENT_FOLDER_ID,
        SHORTS_PROMO_SUBFOLDER_NAME
      );
      setTargetFolder(folder);

      const existingMap = await listDriveFolderFiles(accessToken, folder.id);

      const blob = await renderYouTubeShortPosterBlob(
        {
          storyCode: storyToUpload.storyCode,
          title: storyToUpload.titles.en,
          imageUrl,
          badgeText: badgeText.trim() || 'Kids Moral Story',
          channelHandle: channelHandle.trim() || '/@EntertheWorldofLight',
        },
        0.92
      );
      const fileName = buildShortPosterFileName(storyToUpload.storyCode, storyToUpload.titles.en);
      const posterUpsert = await upsertBlobToDriveFolder(
        accessToken,
        folder.id,
        fileName,
        blob,
        existingMap
      );
      existingMap.set(posterUpsert.file.name, posterUpsert.file);

      // Build link map of all files currently in Drive subfolder so Excel includes real links
      const linksMap = new Map<string, string>();
      existingMap.forEach((f, name) => {
        if (name.toLowerCase().endsWith('.jpg') || name.toLowerCase().endsWith('.png')) {
          linksMap.set(name, f.webViewLink);
        }
      });

      const excelBlob = await fetchStyledStoriesWorkbookBlob(linksMap);
      const excelUpsert = await upsertBlobToDriveFolder(
        accessToken,
        folder.id,
        SHORTS_SEO_EXCEL_FILENAME,
        excelBlob,
        existingMap
      );

      setSampleResult({
        file: posterUpsert.file,
        replaced: posterUpsert.replaced,
        excelFile: excelUpsert.file,
        excelReplaced: excelUpsert.replaced,
        folder,
      });

      setActionAlert({
        type: 'success',
        text: `${storyToUpload.storyCode} ${posterUpsert.replaced ? 'updated in-place' : 'uploaded'} (new fonts!) aur ${SHORTS_SEO_EXCEL_FILENAME} (${readyStories.length} SEO titles) Drive folder mein ${excelUpsert.replaced ? 'update' : 'upload'} ho gayi!`,
      });
    } catch (err: any) {
      const msg = err?.message || 'Google Drive upload failed.';
      setActionAlert({
        type: 'error',
        text:
          /401|invalid authentication|expired/i.test(msg)
            ? 'Google session expired — dubara "Sign in with Google" karke upload karein.'
            : msg,
      });
    } finally {
      setIsUploadingSample(false);
    }
  };

  // Auto-update CS-001 sample + upload SEO Excel once when connected (explicitly requested by user)
  useEffect(() => {
    if (!accessToken || autoSampleUpdatedRef.current || isUploadingSample || isBulkRunning) return;
    const sampleStory = readyStories.find((s) => s.storyCode === 'CS-001');
    if (!sampleStory) return;
    autoSampleUpdatedRef.current = true;
    void uploadSampleAndExcel(sampleStory, true);
  }, [accessToken, readyStories]);

  const handleStartBulkUpload = async () => {
    setConfirmBulkOpen(false);
    if (!accessToken) {
      setActionAlert({
        type: 'error',
        text: 'Pehle "Sign in with Google" par click karein.',
      });
      return;
    }

    setIsBulkRunning(true);
    pauseRequestedRef.current = false;
    setBulkFailures([]);
    setActionAlert({
      type: 'info',
      text: 'Google Drive subfolder check kiya ja raha hai aur maujooda files skip ki ja rahi hain...',
    });

    try {
      const folder = await ensureDriveSubfolder(
        accessToken,
        SHORTS_PROMO_PARENT_FOLDER_ID,
        SHORTS_PROMO_SUBFOLDER_NAME
      );
      setTargetFolder(folder);

      const existingMap = await listDriveFolderFiles(accessToken, folder.id);
      const total = readyStories.length;
      let done = 0;
      let uploaded = 0;
      let skipped = 0;
      let failed = 0;
      const failures: Array<{ code: string; error: string }> = [];

      setBulkProgress({
        total,
        done: 0,
        uploaded: 0,
        skipped: 0,
        failed: 0,
        currentCode: '',
        currentTitle: '',
      });

      for (const story of readyStories) {
        if (pauseRequestedRef.current) {
          setActionAlert({
            type: 'info',
            text: `Bulk upload paused at ${done}/${total}. Dobara "Upload All ${total} to Drive" dabane se remaining files upload hongi (already uploaded automatically skip ho jayengi).`,
          });
          break;
        }

        const fileName = buildShortPosterFileName(story.storyCode, story.titles.en);
        if (existingMap.has(fileName)) {
          done++;
          skipped++;
          setBulkProgress({
            total,
            done,
            uploaded,
            skipped,
            failed,
            currentCode: story.storyCode,
            currentTitle: `${story.titles.en} (already in Drive)`,
          });
          continue;
        }

        const imageUrl = STORY_CHARACTER_IMAGES[story.storyCode];
        setBulkProgress({
          total,
          done,
          uploaded,
          skipped,
          failed,
          currentCode: story.storyCode,
          currentTitle: story.titles.en,
        });

        try {
          const blob = await renderYouTubeShortPosterBlob(
            {
              storyCode: story.storyCode,
              title: story.titles.en,
              imageUrl,
              badgeText: badgeText.trim() || 'Kids Moral Story',
              channelHandle: channelHandle.trim() || '/@EntertheWorldofLight',
            },
            0.92
          );
          const created = await uploadBlobToDriveFolder(accessToken, folder.id, fileName, blob);
          existingMap.set(created.name, created);
          uploaded++;

          // Checkpoint-save SEO Excel every 50 uploads so Drive links are always preserved
          if (uploaded % 50 === 0) {
            try {
              const checkpointLinks = new Map<string, string>();
              existingMap.forEach((f, name) => {
                if (name.toLowerCase().endsWith('.jpg') || name.toLowerCase().endsWith('.png')) {
                  checkpointLinks.set(name, f.webViewLink);
                }
              });
              const checkpointExcel = await fetchStyledStoriesWorkbookBlob(checkpointLinks);
              const resExcel = await upsertBlobToDriveFolder(
                accessToken,
                folder.id,
                SHORTS_SEO_EXCEL_FILENAME,
                checkpointExcel,
                existingMap
              );
              existingMap.set(resExcel.file.name, resExcel.file);
            } catch {
              // Final save runs at the end of the loop
            }
          }
        } catch (err: any) {
          const msg = err?.message || 'Upload error';
          if (/401|invalid authentication|expired/i.test(msg)) {
            setActionAlert({
              type: 'error',
              text: 'Google session expired — dubara Sign in karein aur resume karein. Pehle se uploaded posters safely Drive mein maujood hain.',
            });
            failures.push({ code: story.storyCode, error: 'Session expired (HTTP 401)' });
            failed++;
            done++;
            setBulkProgress({
              total,
              done,
              uploaded,
              skipped,
              failed,
              currentCode: story.storyCode,
              currentTitle: story.titles.en,
            });
            break;
          }
          failures.push({ code: story.storyCode, error: msg });
          failed++;
        }

        done++;
        setBulkProgress({
          total,
          done,
          uploaded,
          skipped,
          failed,
          currentCode: story.storyCode,
          currentTitle: story.titles.en,
        });
      }

      // Refresh SEO Excel sheet in Drive with all latest Drive image links
      try {
        const linksMap = new Map<string, string>();
        existingMap.forEach((f, name) => {
          if (name.toLowerCase().endsWith('.jpg') || name.toLowerCase().endsWith('.png')) {
            linksMap.set(name, f.webViewLink);
          }
        });
        const excelBlob = await fetchStyledStoriesWorkbookBlob(linksMap);
        await upsertBlobToDriveFolder(
          accessToken,
          folder.id,
          SHORTS_SEO_EXCEL_FILENAME,
          excelBlob,
          existingMap
        );
      } catch {
        // Non-fatal; user can still re-download/update Excel separately
      }

      setBulkFailures(failures);
      if (!pauseRequestedRef.current && done === total) {
        setActionAlert({
          type: failed === 0 ? 'success' : 'info',
          text: `Completed! ${uploaded} uploaded, ${skipped} already existed, ${failed} failed. Excel file (${SHORTS_SEO_EXCEL_FILENAME}) bhi Drive links ke sath update ho gayi!`,
        });
      }
    } catch (err: any) {
      setActionAlert({
        type: 'error',
        text: err?.message || 'Bulk upload failed to initialize.',
      });
    } finally {
      setIsBulkRunning(false);
    }
  };

  const progressPct =
    bulkProgress && bulkProgress.total > 0
      ? Math.round((bulkProgress.done / bulkProgress.total) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Safety Guarantee Banner */}
      <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-black text-emerald-950">
              App ki {readyStories.length} Live 4:3 Images Bilkul Mehfooz Hain
            </div>
            <p className="text-xs text-emerald-800/90 leading-relaxed">
              Updated fonts + <strong>{SHORTS_SEO_EXCEL_FILENAME}</strong> seedha Google Drive folder{' '}
              <strong className="font-bold">{SHORTS_PROMO_SUBFOLDER_NAME}</strong> mein save/update honge — app ke andar koi image ya story change nahi hogi.
            </p>
          </div>
        </div>
        <a
          href={targetFolder?.webViewLink || SHORTS_PROMO_PARENT_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100/70 text-emerald-900 border border-emerald-300 text-xs font-bold shrink-0"
        >
          <FolderOpen className="w-4 h-4" />
          <span>{targetFolder ? 'Open Subfolder' : 'Open Parent Folder'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {actionAlert && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-2.5 text-xs font-semibold ${
            actionAlert.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : actionAlert.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-sky-50 border-sky-200 text-sky-900'
          }`}
        >
          {actionAlert.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : actionAlert.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          )}
          <span className="leading-relaxed">{actionAlert.text}</span>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Live 9:16 Poster Preview */}
        <div className="xl:col-span-5 bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-800 shadow-lg flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 text-white">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold">
                Live Preview — {selectedStory?.storyCode || 'CS-001'} (1080×1920)
              </span>
            </div>
            {isRenderingPreview && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-300 font-semibold">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Rendering...
              </span>
            )}
          </div>

          <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 shadow-2xl">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain block"
              aria-label={`YouTube Short promo poster preview for ${selectedStory?.titles.en || 'story'}`}
            />
            {previewError && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center text-rose-300 text-xs gap-2">
                <AlertCircle className="w-6 h-6 text-rose-400" />
                <span>{previewError}</span>
              </div>
            )}
          </div>

          <div className="mt-3 w-full max-w-[340px] rounded-xl bg-slate-800/80 border border-slate-700 p-3 text-[11px] text-slate-300 space-y-1">
            <div className="font-bold text-amber-300">Active Fonts Locked:</div>
            <div className="flex justify-between gap-2"><span>Title Heading:</span><span className="font-semibold text-white">Lilita One</span></div>
            <div className="flex justify-between gap-2"><span>Kids Moral Story:</span><span className="font-semibold text-white">Luckiest Guy</span></div>
            <div className="flex justify-between gap-2"><span>Read Story:</span><span className="font-semibold text-white">Baloo 2 ExtraBold</span></div>
            <div className="flex justify-between gap-2"><span>Subscribe Bar:</span><span className="font-semibold text-white">Montserrat ExtraBold</span></div>
          </div>
        </div>

        {/* Right: Controls & Drive Upload */}
        <div className="xl:col-span-7 space-y-5">
          {/* Card 1: Story Selector & Label Customization */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black text-slate-900">
                1. Preview Story ({readyStories.length} Ready)
              </h4>
              <span className="text-[11px] font-bold text-slate-500">
                {selectedStory?.storyCode} — {selectedStory?.titles.en}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search CS-001 or story title..."
                  className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <select
                value={selectedStory?.storyCode || 'CS-001'}
                onChange={(e) => setSelectedCode(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                {filteredStories.map((s) => (
                  <option key={s.storyCode} value={s.storyCode}>
                    {s.storyCode} — {s.titles.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="space-y-1 block">
                <span className="text-[11px] font-bold text-slate-600">Top Red Ribbon Text</span>
                <input
                  type="text"
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-[11px] font-bold text-slate-600">YouTube Handle Ribbon</span>
                <input
                  type="text"
                  value={channelHandle}
                  onChange={(e) => setChannelHandle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                />
              </label>
            </div>
          </div>

          {/* Card 2: Update Sample + Upload SEO Excel */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h4 className="text-sm font-black text-slate-900">
              2. Update Sample (New Fonts) + Upload SEO Excel to Drive
            </h4>

            {!accessToken ? (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Sign in with Google</strong> karte hi updated <strong>CS-001</strong> poster (Lilita One + Luckiest Guy + Baloo 2 + Montserrat) aur <strong>SEO Excel file</strong> automatically aap ke Drive folder mein update/upload ho jayengi.
                </p>
                <button
                  onClick={onConnectGoogle}
                  disabled={isSigningIn}
                  className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-300 shadow-xs cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                  <span>{isSigningIn ? 'Connecting...' : 'Sign in with Google'}</span>
                </button>
              </div>
            ) : (
              <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Connected: {oauthUserEmail || 'Google Drive Account'}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => selectedStory && void uploadSampleAndExcel(selectedStory, false)}
                disabled={!selectedStory || isUploadingSample || isBulkRunning || !accessToken}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isUploadingSample ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                <span>Update {selectedStory?.storyCode || 'CS-001'} + Upload SEO Excel</span>
              </button>

              <button
                onClick={handleDownloadSample}
                disabled={!selectedStory || isDownloading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {isDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>Download JPG</span>
              </button>

              <button
                onClick={handleDownloadExcel}
                disabled={readyStories.length === 0 || isDownloadingExcel}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {isDownloadingExcel ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <FileSpreadsheet className="w-4 h-4" />
                )}
                <span>Download SEO Excel (.xlsx)</span>
              </button>
            </div>

            {sampleResult && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-xs">
                <div className="font-black text-emerald-950 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Drive Files Updated!</span>
                </div>
                <div className="text-emerald-900 font-medium space-y-1">
                  <div className="break-all">
                    <strong>Poster ({sampleResult.replaced ? 'Replaced' : 'New'}):</strong> {sampleResult.file.name}
                  </div>
                  <div className="break-all">
                    <strong>Excel ({sampleResult.excelReplaced ? 'Updated' : 'New'}):</strong> {sampleResult.excelFile.name}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={sampleResult.file.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                  >
                    <span>Open Updated Poster</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={sampleResult.excelFile.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Open SEO Excel</span>
                  </a>
                  <a
                    href={sampleResult.folder.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Open Drive Subfolder</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Card 3: Bulk Upload All 401 */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black text-slate-900">
                3. Bulk Upload All {readyStories.length} Posters to Drive
              </h4>
              <span className="text-[11px] font-semibold text-slate-500">
                Duplicates auto-skipped · Excel auto-updated
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sample check karke pasand aa jaye to yahan se baqi tamam <strong>{readyStories.length}</strong> stories ke 9:16 posters naye fonts ke sath upload karein. Complete hone par Excel sheet mein sab ke Drive image links automatically update ho jayenge.
            </p>

            {confirmBulkOpen && !isBulkRunning && (
              <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 space-y-3">
                <div className="text-xs font-black text-amber-950">
                  Confirm Bulk Upload to Google Drive?
                </div>
                <p className="text-xs text-amber-900 leading-relaxed">
                  Yeh <strong>{readyStories.length}</strong> high-res (1080×1920 JPG) promotional posters render karke aap ke Drive folder <strong>{SHORTS_PROMO_SUBFOLDER_NAME}</strong> mein save karega aur SEO Excel file update karega. Already uploaded files auto-skip hongi.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleStartBulkUpload}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Yes, Start Upload ({readyStories.length})
                  </button>
                  <button
                    onClick={() => setConfirmBulkOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!isBulkRunning ? (
                <button
                  onClick={() => setConfirmBulkOpen(true)}
                  disabled={!accessToken || isUploadingSample || readyStories.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  <span>Upload All {readyStories.length} to Drive</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    pauseRequestedRef.current = true;
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                  <span>Pause After Current File</span>
                </button>
              )}
            </div>

            {bulkProgress && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>
                    {bulkProgress.done} / {bulkProgress.total} ({progressPct}%)
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Uploaded: {bulkProgress.uploaded} · Skipped: {bulkProgress.skipped} · Failed: {bulkProgress.failed}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                {bulkProgress.currentCode && (
                  <div className="text-[11px] text-slate-600 flex items-center gap-1.5">
                    {isBulkRunning && <Loader2 className="w-3 h-3 animate-spin text-emerald-600" />}
                    <span>
                      {isBulkRunning ? 'Processing:' : 'Last:'} <strong>{bulkProgress.currentCode}</strong> — {bulkProgress.currentTitle}
                    </span>
                  </div>
                )}
              </div>
            )}

            {bulkFailures.length > 0 && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 space-y-1 max-h-36 overflow-y-auto">
                <div className="text-[11px] font-bold text-rose-900">
                  Failed items ({bulkFailures.length}):
                </div>
                {bulkFailures.map((f) => (
                  <div key={f.code} className="text-[11px] text-rose-800">
                    <strong>{f.code}:</strong> {f.error}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import {
  collection,
  doc,
  setDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { KidsVideoItem } from '../types/kidsVideo';

const COLLECTION_NAME = 'kids_video_pipeline';

/**
 * Returns a direct static MP4 URL for downloading/playing a kids video without relying on /api/download/video.
 */
export function getDirectKidsVideoUrl(video: Partial<KidsVideoItem> | null | undefined): string {
  if (!video) return '';
  if (video.videoUrl && (video.videoUrl.startsWith('/') || video.videoUrl.startsWith('http'))) {
    return video.videoUrl;
  }
  const slug = (video.topicSlug || '').trim();
  if (slug) {
    return `/storage/kids_videos/${slug.endsWith('.mp4') ? slug : `${slug}.mp4`}`;
  }
  return '';
}

function extractVideoList(payload: unknown): KidsVideoItem[] {
  if (Array.isArray(payload)) {
    return payload as KidsVideoItem[];
  }
  if (payload && typeof payload === 'object' && Array.isArray((payload as { items?: unknown }).items)) {
    return (payload as { items: KidsVideoItem[] }).items;
  }
  return [];
}

async function safeFetchJson(url: string): Promise<unknown | null> {
  const res = await fetch(url);
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok || !contentType.includes('application/json')) return null;
  return res.json();
}

/**
 * Loads the list of all kids videos from backend, static public manifest, or Firestore.
 */
export async function fetchKidsVideoPipeline(options?: { syncToFirestore?: boolean }): Promise<KidsVideoItem[]> {
  try {
    // 1. Try server endpoint first (active in full-stack dev/server runtime)
    const data = await safeFetchJson('/api/kids-video/pipeline');
    const items = extractVideoList(data);
    if (items.length > 0) {
      if (options?.syncToFirestore) {
        syncVideosToFirestore(items).catch(() => {});
      }
      return items;
    }
  } catch {
    // Continue to static manifest fallback
  }

  try {
    // 2. Fallback to static public manifest (works directly on Vercel / static hosting)
    const staticData = await safeFetchJson('/storage/kids_videos/pipeline_manifest.json');
    const staticItems = extractVideoList(staticData);
    if (staticItems.length > 0) {
      return staticItems;
    }
  } catch {
    // Continue to Firestore fallback
  }

  // 3. Fallback to Firestore if server route and static manifest are unavailable
  try {
    const colRef = collection(db, COLLECTION_NAME);
    const q = query(colRef, orderBy('creationDate', 'desc'));
    const snap = await getDocs(q);
    const list: KidsVideoItem[] = [];
    snap.forEach((d) => {
      list.push(d.data() as KidsVideoItem);
    });
    if (list.length > 0) return list;
  } catch (err) {
    console.warn('[KidsVideoService] Firestore fetch fallback notice:', err);
  }

  return [];
}

/**
 * Synchronizes video records to Firestore kids_video_pipeline collection
 */
export async function syncVideosToFirestore(items: KidsVideoItem[]): Promise<void> {
  for (const item of items) {
    try {
      const docRef = doc(db, COLLECTION_NAME, item.contentId);
      await setDoc(docRef, item, { merge: true });
    } catch (err) {
      console.warn(`[KidsVideoService] Could not sync doc ${item.contentId} to Firestore:`, err);
    }
  }
}

/**
 * Triggers video generation for a topic (with duplicate check)
 */
export async function triggerKidsVideoGeneration(
  topic = 'A for Apple',
  category = 'Alphabet',
  forceRegenerate = false
): Promise<{ success: boolean; record?: KidsVideoItem; error?: string }> {
  try {
    const res = await fetch('/api/kids-video/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic,
        category,
        forceRegenerate,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      return { success: false, error: data.error || 'Video generation failed' };
    }

    // Save newly created record to Firestore
    if (data.record) {
      try {
        const docRef = doc(db, COLLECTION_NAME, data.record.contentId);
        await setDoc(docRef, data.record, { merge: true });
      } catch (firestoreErr) {
        console.warn('[KidsVideoService] Firestore save notice:', firestoreErr);
      }
    }

    return { success: true, record: data.record };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error triggering video generation' };
  }
}

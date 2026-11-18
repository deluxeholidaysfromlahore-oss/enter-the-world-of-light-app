import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db, auth } from './firebase';
import { ContentItem } from '../types';
import { activityPointsService } from './activityPointsService';

export interface ReadingProgressItem {
  itemId: string;
  title: string;
  category?: string;
  scrollProgress: number;
  isRead: boolean;
  readAt?: string;
  updatedAt: string;
}

const STORAGE_KEY = 'ewll_reading_progress_v1';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

type ReadingListener = (items: Record<string, ReadingProgressItem>) => void;

class ReadingProgressService {
  private items: Record<string, ReadingProgressItem>;
  private listeners: Set<ReadingListener> = new Set();
  private rewardedThisSession: Set<string> = new Set();

  constructor() {
    this.items = this.loadLocal();
  }

  private loadLocal(): Record<string, ReadingProgressItem> {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return {};
  }

  private saveLocal(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch {
      // Ignore quota issues
    }
    this.notify();
  }

  private notify(): void {
    const snapshot = { ...this.items };
    this.listeners.forEach((cb) => {
      try {
        cb(snapshot);
      } catch (e) {
        console.warn('ReadingProgress listener error:', e);
      }
    });
  }

  public subscribe(listener: ReadingListener): () => void {
    this.listeners.add(listener);
    listener({ ...this.items });
    return () => this.listeners.delete(listener);
  }

  public getItemProgress(itemId: string): ReadingProgressItem | null {
    return this.items[itemId] || null;
  }

  public isItemRead(itemId: string): boolean {
    return Boolean(this.items[itemId]?.isRead);
  }

  public getAllItems(): Record<string, ReadingProgressItem> {
    return { ...this.items };
  }

  public getReadCount(): number {
    return Object.values(this.items).filter((item) => item.isRead).length;
  }

  public updateScrollProgress(item: ContentItem, percent: number): void {
    const clamped = Math.min(100, Math.max(0, Math.round(percent)));
    const prev = this.items[item.id];
    const nextMax = Math.max(prev?.scrollProgress || 0, clamped);

    // Only write if progress actually increased
    if (prev && nextMax <= prev.scrollProgress) return;

    const now = new Date().toISOString();
    this.items[item.id] = {
      itemId: item.id,
      title: item.title,
      category: item.category,
      scrollProgress: nextMax,
      isRead: Boolean(prev?.isRead),
      readAt: prev?.readAt,
      updatedAt: now,
    };
    this.saveLocal();
  }

  public async setReadStatus(
    item: ContentItem,
    isRead: boolean,
    currentScrollProgress?: number
  ): Promise<{ isRead: boolean; xpAwarded: number }> {
    const prev = this.items[item.id];
    const now = new Date().toISOString();
    const resolvedProgress = isRead
      ? 100
      : Math.max(prev?.scrollProgress || 0, currentScrollProgress || 0);

    const wasAlreadyRead = Boolean(prev?.isRead);

    this.items[item.id] = {
      itemId: item.id,
      title: item.title,
      category: item.category,
      scrollProgress: resolvedProgress,
      isRead,
      readAt: isRead ? prev?.readAt || now : undefined,
      updatedAt: now,
    };
    this.saveLocal();

    let xpAwarded = 0;
    if (isRead && !wasAlreadyRead && !this.rewardedThisSession.has(item.id)) {
      this.rewardedThisSession.add(item.id);
      const isUrdu =
        item.category?.toLowerCase().includes('urdu') ||
        item.subcategory?.toLowerCase().includes('urdu') ||
        Boolean(item.contentBodyUrdu);
      xpAwarded = isUrdu ? 35 : 25;

      activityPointsService
        .trackActivity({
          category: 'reading',
          itemId: `read_${item.id}`,
          title: item.title,
          isUrduStory: isUrdu,
          xpEarned: xpAwarded,
        })
        .catch(() => {});
    }

    // Sync to Firestore if signed in (respecting firestore.rules isValidId & isValidUserScopedItem)
    const user = auth.currentUser;
    if (user) {
      const progressId = sanitizeId(`${user.uid}_reading_${item.id}`);
      const historyId = sanitizeId(`${user.uid}_${item.id}`);
      try {
        await setDoc(
          doc(db, 'progress', progressId),
          {
            id: progressId,
            userId: user.uid,
            moduleType: 'reading',
            moduleId: item.id,
            itemId: item.id,
            title: item.title,
            category: item.category || 'Reading',
            score: isRead ? 100 : resolvedProgress,
            xpEarned: xpAwarded,
            completed: isRead,
            status: isRead ? 'read' : 'in_progress',
            scrollProgress: resolvedProgress,
            updatedAt: now,
          },
          { merge: true }
        );

        if (isRead) {
          await setDoc(
            doc(db, 'learningHistory', historyId),
            {
              id: historyId,
              userId: user.uid,
              itemId: item.id,
              title: item.title,
              status: 'completed',
              updatedAt: now,
            },
            { merge: true }
          );
        }
      } catch (err) {
        console.warn('Firestore reading progress sync notice:', err);
      }
    }

    return { isRead, xpAwarded };
  }

  public async loadFromFirebase(userId: string): Promise<void> {
    if (!userId) return;
    try {
      const q = query(
        collection(db, 'progress'),
        where('userId', '==', userId),
        where('moduleType', '==', 'reading')
      );
      const snap = await getDocs(q);
      let changed = false;

      snap.docs.forEach((docSnap) => {
        const data = docSnap.data();
        const itemId = (data.moduleId || data.itemId) as string | undefined;
        if (!itemId) return;

        const existing = this.items[itemId];
        const remoteScroll = typeof data.scrollProgress === 'number' ? data.scrollProgress : 0;
        const remoteRead = Boolean(data.completed || data.status === 'read');

        if (!existing || remoteRead !== existing.isRead || remoteScroll > existing.scrollProgress) {
          this.items[itemId] = {
            itemId,
            title: (data.title as string) || existing?.title || itemId,
            category: (data.category as string) || existing?.category,
            scrollProgress: Math.max(existing?.scrollProgress || 0, remoteScroll),
            isRead: Boolean(existing?.isRead || remoteRead),
            readAt: existing?.readAt || (remoteRead ? (data.updatedAt as string) : undefined),
            updatedAt: (data.updatedAt as string) || new Date().toISOString(),
          };
          changed = true;
        }
      });

      if (changed) {
        this.saveLocal();
      }
    } catch (err) {
      console.warn('ReadingProgress Firebase load notice:', err);
    }
  }
}

export const readingProgressService = new ReadingProgressService();

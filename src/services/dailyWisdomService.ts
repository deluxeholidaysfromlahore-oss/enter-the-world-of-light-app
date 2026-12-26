import { doc, setDoc } from 'firebase/firestore';
import { db, auth } from './firebase';

export interface DailyWisdomItem {
  id: string;
  quote: string;
  quoteUrdu: string;
  moral: string;
  moralUrdu: string;
  source: string;
  category: string;
}

export interface DailyWisdomState {
  lastVisitDate: string | null;
  dismissedBannerDate: string | null;
  lastReadDate: string | null;
  unread: boolean;
}

const STORAGE_KEY = 'ewll_daily_wisdom_state_v1';

export const DAILY_WISDOM_COLLECTION: DailyWisdomItem[] = [
  {
    id: 'wisdom-01',
    quote: 'A kind word is like a lantern — it lights someone else’s path and warms your own heart too.',
    quoteUrdu: 'میٹھا بول ایک چراغ کی مانند ہے جو دوسروں کا راستہ بھی روشن کرتا ہے اور اپنے دل کو بھی سکون دیتا ہے۔',
    moral: 'Speak gently today; kindness costs nothing yet means everything.',
    moralUrdu: 'آج سب سے نرمی اور پیار سے بات کریں۔',
    source: 'Moral Treasury',
    category: 'Kindness',
  },
  {
    id: 'wisdom-02',
    quote: 'Seek knowledge from the cradle to the grave, for every question opens a new door of wonder.',
    quoteUrdu: 'ماں کی گود سے قبر تک علم حاصل کرو، کیونکہ ہر سوال حیرت اور روشنی کا نیا دروازہ کھولتا ہے۔',
    moral: 'Never feel shy to ask questions and learn one new thing today.',
    moralUrdu: 'سوال پوچھنے میں جھجک محسوس نہ کریں اور روز ایک نئی بات سیکھیں۔',
    source: 'Prophetic & Classical Wisdom',
    category: 'Learning',
  },
  {
    id: 'wisdom-03',
    quote: 'Do not look at how small your effort seems; even the tiniest candle turns away deep darkness.',
    quoteUrdu: 'یہ نہ دیکھو کہ تمہاری کوشش کتنی چھوٹی ہے، ایک ننھا سا چراغ بھی گہرے اندھیرے کو مٹا دیتا ہے۔',
    moral: 'Small daily habits of reading and practice build great minds.',
    moralUrdu: 'روزانہ تھوڑا پڑھنا اور مشق کرنا آپ کو کامیاب بناتا ہے۔',
    source: 'Inspired by Allama Iqbal',
    category: 'Perseverance',
  },
  {
    id: 'wisdom-04',
    quote: 'Honesty makes the heart light like a bird, while untruth turns into a heavy stone.',
    quoteUrdu: 'سچائی دل کو پرندے کی طرح ہلکا پھلکا رکھتی ہے، جبکہ جھوٹ دل پر بوجھ بن جاتا ہے۔',
    moral: 'Always choose the truth, even when it feels difficult.',
    moralUrdu: 'ہمیشہ سچ کا ساتھ دیں، چاہے مشکل ہی کیوں نہ ہو۔',
    source: 'Fables of Luqman',
    category: 'Honesty',
  },
  {
    id: 'wisdom-05',
    quote: 'Look closely at the ant: it carries little by little, yet builds a whole home without giving up.',
    quoteUrdu: 'چیونٹی کو غور سے دیکھو: وہ ذرا ذرا کر کے دانہ اٹھاتی ہے اور ہمت ہارے بغیر اپنا گھر بنا لیتی ہے۔',
    moral: 'Patience and steady work always finish what rushing cannot.',
    moralUrdu: 'صبر اور مسلسل محنت ہر مشکل کام کو آسان بنا دیتی ہے۔',
    source: 'Nature Parables',
    category: 'Patience',
  },
  {
    id: 'wisdom-06',
    quote: 'Gratitude turns what we already have into a feast of joy.',
    quoteUrdu: 'شکر گزاری ہماری موجود نعمتوں کو خوشی اور برکت کے خزانے میں بدل دیتی ہے۔',
    moral: 'Say “Thank You” and “Alhamdulillah” for three blessings today.',
    moralUrdu: 'آج اپنی تین نعمتوں پر دل سے شکر ادا کریں۔',
    source: 'Eastern Wisdom',
    category: 'Gratitude',
  },
  {
    id: 'wisdom-07',
    quote: 'True strength is not winning an argument in anger, but calming your heart with a smile.',
    quoteUrdu: 'اصل طاقت غصے میں جیت جانے میں نہیں، بلکہ مسکرا کر اپنے غصے کو قابو میں رکھنے میں ہے۔',
    moral: 'Take three slow breaths whenever you feel upset.',
    moralUrdu: 'جب کبھی غصہ آئے تو گہری سانس لیں اور خود کو پُرسکون رکھیں۔',
    source: 'Moral Fables',
    category: 'Self-Control',
  },
  {
    id: 'wisdom-08',
    quote: 'Share a single spoon of honey and its sweetness doubles; share knowledge and it multiplies forever.',
    quoteUrdu: 'علم بانٹنے سے کم نہیں ہوتا بلکہ روشنی کی طرح اور زیادہ پھیلتا ہے۔',
    moral: 'Teach a friend or sibling one cool fact you learned today.',
    moralUrdu: 'آج جو اچھی بات سیکھی ہے وہ اپنے دوست یا بہن بھائی کو بھی سکھائیں۔',
    source: 'Rumi Inspired',
    category: 'Generosity',
  },
  {
    id: 'wisdom-09',
    quote: 'Respecting elders opens doors of wisdom, and caring for younger ones fills the world with peace.',
    quoteUrdu: 'بڑوں کا ادب حکمت کے دروازے کھولتا ہے اور چھوٹوں سے شفقت دنیا کو پُرامن بناتی ہے۔',
    moral: 'Greet your parents or teachers warmly today.',
    moralUrdu: 'آج اپنے والدین اور اساتذہ کا احترام اور پیار سے حال پوچھیں۔',
    source: 'Family Values',
    category: 'Respect',
  },
  {
    id: 'wisdom-10',
    quote: 'A good book is a quiet friend that takes you across oceans without leaving your chair.',
    quoteUrdu: 'اچھی کتاب ایک خاموش دوست ہے جو آپ کو گھر بیٹھے علم کے سمندروں کی سیر کرا دیتی ہے۔',
    moral: 'Read at least one story or poem with curiosity today.',
    moralUrdu: 'آج کم از کم ایک کہانی یا نظم ضرور شوق سے پڑھیں۔',
    source: 'Literary Heritage',
    category: 'Reading',
  },
  {
    id: 'wisdom-11',
    quote: 'Keep your promises even in little things; trust is built one kept word at a time.',
    quoteUrdu: 'چھوٹی باتوں میں بھی اپنا وعدہ پورا کریں، کیونکہ اعتماد ہر سچے بول سے مضبوط ہوتا ہے۔',
    moral: 'Do one helpful task you promised to complete today.',
    moralUrdu: 'آج کوئی ایک وعدہ یا ذمہ داری ایمانداری سے پوری کریں۔',
    source: 'Character Builder',
    category: 'Trustworthiness',
  },
  {
    id: 'wisdom-12',
    quote: 'Raindrops never complain about falling far from the clouds — they hurry to help flowers bloom.',
    quoteUrdu: 'بارش کے قطرے بادلوں سے بچھڑنے کا شکوہ نہیں کرتے بلکہ پھولوں کو کھلانے کی خوشی بانٹتے ہیں۔',
    moral: 'Look for a way to cheer someone up today.',
    moralUrdu: 'آج کسی اداس چہرے پر مسکراہٹ لانے کی کوشش کریں۔',
    source: 'Sufi Parable',
    category: 'Compassion',
  },
  {
    id: 'wisdom-13',
    quote: 'Mistakes are stepping stones, never stop signs — every scholar once misspelled their very first letter.',
    quoteUrdu: 'غلطیاں رکاوٹ نہیں بلکہ سیکھنے کی سیڑھیاں ہیں؛ ہر عالم نے پہلے دن الف بے ہی سیکھی تھی۔',
    moral: 'If something feels tricky today, try one more time with courage.',
    moralUrdu: 'اگر کوئی سبق مشکل لگے تو ہمت نہ ہاریں، ایک بار پھر کوشش کریں۔',
    source: 'Growth Mindset',
    category: 'Courage',
  },
  {
    id: 'wisdom-14',
    quote: 'Cleanliness of hands keeps the body bright; cleanliness of thoughts keeps the soul shining.',
    quoteUrdu: 'ہاتھوں کی صفائی جسم کو تندرست رکھتی ہے اور خیالات کی پاکیزگی دل کو روشن رکھتی ہے۔',
    moral: 'Tidy your desk or study space before you start learning.',
    moralUrdu: 'پڑھنے سے پہلے اپنی کتابیں اور جگہ صاف ستھری رکھیں۔',
    source: 'Daily Adab',
    category: 'Mindfulness',
  },
];

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const WISDOM_ROTATION_EPOCH_DAY = Math.floor(Date.UTC(2026, 11, 21) / DAY_MS);

function getDayNumberFromDateKey(dateKey: string): number {
  const parts = dateKey.split('-').map((p) => Number(p));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / DAY_MS);
  }
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
}

export function getDailyWisdomForDate(dateKey: string = getLocalDateKey()): DailyWisdomItem {
  // Strict 24-hour sequential rotation: wisdom-01 -> wisdom-02 -> ... -> wisdom-14 -> wisdom-01
  const dayNumber = getDayNumberFromDateKey(dateKey);
  const total = DAILY_WISDOM_COLLECTION.length;
  const index = (((dayNumber - WISDOM_ROTATION_EPOCH_DAY) % total) + total) % total;
  return DAILY_WISDOM_COLLECTION[index];
}

export interface DailyWisdomSnapshot {
  wisdom: DailyWisdomItem;
  dateKey: string;
  unread: boolean;
  shouldShowBanner: boolean;
  isFirstVisitToday: boolean;
}

type WisdomListener = (snapshot: DailyWisdomSnapshot) => void;

class DailyWisdomService {
  private state: DailyWisdomState;
  private firstVisitToday: boolean = false;
  private lastKnownDateKey: string;
  private listeners: Set<WisdomListener> = new Set();

  constructor() {
    this.state = this.loadState();
    this.lastKnownDateKey = getLocalDateKey();
  }

  private loadState(): DailyWisdomState {
    if (typeof window === 'undefined') {
      return {
        lastVisitDate: null,
        dismissedBannerDate: null,
        lastReadDate: null,
        unread: false,
      };
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lastVisitDate: parsed.lastVisitDate || null,
          dismissedBannerDate: parsed.dismissedBannerDate || null,
          lastReadDate: parsed.lastReadDate || null,
          unread: Boolean(parsed.unread),
        };
      }
    } catch {
      // Fallback
    }
    return {
      lastVisitDate: null,
      dismissedBannerDate: null,
      lastReadDate: null,
      unread: false,
    };
  }

  private saveState(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
    this.notify();
  }

  private notify(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((cb) => {
      try {
        cb(snap);
      } catch (e) {
        console.warn('DailyWisdom listener error:', e);
      }
    });
  }

  public getSnapshot(): DailyWisdomSnapshot {
    const today = getLocalDateKey();
    const wisdom = getDailyWisdomForDate(today);
    const isUnreadToday = this.state.lastReadDate !== today && this.state.unread;
    const shouldShowBanner =
      this.state.lastVisitDate === today &&
      this.state.dismissedBannerDate !== today &&
      this.state.lastReadDate !== today;

    return {
      wisdom,
      dateKey: today,
      unread: isUnreadToday,
      shouldShowBanner,
      isFirstVisitToday: this.firstVisitToday,
    };
  }

  public subscribe(listener: WisdomListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  /**
   * Checks whether today is the user's first visit of the calendar day.
   * Highlights a new Daily Wisdom notification once per day.
   */
  public checkAndTriggerFirstDailyVisit(): DailyWisdomSnapshot {
    const today = getLocalDateKey();
    if (this.state.lastVisitDate !== today) {
      this.firstVisitToday = true;
      this.state = {
        lastVisitDate: today,
        dismissedBannerDate: null,
        lastReadDate: this.state.lastReadDate,
        unread: true,
      };
      this.saveState();

      // Best-effort sync to user's Firestore notifications if signed in
      const user = auth.currentUser;
      if (user) {
        const wisdom = getDailyWisdomForDate(today);
        const docId = `${user.uid}_wisdom_${today}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
        setDoc(
          doc(db, 'notifications', docId),
          {
            id: docId,
            userId: user.uid,
            itemId: wisdom.id,
            title: `Daily Wisdom (${today}): ${wisdom.category}`,
            status: 'unread',
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
    }
    return this.getSnapshot();
  }

  public dismissBanner(): void {
    const today = getLocalDateKey();
    this.state = {
      ...this.state,
      dismissedBannerDate: today,
    };
    this.saveState();
  }

  public markAsRead(): void {
    const today = getLocalDateKey();
    this.state = {
      ...this.state,
      lastReadDate: today,
      dismissedBannerDate: today,
      unread: false,
    };
    this.saveState();

    const user = auth.currentUser;
    if (user) {
      const docId = `${user.uid}_wisdom_${today}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
      setDoc(
        doc(db, 'notifications', docId),
        {
          id: docId,
          userId: user.uid,
          status: 'read',
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      ).catch(() => {});
    }
  }

  /**
   * Checks if the 24-hour local calendar day rolled over while the app stayed open
   * and advances Daily Wisdom to the next sequential topic automatically.
   */
  public checkDayRollover(): void {
    const today = getLocalDateKey();
    if (today !== this.lastKnownDateKey) {
      this.lastKnownDateKey = today;
      this.checkAndTriggerFirstDailyVisit();
    }
  }
}

export const dailyWisdomService = new DailyWisdomService();

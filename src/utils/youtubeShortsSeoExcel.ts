// Generates an SEO-ready Excel (.xlsx) workbook for all 401 YouTube Shorts promo posters.
import * as XLSX from 'xlsx';
import { buildShortPosterFileName } from './youtubeShortPosterRenderer';

export interface SeoStoryInput {
  storyCode: string;
  categoryNameEn?: string;
  ageGroup?: string;
  titles: { en: string; ur: string; rmu: string };
  morals?: { en: string; ur: string; rmu: string };
}

export interface BloggerLedgerLinkEntry {
  storyCode?: string;
  language?: string;
  blogId?: string;
  postUrl?: string;
}

export const SHORTS_SEO_EXCEL_FILENAME = 'YouTube_Shorts_401_Stories_SEO_Titles.xlsx';
const PUBLIC_APP_BASE_URL = 'https://ais-pre-qw4kgkghab5s5tnujz2mi3-542015737009.asia-east1.run.app';

function cleanText(text?: string): string {
  return (text || '').replace(/\s+/g, ' ').trim();
}

function resolveStoryLanguageLink(
  storyCode: string,
  lang: 'en' | 'ur' | 'rmu',
  ledger?: Record<string, BloggerLedgerLinkEntry>,
  preferredBlogId?: string
): string {
  if (!ledger) return '';

  // 1. Prefer the currently selected blog ID
  if (preferredBlogId) {
    const exact = ledger[`${storyCode}|${lang}|${preferredBlogId}`];
    if (exact?.postUrl) return exact.postUrl;
  }

  // 2. Fallback to any blog ID matching this storyCode + language
  const prefix = `${storyCode}|${lang}|`;
  for (const [key, entry] of Object.entries(ledger)) {
    if (key.startsWith(prefix) && entry?.postUrl) {
      return entry.postUrl;
    }
  }
  return '';
}

function buildSeoYouTubeTitle(story: SeoStoryInput): string {
  const heading = cleanText(story.titles.en);
  const category = cleanText(story.categoryNameEn);

  const candidates = [
    `${heading} | Kids Moral Story in English & Urdu #Shorts`,
    `${heading} | Kids Moral Story #Shorts`,
    `${heading} | Moral Story for Kids #Shorts`,
    `${heading} #Shorts`,
  ];

  if (category && /islamic|prophet|quran|sahaba|ramadan|eid/i.test(category)) {
    candidates.unshift(
      `${heading} | Islamic Moral Story for Kids #Shorts`,
      `${heading} | Islamic Kids Story #Shorts`
    );
  } else if (category && /bedtime|sleep|lullaby|moon|night/i.test(category)) {
    candidates.unshift(
      `${heading} | Bedtime Moral Story for Kids #Shorts`,
      `${heading} | Bedtime Story #Shorts`
    );
  } else if (category && /science|space|stem|coding|robot|tech/i.test(category)) {
    candidates.unshift(`${heading} | Science & Moral Story for Kids #Shorts`);
  }

  for (const cand of candidates) {
    if (cand.length <= 100) return cand;
  }
  return `${heading.slice(0, 91).trim()} #Shorts`;
}

function buildSeoKeywords(story: SeoStoryInput): string {
  const heading = cleanText(story.titles.en);
  const rmu = cleanText(story.titles.rmu);
  const category = cleanText(story.categoryNameEn) || 'Moral Stories';

  const base = [
    heading,
    `${heading} story`,
    'kids moral story',
    'moral stories for kids',
    'kids stories in english',
    'urdu moral stories',
    'bachon ki kahaniyan',
    'short moral story',
    'bedtime stories for kids',
    'kids story youtube shorts',
    category.toLowerCase(),
    rmu ? `${rmu} kahani` : '',
    'enter the world of light',
    'moral lesson story for children',
  ];

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const tag of base) {
    const t = tag.trim();
    if (!t) continue;
    const key = t.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(t);
    }
  }
  return unique.join(', ');
}

function buildHashtags(story: SeoStoryInput): string {
  const categoryTag = (story.categoryNameEn || '')
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');

  const tags = [
    '#Shorts',
    '#KidsMoralStory',
    '#MoralStoriesForKids',
    '#KidsStories',
    '#UrduMoralStories',
    '#BachonKiKahaniyan',
    '#BedtimeStories',
    categoryTag ? `#${categoryTag}` : '',
    '#EnterTheWorldOfLight',
  ].filter(Boolean);

  return Array.from(new Set(tags)).join(' ');
}

const READ_STORY_CTA_LINE =
  'Click the link below to read the full story in English, Urdu & Roman Urdu! | Neeche diye gaye link par click karke poori kahani parhein!';

function buildDescription(
  story: SeoStoryInput,
  channelHandle: string,
  links: { en: string; ur: string; rmu: string; app: string }
): string {
  const enTitle = cleanText(story.titles.en);
  const urTitle = cleanText(story.titles.ur);
  const rmuTitle = cleanText(story.titles.rmu);
  const moral = cleanText(story.morals?.en);
  const category = cleanText(story.categoryNameEn) || 'Kids Moral Stories';
  const tags = buildHashtags(story);

  const lines: string[] = [
    enTitle,
    ...(urTitle ? [urTitle] : []),
    ...(rmuTitle ? [rmuTitle] : []),
    '',
    moral
      ? `Moral of the Story: ${moral}`
      : 'A heartwarming moral story designed for children ages 6-10.',
    `Category: ${category}`,
    '',
    '📖 Click the link below to read the full story:',
    `• English Story Link: ${links.en || links.app}`,
    `• Urdu Story Link: ${links.ur || links.app}`,
    `• Roman Urdu Story Link: ${links.rmu || links.app}`,
    `• Read on App (All 3 Languages): ${links.app}`,
    '',
    `Subscribe to ${channelHandle} for daily Kids Moral Stories & learning shorts.`,
    '',
    tags,
  ];
  return lines.join('\n');
}

export interface BuildShortsSeoWorkbookOptions {
  stories: SeoStoryInput[];
  driveLinksByFileName?: Map<string, string>;
  channelHandle?: string;
  bloggerLedger?: Record<string, BloggerLedgerLinkEntry>;
  selectedBlogId?: string;
}

export function buildShortsSeoWorkbookBlob(
  storiesOrOptions: SeoStoryInput[] | BuildShortsSeoWorkbookOptions,
  driveLinksArg: Map<string, string> = new Map(),
  channelHandleArg = '/@EntertheWorldofLight'
): Blob {
  const opts: BuildShortsSeoWorkbookOptions = Array.isArray(storiesOrOptions)
    ? {
        stories: storiesOrOptions,
        driveLinksByFileName: driveLinksArg,
        channelHandle: channelHandleArg,
      }
    : storiesOrOptions;

  const {
    stories,
    driveLinksByFileName = new Map(),
    channelHandle = '/@EntertheWorldofLight',
    bloggerLedger,
    selectedBlogId,
  } = opts;

  const rows = stories.map((story) => {
    const enTitle = cleanText(story.titles.en);
    const urTitle = cleanText(story.titles.ur);
    const rmuTitle = cleanText(story.titles.rmu);
    const fileName = buildShortPosterFileName(story.storyCode, enTitle);
    const youtubeTitle = buildSeoYouTubeTitle(story);

    const enLink = resolveStoryLanguageLink(story.storyCode, 'en', bloggerLedger, selectedBlogId);
    const urLink = resolveStoryLanguageLink(story.storyCode, 'ur', bloggerLedger, selectedBlogId);
    const rmuLink = resolveStoryLanguageLink(story.storyCode, 'rmu', bloggerLedger, selectedBlogId);
    const appLink = `${PUBLIC_APP_BASE_URL}/stories/${story.storyCode}`;

    return {
      'Story Code': story.storyCode,
      'Image File Name': fileName,
      'Poster Heading': enTitle,
      'English Title': enTitle,
      'Urdu Title': urTitle,
      'Roman Urdu Title': rmuTitle,
      'YouTube Shorts Title (SEO)': youtubeTitle,
      'Title Length': youtubeTitle.length,
      'YouTube Description': buildDescription(story, channelHandle, {
        en: enLink,
        ur: urLink,
        rmu: rmuLink,
        app: appLink,
      }),
      'Read Story CTA Line': READ_STORY_CTA_LINE,
      'English Story Link': enLink,
      'Urdu Story Link': urLink,
      'Roman Urdu Story Link': rmuLink,
      'App Story Link': appLink,
      'SEO Keywords / Tags': buildSeoKeywords(story),
      Hashtags: buildHashtags(story),
      Category: cleanText(story.categoryNameEn) || 'Moral Stories',
      'Age Group': cleanText(story.ageGroup) || '6-10',
      'Moral / Lesson (EN)': cleanText(story.morals?.en),
      'Drive Image Link': driveLinksByFileName.get(fileName) || '',
    };
  });

  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.json_to_sheet(rows);
  sheet['!cols'] = [
    { wch: 10 }, // Story Code
    { wch: 28 }, // Image File Name
    { wch: 24 }, // Poster Heading
    { wch: 24 }, // English Title
    { wch: 22 }, // Urdu Title
    { wch: 24 }, // Roman Urdu Title
    { wch: 34 }, // YouTube Shorts Title (SEO)
    { wch: 11 }, // Title Length
    { wch: 32 }, // YouTube Description (compact — full text preserved inside cell!)
    { wch: 28 }, // Read Story CTA Line
    { wch: 26 }, // English Story Link
    { wch: 26 }, // Urdu Story Link
    { wch: 26 }, // Roman Urdu Story Link
    { wch: 28 }, // App Story Link
    { wch: 28 }, // SEO Keywords / Tags
    { wch: 24 }, // Hashtags
    { wch: 18 }, // Category
    { wch: 9 },  // Age Group
    { wch: 26 }, // Moral / Lesson (EN)
    { wch: 26 }, // Drive Image Link
  ];

  // Fixed compact row heights so multi-line descriptions never stretch rows giant
  sheet['!rows'] = [{ hpt: 24 }, ...rows.map(() => ({ hpt: 20 }))];

  // Freeze top header row and enable AutoFilter across all columns
  const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
  sheet['!autofilter'] = { ref: XLSX.utils.encode_range(range) };
  (sheet as any)['!views'] = [{ state: 'frozen', ySplit: 1 }];

  XLSX.utils.book_append_sheet(workbook, sheet, 'YouTube Shorts SEO');

  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

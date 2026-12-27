// Generates a clean, minimal SEO-ready Excel (.xlsx) workbook for all 401 YouTube Shorts stories
// with separate English/Urdu/Roman Urdu SEO titles, clean SEO descriptions, and clickable working links.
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
export const PUBLIC_APP_BASE_URL = 'https://enter-the-world-of-light-app-wv97.vercel.app';

function cleanText(text?: string): string {
  return (text || '').replace(/\s+/g, ' ').trim();
}

// Always returns a standalone live App link for the story & language — 100% independent of Blogger.
function resolveStoryLanguageLink(
  storyCode: string,
  lang: 'en' | 'ur' | 'rmu'
): string {
  return `${PUBLIC_APP_BASE_URL}/stories/${storyCode}?lang=${lang}`;
}

function fitYouTubeTitle(candidates: string[], fallback: string): string {
  for (const cand of candidates) {
    const cleaned = cleanText(cand);
    if (cleaned && cleaned.length <= 100) return cleaned;
  }
  return cleanText(fallback).slice(0, 91).trim() + ' #Shorts';
}

function buildEnglishSeoTitle(story: SeoStoryInput): string {
  const heading = cleanText(story.titles.en);
  const category = cleanText(story.categoryNameEn);

  const candidates = [
    `${heading} | Kids Moral Story #Shorts`,
    `${heading} | Moral Story for Kids #Shorts`,
    `${heading} #Shorts`,
  ];

  if (category && /islamic|prophet|quran|sahaba|ramadan|eid/i.test(category)) {
    candidates.unshift(`${heading} | Islamic Kids Story #Shorts`);
  } else if (category && /bedtime|sleep|lullaby|moon|night/i.test(category)) {
    candidates.unshift(`${heading} | Bedtime Story for Kids #Shorts`);
  } else if (category && /science|space|stem|coding|robot|tech/i.test(category)) {
    candidates.unshift(`${heading} | Science Story for Kids #Shorts`);
  }

  return fitYouTubeTitle(candidates, heading);
}

function buildUrduSeoTitle(story: SeoStoryInput): string {
  const heading = cleanText(story.titles.ur) || cleanText(story.titles.en);
  const candidates = [
    `${heading} | بچوں کی اخلاقی کہانی #Shorts`,
    `${heading} | اردو کہانی #Shorts`,
    `${heading} #Shorts`,
  ];
  return fitYouTubeTitle(candidates, heading);
}

function buildRomanUrduSeoTitle(story: SeoStoryInput): string {
  const heading = cleanText(story.titles.rmu) || cleanText(story.titles.en);
  const candidates = [
    `${heading} | Bachon Ki Akhlaqi Kahani #Shorts`,
    `${heading} | Urdu Moral Story #Shorts`,
    `${heading} #Shorts`,
  ];
  return fitYouTubeTitle(candidates, heading);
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
    '#UrduMoralStories',
    '#BachonKiKahaniyan',
    categoryTag ? `#${categoryTag}` : '',
    '#EnterTheWorldOfLight',
  ].filter(Boolean);

  return Array.from(new Set(tags)).join(' ');
}

function buildSeoDescription(
  story: SeoStoryInput,
  channelHandle: string,
  links: { en: string; ur: string; rmu: string }
): string {
  const enTitle = cleanText(story.titles.en);
  const urTitle = cleanText(story.titles.ur);
  const rmuTitle = cleanText(story.titles.rmu);
  const moral = cleanText(story.morals?.en);
  const tags = buildHashtags(story);

  const lines: string[] = [
    enTitle,
    ...(urTitle ? [urTitle] : []),
    ...(rmuTitle ? [rmuTitle] : []),
    '',
    moral
      ? `Moral: ${moral}`
      : 'A heartwarming moral story for children ages 6-10.',
    '',
    '📖 Read the full story online (click below):',
    `• English: ${links.en}`,
    `• Urdu: ${links.ur}`,
    `• Roman Urdu: ${links.rmu}`,
    '',
    `Subscribe: https://www.youtube.com/${channelHandle.replace(/^\/+/, '')}`,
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
    channelHandle = '/@EntertheWorldofLight',
  } = opts;

  const rows = stories.map((story) => {
    const enTitle = cleanText(story.titles.en);
    const fileName = buildShortPosterFileName(story.storyCode, enTitle);
    const enLink = resolveStoryLanguageLink(story.storyCode, 'en');
    const urLink = resolveStoryLanguageLink(story.storyCode, 'ur');
    const rmuLink = resolveStoryLanguageLink(story.storyCode, 'rmu');

    return {
      'Story Code': story.storyCode,
      'Image File Name': fileName,
      'English SEO Title': buildEnglishSeoTitle(story),
      'Urdu SEO Title': buildUrduSeoTitle(story),
      'Roman Urdu SEO Title': buildRomanUrduSeoTitle(story),
      'SEO Description': buildSeoDescription(story, channelHandle, {
        en: enLink,
        ur: urLink,
        rmu: rmuLink,
      }),
      'English Link': enLink,
      'Urdu Link': urLink,
      'Roman Urdu Link': rmuLink,
    };
  });

  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.json_to_sheet(rows);

  // Attach real clickable Excel / Google Sheets hyperlinks to columns G, H, I (English, Urdu, Roman Urdu Links)
  rows.forEach((row, idx) => {
    const r = idx + 2; // 1-indexed header is row 1
    const linkSpecs: Array<{ col: string; url: string; tip: string }> = [
      { col: 'G', url: row['English Link'], tip: `Open ${row['Story Code']} in English` },
      { col: 'H', url: row['Urdu Link'], tip: `Open ${row['Story Code']} in Urdu` },
      { col: 'I', url: row['Roman Urdu Link'], tip: `Open ${row['Story Code']} in Roman Urdu` },
    ];
    for (const spec of linkSpecs) {
      const addr = `${spec.col}${r}`;
      if (sheet[addr] && /^https?:\/\//i.test(spec.url)) {
        sheet[addr].l = { Target: spec.url, Tooltip: spec.tip };
      }
    }
  });

  sheet['!cols'] = [
    { wch: 11 }, // Story Code
    { wch: 30 }, // Image File Name
    { wch: 38 }, // English SEO Title
    { wch: 34 }, // Urdu SEO Title
    { wch: 38 }, // Roman Urdu SEO Title
    { wch: 46 }, // SEO Description
    { wch: 42 }, // English Link
    { wch: 42 }, // Urdu Link
    { wch: 42 }, // Roman Urdu Link
  ];

  // Compact row heights for easy scanning in Excel & Google Sheets
  sheet['!rows'] = [{ hpt: 26 }, ...rows.map(() => ({ hpt: 22 }))];

  const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
  sheet['!autofilter'] = { ref: XLSX.utils.encode_range(range) };
  (sheet as any)['!views'] = [{ state: 'frozen', ySplit: 1 }];

  XLSX.utils.book_append_sheet(workbook, sheet, '401 Stories SEO');

  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

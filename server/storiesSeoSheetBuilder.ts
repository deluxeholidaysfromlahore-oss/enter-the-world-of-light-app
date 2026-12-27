import fs from "fs";
import path from "path";
import ExcelJS from "exceljs";
import { KIDS_SEO_VERCEL_APP_URL } from "./kidsSeoSheetBuilder.ts";

export interface StoryCatalogRecord {
  storyCode: string;
  categoryNameEn?: string;
  ageGroup?: string;
  titles?: { en?: string; ur?: string; rmu?: string };
  morals?: { en?: string; ur?: string; rmu?: string };
}

export interface CleanStorySeoRow {
  storyCode: string;
  imageFileName: string;
  englishSeoTitle: string;
  urduSeoTitle: string;
  romanUrduSeoTitle: string;
  seoDescription: string;
  englishLink: string;
  urduLink: string;
  romanUrduLink: string;
}

const CHANNEL_HANDLE = "/@EntertheWorldofLight";

function cleanText(text?: string): string {
  return (text || "").replace(/\s+/g, " ").trim();
}

function buildShortPosterFileName(storyCode: string, title: string): string {
  const safeTitle = title
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 75);
  return `${storyCode} - ${safeTitle} (YouTube Short).jpg`;
}

function fitYouTubeTitle(candidates: string[], fallback: string): string {
  for (const cand of candidates) {
    const cleaned = cleanText(cand);
    if (cleaned && cleaned.length <= 100) return cleaned;
  }
  return `${cleanText(fallback).slice(0, 91).trim()} #Shorts`;
}

function buildEnglishSeoTitle(story: StoryCatalogRecord): string {
  const heading = cleanText(story.titles?.en);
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

function buildUrduSeoTitle(story: StoryCatalogRecord): string {
  const heading = cleanText(story.titles?.ur) || cleanText(story.titles?.en);
  return fitYouTubeTitle(
    [
      `${heading} | بچوں کی اخلاقی کہانی #Shorts`,
      `${heading} | اردو کہانی #Shorts`,
      `${heading} #Shorts`,
    ],
    heading
  );
}

function buildRomanUrduSeoTitle(story: StoryCatalogRecord): string {
  const heading = cleanText(story.titles?.rmu) || cleanText(story.titles?.en);
  return fitYouTubeTitle(
    [
      `${heading} | Bachon Ki Akhlaqi Kahani #Shorts`,
      `${heading} | Urdu Moral Story #Shorts`,
      `${heading} #Shorts`,
    ],
    heading
  );
}

function buildHashtags(story: StoryCatalogRecord): string {
  const categoryTag = (story.categoryNameEn || "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");
  return Array.from(
    new Set(
      [
        "#Shorts",
        "#KidsMoralStory",
        "#UrduMoralStories",
        "#BachonKiKahaniyan",
        categoryTag ? `#${categoryTag}` : "",
        "#EnterTheWorldOfLight",
      ].filter(Boolean)
    )
  ).join(" ");
}

// Standalone live App link per language — completely independent of Blogger backend ledger.
function resolveStoryLink(storyCode: string, lang: "en" | "ur" | "rmu"): string {
  return `${KIDS_SEO_VERCEL_APP_URL}/stories/${storyCode}?lang=${lang}`;
}

export function loadClean401StoriesSeoRows(rootDir: string): CleanStorySeoRow[] {
  const catalogPath = path.join(rootDir, "public/storage/stories_blogger_catalog.json");
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const stories: StoryCatalogRecord[] = Array.isArray(catalog)
    ? catalog
    : Array.isArray(catalog.stories)
      ? catalog.stories
      : [];

  return stories.map((story) => {
    const enTitle = cleanText(story.titles?.en);
    const urTitle = cleanText(story.titles?.ur);
    const rmuTitle = cleanText(story.titles?.rmu);
    const moral = cleanText(story.morals?.en);
    const englishLink = resolveStoryLink(story.storyCode, "en");
    const urduLink = resolveStoryLink(story.storyCode, "ur");
    const romanUrduLink = resolveStoryLink(story.storyCode, "rmu");

    const seoDescription = [
      enTitle,
      ...(urTitle ? [urTitle] : []),
      ...(rmuTitle ? [rmuTitle] : []),
      "",
      moral
        ? `Moral: ${moral}`
        : "A heartwarming moral story for children ages 6-10.",
      "",
      "📖 Read the full story online (click below):",
      `• English: ${englishLink}`,
      `• Urdu: ${urduLink}`,
      `• Roman Urdu: ${romanUrduLink}`,
      "",
      `Subscribe: https://www.youtube.com/${CHANNEL_HANDLE.replace(/^\/+/, "")}`,
      "",
      buildHashtags(story),
    ].join("\n");

    return {
      storyCode: story.storyCode,
      imageFileName: buildShortPosterFileName(story.storyCode, enTitle),
      englishSeoTitle: buildEnglishSeoTitle(story),
      urduSeoTitle: buildUrduSeoTitle(story),
      romanUrduSeoTitle: buildRomanUrduSeoTitle(story),
      seoDescription,
      englishLink,
      urduLink,
      romanUrduLink,
    };
  });
}

function csvEscape(val: string): string {
  const s = String(val ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function build401StoriesSeoCsv(rows: CleanStorySeoRow[]): string {
  const headers = [
    "Story Code",
    "Image File Name",
    "English SEO Title",
    "Urdu SEO Title",
    "Roman Urdu SEO Title",
    "SEO Description",
    "English Link",
    "Urdu Link",
    "Roman Urdu Link",
  ];
  const lines = [
    headers.map(csvEscape).join(","),
    ...rows.map((r) =>
      [
        r.storyCode,
        r.imageFileName,
        r.englishSeoTitle,
        r.urduSeoTitle,
        r.romanUrduSeoTitle,
        r.seoDescription,
        r.englishLink,
        r.urduLink,
        r.romanUrduLink,
      ]
        .map(csvEscape)
        .join(",")
    ),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}

export async function build401StoriesSeoXlsxBuffer(
  rows: CleanStorySeoRow[]
): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Enter the World of Light & Laughter";
  wb.created = new Date();
  wb.views = [
    {
      x: 0,
      y: 0,
      width: 10000,
      height: 20000,
      firstSheet: 0,
      activeTab: 0,
      visibility: "visible",
    },
  ];

  const ws = wb.addWorksheet("401 Stories SEO", {
    views: [{ state: "frozen", ySplit: 1 }],
    properties: { tabColor: { argb: "FF0284C7" } },
  });

  ws.columns = [
    { header: "Story Code", key: "storyCode", width: 12 },
    { header: "Image File Name", key: "imageFileName", width: 34 },
    { header: "English SEO Title", key: "englishSeoTitle", width: 40 },
    { header: "Urdu SEO Title", key: "urduSeoTitle", width: 36 },
    { header: "Roman Urdu SEO Title", key: "romanUrduSeoTitle", width: 40 },
    { header: "SEO Description", key: "seoDescription", width: 60 },
    { header: "English Link", key: "englishLink", width: 52 },
    { header: "Urdu Link", key: "urduLink", width: 52 },
    { header: "Roman Urdu Link", key: "romanUrduLink", width: 52 },
  ];

  const headerRow = ws.getRow(1);
  headerRow.height = 34;
  headerRow.eachCell((cell) => {
    cell.font = { name: "Arial", bold: true, color: { argb: "FFFFFFFF" }, size: 10.5 };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0F172A" },
    };
    cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    cell.border = {
      top: { style: "thin", color: { argb: "FF0F172A" } },
      left: { style: "thin", color: { argb: "FF334155" } },
      bottom: { style: "medium", color: { argb: "FF38BDF8" } },
      right: { style: "thin", color: { argb: "FF334155" } },
    };
  });

  const estimateLines = (text: string, width: number): number => {
    const charsPerLine = Math.max(18, Math.floor(width * 0.9));
    return String(text || "")
      .split(/\r?\n/)
      .reduce((sum, line) => sum + (line.trim() ? Math.max(1, Math.ceil(line.length / charsPerLine)) : 0.6), 0);
  };

  rows.forEach((r, idx) => {
    const row = ws.addRow({
      storyCode: r.storyCode,
      imageFileName: r.imageFileName,
      englishSeoTitle: r.englishSeoTitle,
      urduSeoTitle: r.urduSeoTitle,
      romanUrduSeoTitle: r.romanUrduSeoTitle,
      seoDescription: r.seoDescription,
      englishLink: { text: r.englishLink, hyperlink: r.englishLink },
      urduLink: { text: r.urduLink, hyperlink: r.urduLink },
      romanUrduLink: { text: r.romanUrduLink, hyperlink: r.romanUrduLink },
    });

    const descLines = estimateLines(r.seoDescription, 60);
    row.height = Math.min(260, Math.max(110, Math.ceil(descLines * 14.5 + 14)));
    const bgArgb = idx % 2 === 1 ? "FFF8FAFC" : "FFFFFFFF";

    row.eachCell({ includeEmpty: true }, (cell, colNum) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: bgArgb },
      };
      cell.border = {
        top: { style: "thin", color: { argb: "FFE2E8F0" } },
        left: { style: "thin", color: { argb: "FFE2E8F0" } },
        bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
        right: { style: "thin", color: { argb: "FFE2E8F0" } },
      };

      if (colNum >= 7) {
        cell.font = {
          name: "Arial",
          color: { argb: "FF0369A1" },
          underline: true,
          size: 9.5,
        };
        cell.alignment = { vertical: "middle", horizontal: "left", wrapText: false };
      } else if (colNum === 1) {
        cell.font = { name: "Arial", bold: true, color: { argb: "FF0F172A" }, size: 10 };
        cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
      } else if (colNum === 4) {
        cell.font = { name: "Arial", bold: true, color: { argb: "FF0F172A" }, size: 10 };
        cell.alignment = { vertical: "top", horizontal: "right", wrapText: true, readingOrder: "rtl" };
      } else if (colNum === 3 || colNum === 5) {
        cell.font = { name: "Arial", bold: true, color: { argb: "FF0F172A" }, size: 10 };
        cell.alignment = { vertical: "top", horizontal: "left", wrapText: true };
      } else {
        cell.font = { name: "Arial", color: { argb: "FF0F172A" }, size: 9.5 };
        cell.alignment = { vertical: "top", horizontal: "left", wrapText: true };
      }
    });
  });

  ws.autoFilter = {
    from: "A1",
    to: `I${rows.length + 1}`,
  };

  const out = await wb.xlsx.writeBuffer();
  return Buffer.from(out as ArrayBuffer);
}

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { countStoryBodyWords } from './verifyStories';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const TOPICS_INDEX_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'topics-index.json');
const BATCHES_DIR = path.join(ROOT_DIR, 'children-stories', 'batches');

export interface LegacyMappingEntry {
  legacyId: string;
  story_code: string;
  category_code: string;
  story_number_in_category: number;
  batch_id: string;
}

export const LEGACY_TO_CS_MAPPING: LegacyMappingEntry[] = [
  // Batch 16 (C-014)
  { legacyId: 'FANTASY-001', story_code: 'CS-076', category_code: 'C-014', story_number_in_category: 1, batch_id: 'batch-16' },
  { legacyId: 'FANTASY-002', story_code: 'CS-077', category_code: 'C-014', story_number_in_category: 2, batch_id: 'batch-16' },
  { legacyId: 'FANTASY-003', story_code: 'CS-078', category_code: 'C-014', story_number_in_category: 3, batch_id: 'batch-16' },
  { legacyId: 'FANTASY-004', story_code: 'CS-079', category_code: 'C-014', story_number_in_category: 4, batch_id: 'batch-16' },
  { legacyId: 'FANTASY-005', story_code: 'CS-080', category_code: 'C-014', story_number_in_category: 5, batch_id: 'batch-16' },
  // Batch 17 (C-015)
  { legacyId: 'OCEAN-001', story_code: 'CS-081', category_code: 'C-015', story_number_in_category: 1, batch_id: 'batch-17' },
  { legacyId: 'OCEAN-002', story_code: 'CS-082', category_code: 'C-015', story_number_in_category: 2, batch_id: 'batch-17' },
  { legacyId: 'OCEAN-003', story_code: 'CS-083', category_code: 'C-015', story_number_in_category: 3, batch_id: 'batch-17' },
  { legacyId: 'OCEAN-004', story_code: 'CS-084', category_code: 'C-015', story_number_in_category: 4, batch_id: 'batch-17' },
  { legacyId: 'OCEAN-005', story_code: 'CS-085', category_code: 'C-015', story_number_in_category: 5, batch_id: 'batch-17' },
  // Batch 18 (C-016)
  { legacyId: 'PIRATE-001', story_code: 'CS-086', category_code: 'C-016', story_number_in_category: 1, batch_id: 'batch-18' },
  { legacyId: 'PIRATE-002', story_code: 'CS-087', category_code: 'C-016', story_number_in_category: 2, batch_id: 'batch-18' },
  { legacyId: 'PIRATE-003', story_code: 'CS-088', category_code: 'C-016', story_number_in_category: 3, batch_id: 'batch-18' },
  { legacyId: 'PIRATE-004', story_code: 'CS-089', category_code: 'C-016', story_number_in_category: 4, batch_id: 'batch-18' },
  { legacyId: 'PIRATE-005', story_code: 'CS-090', category_code: 'C-016', story_number_in_category: 5, batch_id: 'batch-18' },
  // Batch 19 (C-017)
  { legacyId: 'DINO-001', story_code: 'CS-091', category_code: 'C-017', story_number_in_category: 1, batch_id: 'batch-19' },
  { legacyId: 'DINO-002', story_code: 'CS-092', category_code: 'C-017', story_number_in_category: 2, batch_id: 'batch-19' },
  { legacyId: 'DINO-003', story_code: 'CS-093', category_code: 'C-017', story_number_in_category: 3, batch_id: 'batch-19' },
  { legacyId: 'DINO-004', story_code: 'CS-094', category_code: 'C-017', story_number_in_category: 4, batch_id: 'batch-19' },
  { legacyId: 'DINO-005', story_code: 'CS-095', category_code: 'C-017', story_number_in_category: 5, batch_id: 'batch-19' },
  // Batch 20 (C-018)
  { legacyId: 'TOY-001', story_code: 'CS-096', category_code: 'C-018', story_number_in_category: 1, batch_id: 'batch-20' },
  { legacyId: 'TOY-002', story_code: 'CS-097', category_code: 'C-018', story_number_in_category: 2, batch_id: 'batch-20' },
  { legacyId: 'TOY-003', story_code: 'CS-098', category_code: 'C-018', story_number_in_category: 3, batch_id: 'batch-20' },
  { legacyId: 'TOY-004', story_code: 'CS-099', category_code: 'C-018', story_number_in_category: 4, batch_id: 'batch-20' },
  { legacyId: 'TOY-005', story_code: 'CS-100', category_code: 'C-018', story_number_in_category: 5, batch_id: 'batch-20' },
  // Batch 21 (C-019)
  { legacyId: 'MACHINE-001', story_code: 'CS-101', category_code: 'C-019', story_number_in_category: 1, batch_id: 'batch-21' },
  { legacyId: 'MACHINE-002', story_code: 'CS-102', category_code: 'C-019', story_number_in_category: 2, batch_id: 'batch-21' },
  { legacyId: 'MACHINE-003', story_code: 'CS-103', category_code: 'C-019', story_number_in_category: 3, batch_id: 'batch-21' },
  { legacyId: 'MACHINE-004', story_code: 'CS-104', category_code: 'C-019', story_number_in_category: 4, batch_id: 'batch-21' },
  { legacyId: 'MACHINE-005', story_code: 'CS-105', category_code: 'C-019', story_number_in_category: 5, batch_id: 'batch-21' },
  // Batch 22 (C-020)
  { legacyId: 'SPORT-001', story_code: 'CS-106', category_code: 'C-020', story_number_in_category: 1, batch_id: 'batch-22' },
  { legacyId: 'SPORT-002', story_code: 'CS-107', category_code: 'C-020', story_number_in_category: 2, batch_id: 'batch-22' },
  { legacyId: 'SPORT-003', story_code: 'CS-108', category_code: 'C-020', story_number_in_category: 3, batch_id: 'batch-22' },
  { legacyId: 'SPORT-004', story_code: 'CS-109', category_code: 'C-020', story_number_in_category: 4, batch_id: 'batch-22' },
  { legacyId: 'SPORT-005', story_code: 'CS-110', category_code: 'C-020', story_number_in_category: 5, batch_id: 'batch-22' },
  // Batch 23 (C-021)
  { legacyId: 'FEEL-001', story_code: 'CS-111', category_code: 'C-021', story_number_in_category: 1, batch_id: 'batch-23' },
  { legacyId: 'FEEL-002', story_code: 'CS-112', category_code: 'C-021', story_number_in_category: 2, batch_id: 'batch-23' },
  { legacyId: 'FEEL-003', story_code: 'CS-113', category_code: 'C-021', story_number_in_category: 3, batch_id: 'batch-23' },
  { legacyId: 'FEEL-004', story_code: 'CS-114', category_code: 'C-021', story_number_in_category: 4, batch_id: 'batch-23' },
  { legacyId: 'FEEL-005', story_code: 'CS-115', category_code: 'C-021', story_number_in_category: 5, batch_id: 'batch-23' },
  // Batch 24 (C-022)
  { legacyId: 'FEST-001', story_code: 'CS-116', category_code: 'C-022', story_number_in_category: 1, batch_id: 'batch-24' },
  { legacyId: 'FEST-002', story_code: 'CS-117', category_code: 'C-022', story_number_in_category: 2, batch_id: 'batch-24' },
  { legacyId: 'FEST-003', story_code: 'CS-118', category_code: 'C-022', story_number_in_category: 3, batch_id: 'batch-24' },
  { legacyId: 'FEST-004', story_code: 'CS-119', category_code: 'C-022', story_number_in_category: 4, batch_id: 'batch-24' },
  { legacyId: 'FEST-005', story_code: 'CS-120', category_code: 'C-022', story_number_in_category: 5, batch_id: 'batch-24' },
  // Batch 25 (C-023)
  { legacyId: 'FOLK-001', story_code: 'CS-121', category_code: 'C-023', story_number_in_category: 1, batch_id: 'batch-25' },
  { legacyId: 'FOLK-002', story_code: 'CS-122', category_code: 'C-023', story_number_in_category: 2, batch_id: 'batch-25' },
  { legacyId: 'FOLK-003', story_code: 'CS-123', category_code: 'C-023', story_number_in_category: 3, batch_id: 'batch-25' },
  { legacyId: 'FOLK-004', story_code: 'CS-124', category_code: 'C-023', story_number_in_category: 4, batch_id: 'batch-25' },
  { legacyId: 'FOLK-005', story_code: 'CS-125', category_code: 'C-023', story_number_in_category: 5, batch_id: 'batch-25' },
  // Batch 26 (C-024)
  { legacyId: 'JOB-001', story_code: 'CS-126', category_code: 'C-024', story_number_in_category: 1, batch_id: 'batch-26' },
  { legacyId: 'JOB-002', story_code: 'CS-127', category_code: 'C-024', story_number_in_category: 2, batch_id: 'batch-26' },
  { legacyId: 'JOB-003', story_code: 'CS-128', category_code: 'C-024', story_number_in_category: 3, batch_id: 'batch-26' },
  { legacyId: 'JOB-004', story_code: 'CS-129', category_code: 'C-024', story_number_in_category: 4, batch_id: 'batch-26' },
  { legacyId: 'JOB-005', story_code: 'CS-130', category_code: 'C-024', story_number_in_category: 5, batch_id: 'batch-26' },
  // Batch 27 (C-025)
  { legacyId: 'TRAVEL-001', story_code: 'CS-131', category_code: 'C-025', story_number_in_category: 1, batch_id: 'batch-27' },
  { legacyId: 'TRAVEL-002', story_code: 'CS-132', category_code: 'C-025', story_number_in_category: 2, batch_id: 'batch-27' },
  { legacyId: 'TRAVEL-003', story_code: 'CS-133', category_code: 'C-025', story_number_in_category: 3, batch_id: 'batch-27' },
  { legacyId: 'TRAVEL-004', story_code: 'CS-134', category_code: 'C-025', story_number_in_category: 4, batch_id: 'batch-27' },
  { legacyId: 'TRAVEL-005', story_code: 'CS-135', category_code: 'C-025', story_number_in_category: 5, batch_id: 'batch-27' },
  // Batch 28 (C-026)
  { legacyId: 'HERO-001', story_code: 'CS-136', category_code: 'C-026', story_number_in_category: 1, batch_id: 'batch-28' },
  { legacyId: 'HERO-002', story_code: 'CS-137', category_code: 'C-026', story_number_in_category: 2, batch_id: 'batch-28' },
  { legacyId: 'HERO-003', story_code: 'CS-138', category_code: 'C-026', story_number_in_category: 3, batch_id: 'batch-28' },
  { legacyId: 'HERO-004', story_code: 'CS-139', category_code: 'C-026', story_number_in_category: 4, batch_id: 'batch-28' },
  { legacyId: 'HERO-005', story_code: 'CS-140', category_code: 'C-026', story_number_in_category: 5, batch_id: 'batch-28' },
  // Batch 29 (C-026 + C-027)
  { legacyId: 'HERO-006', story_code: 'CS-141', category_code: 'C-026', story_number_in_category: 6, batch_id: 'batch-29' },
  { legacyId: 'HERO-007', story_code: 'CS-142', category_code: 'C-026', story_number_in_category: 7, batch_id: 'batch-29' },
  { legacyId: 'MAGIC-001', story_code: 'CS-143', category_code: 'C-027', story_number_in_category: 1, batch_id: 'batch-29' },
  { legacyId: 'MAGIC-002', story_code: 'CS-144', category_code: 'C-027', story_number_in_category: 2, batch_id: 'batch-29' },
  { legacyId: 'MAGIC-003', story_code: 'CS-145', category_code: 'C-027', story_number_in_category: 3, batch_id: 'batch-29' },
  // Batch 30 (C-027 + C-028)
  { legacyId: 'MAGIC-004', story_code: 'CS-146', category_code: 'C-027', story_number_in_category: 4, batch_id: 'batch-30' },
  { legacyId: 'MAGIC-005', story_code: 'CS-147', category_code: 'C-027', story_number_in_category: 5, batch_id: 'batch-30' },
  { legacyId: 'MAGIC-006', story_code: 'CS-148', category_code: 'C-027', story_number_in_category: 6, batch_id: 'batch-30' },
  { legacyId: 'MAGIC-007', story_code: 'CS-149', category_code: 'C-027', story_number_in_category: 7, batch_id: 'batch-30' },
  { legacyId: 'SPACE-001', story_code: 'CS-150', category_code: 'C-028', story_number_in_category: 1, batch_id: 'batch-30' },
  // Batch 31 (C-028)
  { legacyId: 'SPACE-002', story_code: 'CS-151', category_code: 'C-028', story_number_in_category: 2, batch_id: 'batch-31' },
  { legacyId: 'SPACE-003', story_code: 'CS-152', category_code: 'C-028', story_number_in_category: 3, batch_id: 'batch-31' },
  { legacyId: 'SPACE-004', story_code: 'CS-153', category_code: 'C-028', story_number_in_category: 4, batch_id: 'batch-31' },
  { legacyId: 'SPACE-005', story_code: 'CS-154', category_code: 'C-028', story_number_in_category: 5, batch_id: 'batch-31' },
  { legacyId: 'SPACE-006', story_code: 'CS-155', category_code: 'C-028', story_number_in_category: 6, batch_id: 'batch-31' },
  // Batch 32 (C-028 + C-029)
  { legacyId: 'SPACE-007', story_code: 'CS-156', category_code: 'C-028', story_number_in_category: 7, batch_id: 'batch-32' },
  { legacyId: 'PET-001', story_code: 'CS-157', category_code: 'C-029', story_number_in_category: 1, batch_id: 'batch-32' },
  { legacyId: 'PET-002', story_code: 'CS-158', category_code: 'C-029', story_number_in_category: 2, batch_id: 'batch-32' },
  { legacyId: 'PET-003', story_code: 'CS-159', category_code: 'C-029', story_number_in_category: 3, batch_id: 'batch-32' },
  { legacyId: 'PET-004', story_code: 'CS-160', category_code: 'C-029', story_number_in_category: 4, batch_id: 'batch-32' },
  // Batch 33 (C-029 + C-030)
  { legacyId: 'PET-005', story_code: 'CS-161', category_code: 'C-029', story_number_in_category: 5, batch_id: 'batch-33' },
  { legacyId: 'PET-006', story_code: 'CS-162', category_code: 'C-029', story_number_in_category: 6, batch_id: 'batch-33' },
  { legacyId: 'PET-007', story_code: 'CS-163', category_code: 'C-029', story_number_in_category: 7, batch_id: 'batch-33' },
  { legacyId: 'SEA-001', story_code: 'CS-164', category_code: 'C-030', story_number_in_category: 1, batch_id: 'batch-33' },
  { legacyId: 'SEA-002', story_code: 'CS-165', category_code: 'C-030', story_number_in_category: 2, batch_id: 'batch-33' },
  // Batch 34 (C-030)
  { legacyId: 'SEA-003', story_code: 'CS-166', category_code: 'C-030', story_number_in_category: 3, batch_id: 'batch-34' },
  { legacyId: 'SEA-004', story_code: 'CS-167', category_code: 'C-030', story_number_in_category: 4, batch_id: 'batch-34' },
  { legacyId: 'SEA-005', story_code: 'CS-168', category_code: 'C-030', story_number_in_category: 5, batch_id: 'batch-34' },
  { legacyId: 'SEA-006', story_code: 'CS-169', category_code: 'C-030', story_number_in_category: 6, batch_id: 'batch-34' },
  { legacyId: 'SEA-007', story_code: 'CS-170', category_code: 'C-030', story_number_in_category: 7, batch_id: 'batch-34' },
  // Batch 35 (C-031)
  { legacyId: 'JUNGLE-001', story_code: 'CS-171', category_code: 'C-031', story_number_in_category: 1, batch_id: 'batch-35' },
  { legacyId: 'JUNGLE-002', story_code: 'CS-172', category_code: 'C-031', story_number_in_category: 2, batch_id: 'batch-35' },
  { legacyId: 'JUNGLE-003', story_code: 'CS-173', category_code: 'C-031', story_number_in_category: 3, batch_id: 'batch-35' },
  { legacyId: 'JUNGLE-004', story_code: 'CS-174', category_code: 'C-031', story_number_in_category: 4, batch_id: 'batch-35' },
  { legacyId: 'JUNGLE-005', story_code: 'CS-175', category_code: 'C-031', story_number_in_category: 5, batch_id: 'batch-35' },
  // Batch 36 (C-031 + C-032)
  { legacyId: 'JUNGLE-006', story_code: 'CS-176', category_code: 'C-031', story_number_in_category: 6, batch_id: 'batch-36' },
  { legacyId: 'JUNGLE-007', story_code: 'CS-177', category_code: 'C-031', story_number_in_category: 7, batch_id: 'batch-36' },
  { legacyId: 'TIME-001', story_code: 'CS-178', category_code: 'C-032', story_number_in_category: 1, batch_id: 'batch-36' },
  { legacyId: 'TIME-002', story_code: 'CS-179', category_code: 'C-032', story_number_in_category: 2, batch_id: 'batch-36' },
  { legacyId: 'TIME-003', story_code: 'CS-180', category_code: 'C-032', story_number_in_category: 3, batch_id: 'batch-36' },
  // Batch 37 (C-032 + C-033)
  { legacyId: 'TIME-004', story_code: 'CS-181', category_code: 'C-032', story_number_in_category: 4, batch_id: 'batch-37' },
  { legacyId: 'TIME-005', story_code: 'CS-182', category_code: 'C-032', story_number_in_category: 5, batch_id: 'batch-37' },
  { legacyId: 'TIME-006', story_code: 'CS-183', category_code: 'C-032', story_number_in_category: 6, batch_id: 'batch-37' },
  { legacyId: 'TIME-007', story_code: 'CS-184', category_code: 'C-032', story_number_in_category: 7, batch_id: 'batch-37' },
  { legacyId: 'FUTURE-001', story_code: 'CS-185', category_code: 'C-033', story_number_in_category: 1, batch_id: 'batch-37' },
  // Batch 38 (C-033)
  { legacyId: 'FUTURE-002', story_code: 'CS-186', category_code: 'C-033', story_number_in_category: 2, batch_id: 'batch-38' },
  { legacyId: 'FUTURE-003', story_code: 'CS-187', category_code: 'C-033', story_number_in_category: 3, batch_id: 'batch-38' },
  { legacyId: 'FUTURE-004', story_code: 'CS-188', category_code: 'C-033', story_number_in_category: 4, batch_id: 'batch-38' },
  { legacyId: 'FUTURE-005', story_code: 'CS-189', category_code: 'C-033', story_number_in_category: 5, batch_id: 'batch-38' },
  { legacyId: 'FUTURE-006', story_code: 'CS-190', category_code: 'C-033', story_number_in_category: 6, batch_id: 'batch-38' },
  // Batch 39 (C-033)
  { legacyId: 'FUTURE-007', story_code: 'CS-191', category_code: 'C-033', story_number_in_category: 7, batch_id: 'batch-39' },
];

export function stripMarkdownAndPrefixes(raw: string): string {
  return raw
    .replace(/\*\*/g, '')
    .replace(/^(Moral of the Story|Moral|سبق|Sabaq)\s*:\s*/i, '')
    .trim();
}

export function applyMandatoryTextCorrections(
  storyCode: string,
  lang: 'en' | 'ur' | 'rmu',
  text: string
): string {
  let out = stripMarkdownAndPrefixes(text);

  // 1. CS-110 / SPORT-005: RMU "bille" -> "badge"
  if (storyCode === 'CS-110' && lang === 'rmu') {
    out = out.replace(/\bbille\b/g, 'badge').replace(/\bBille\b/g, 'Badge');
  }

  // 2. CS-174 / JUNGLE-004: UR "باگھ" -> "ٹائیگر", RMU "Baagh"/"baagh" -> "Tiger"/"tiger"
  if (storyCode === 'CS-174') {
    if (lang === 'ur') {
      out = out.replace(/باگھ/g, 'ٹائیگر');
    } else if (lang === 'rmu') {
      out = out.replace(/\bBaagh\b/g, 'Tiger').replace(/\bbaagh\b/g, 'tiger');
    }
  }

  // 3. CS-135 / TRAVEL-005: Clean inline correction arrow typo in RMU
  if (storyCode === 'CS-135' && lang === 'rmu') {
    out = out.replace(
      /Safed parindon ke zariye kheenchhi[\s.]*->\s*Safed parindon ke zariye kheenchi/gi,
      'Safed parindon ke zariye kheenchi'
    );
  }

  // 4. CS-144 / MAGIC-002: Clean inline correction arrow typo in UR
  if (storyCode === 'CS-144' && lang === 'ur') {
    out = out.replace(/آٹھ سالہ فرحان[^->\n]*->\s*آٹھ سالہ فارس/g, 'آٹھ سالہ فارس');
  }

  return out;
}

export function findMasterEntryByHeadingOrMapping(
  topicsList: any[],
  input: {
    story_code?: string;
    legacyId?: string;
    topic?: string;
    languages?: { en?: { title?: string }; ur?: { title?: string }; rmu?: { title?: string } };
  }
) {
  const norm = (v?: string) =>
    (v || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  // 1. Primary: match by topic/heading against categories/topics-index.json (ignoring legacy text codes)
  const candidates = [
    norm(input.topic),
    norm(input.languages?.en?.title),
    norm(input.languages?.ur?.title),
    norm(input.languages?.rmu?.title),
  ].filter(Boolean);

  for (const cand of candidates) {
    const exactTopic = topicsList.find(
      (t) =>
        norm(t.en) === cand ||
        norm(t.ur) === cand ||
        norm(t.rmu) === cand
    );
    if (exactTopic) {
      return {
        story_code: exactTopic.story_code as string,
        category_code: exactTopic.category_code as string,
        story_number_in_category: exactTopic.story_number_in_category as number,
        topicMeta: exactTopic,
      };
    }
  }

  // 2. Fallback: exact CS-xxx or Batch 16..39 sequence mapping table
  const mapEntry = LEGACY_TO_CS_MAPPING.find(
    (m) => m.story_code === input.story_code || m.legacyId === input.legacyId
  );
  if (mapEntry) {
    const topicMeta = topicsList.find((t) => t.story_code === mapEntry.story_code);
    return {
      story_code: mapEntry.story_code,
      category_code: mapEntry.category_code,
      story_number_in_category: mapEntry.story_number_in_category,
      topicMeta,
    };
  }

  return null;
}

export function normalizeAndWriteBatch(batchId: string, storiesInput: any[]) {
  const indexRaw = JSON.parse(fs.readFileSync(TOPICS_INDEX_PATH, 'utf-8'));
  const topicsList: any[] = indexRaw.topics || [];
  const topicsMap = new Map<string, any>(
    topicsList.map((t: any) => [t.story_code, t])
  );

  const normalizedStories = storiesInput.map((s) => {
    const matched = findMasterEntryByHeadingOrMapping(topicsList, s);
    const storyCode = matched?.story_code || s.story_code;
    const categoryCode = matched?.category_code || s.category_code;
    const numInCat = matched?.story_number_in_category || s.story_number_in_category;
    const topicMeta = matched?.topicMeta || topicsMap.get(storyCode);

    const enTitle = applyMandatoryTextCorrections(storyCode, 'en', s.languages.en.title);
    const enStory = applyMandatoryTextCorrections(storyCode, 'en', s.languages.en.story);
    const enMoral = applyMandatoryTextCorrections(storyCode, 'en', s.languages.en.moral);

    const urTitle = applyMandatoryTextCorrections(storyCode, 'ur', s.languages.ur.title);
    const urStory = applyMandatoryTextCorrections(storyCode, 'ur', s.languages.ur.story);
    const urMoral = applyMandatoryTextCorrections(storyCode, 'ur', s.languages.ur.moral);

    const rmuTitle = applyMandatoryTextCorrections(storyCode, 'rmu', s.languages.rmu.title);
    const rmuStory = applyMandatoryTextCorrections(storyCode, 'rmu', s.languages.rmu.story);
    const rmuMoral = applyMandatoryTextCorrections(storyCode, 'rmu', s.languages.rmu.moral);

    return {
      story_code: storyCode,
      category_code: categoryCode,
      story_number_in_category: numInCat,
      topic: topicMeta?.en || s.topic || enTitle,
      age_group: s.age_group || '6-10',
      reading_time_minutes: s.reading_time_minutes || 3,
      languages: {
        en: {
          lang_code: `${storyCode}-EN`,
          dir: 'ltr',
          title: enTitle,
          story: enStory,
          moral: enMoral,
          word_count: countStoryBodyWords(enStory),
        },
        ur: {
          lang_code: `${storyCode}-UR`,
          dir: 'rtl',
          title: urTitle,
          story: urStory,
          moral: urMoral,
          word_count: countStoryBodyWords(urStory),
        },
        rmu: {
          lang_code: `${storyCode}-RMU`,
          dir: 'ltr',
          title: rmuTitle,
          story: rmuStory,
          moral: rmuMoral,
          word_count: countStoryBodyWords(rmuStory),
        },
      },
      seo_keywords: {
        en: Array.isArray(s.seo_keywords?.en) ? s.seo_keywords.en : [],
        ur_rmu: Array.isArray(s.seo_keywords?.ur_rmu) ? s.seo_keywords.ur_rmu : [],
      },
    };
  });

  const uniqueCats = Array.from(new Set(normalizedStories.map((s) => s.category_code)));
  const batchPayload = {
    batch_id: batchId,
    category_code: uniqueCats.length === 1 ? uniqueCats[0] : uniqueCats,
    story_codes: normalizedStories.map((s) => s.story_code),
    stories: normalizedStories,
  };

  const outPath = path.join(BATCHES_DIR, `${batchId}.json`);
  fs.writeFileSync(outPath, JSON.stringify(batchPayload, null, 2) + '\n', 'utf-8');
  return { outPath, batchPayload };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const topicsIndex = JSON.parse(fs.readFileSync(TOPICS_INDEX_PATH, 'utf-8'));
  const byCode = new Map<string, any>(
    (topicsIndex.topics || []).map((t: any) => [t.story_code, t])
  );
  let mismatches = 0;
  for (const m of LEGACY_TO_CS_MAPPING) {
    const t = byCode.get(m.story_code);
    if (!t || t.category_code !== m.category_code || t.story_number_in_category !== m.story_number_in_category) {
      mismatches++;
      console.error('Mapping mismatch:', m, t);
    }
  }
  console.log(
    `[OK] Verified ${LEGACY_TO_CS_MAPPING.length} mappings (Batch 16..39 -> CS-076..CS-191) against topics-index.json with ${mismatches} mismatches.`
  );
}

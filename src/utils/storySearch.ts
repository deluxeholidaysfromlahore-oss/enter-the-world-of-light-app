import searchSynonymsJson from '../../children-stories/seo/search-synonyms.json';
import { StoryCategoryRecord, StoryRecord } from '../types/stories';

export interface SynonymCluster {
  id: string;
  label_en: string;
  label_ur: string;
  triggers: string[];
  synonyms: string[];
  related_categories: string[];
}

export const SEARCH_SYNONYM_CLUSTERS: SynonymCluster[] =
  (searchSynonymsJson.clusters as SynonymCluster[]) || [];

export interface ExpandedQueryInfo {
  rawQuery: string;
  normalizedQuery: string;
  matchedClusters: SynonymCluster[];
  expandedTerms: string[];
  relatedCategoryCodes: Set<string>;
}

function tokenizeUnicode(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[\s,.;:!?()[\]{}"'’“”/\\|·–—-]+/u)
    .map((t) => t.trim())
    .filter(Boolean);
}

/**
 * Expands a search query using children-stories/seo/search-synonyms.json clusters
 * across English, Urdu, and Roman Urdu.
 */
export function expandStorySearchQuery(query: string): ExpandedQueryInfo {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return {
      rawQuery: query,
      normalizedQuery: '',
      matchedClusters: [],
      expandedTerms: [],
      relatedCategoryCodes: new Set<string>(),
    };
  }

  const queryTokens = tokenizeUnicode(normalizedQuery);
  const triggerMatched: SynonymCluster[] = [];
  const synonymFallbackMatched: SynonymCluster[] = [];

  for (const cluster of SEARCH_SYNONYM_CLUSTERS) {
    const clusterTriggers = cluster.triggers.map((t) => t.toLowerCase());
    const clusterSynonyms = cluster.synonyms.map((s) => s.toLowerCase());

    const isTriggerHit = clusterTriggers.some(
      (trig) =>
        normalizedQuery === trig ||
        queryTokens.includes(trig) ||
        (trig.length >= 4 && normalizedQuery.includes(trig)) ||
        (normalizedQuery.length >= 4 && trig.includes(normalizedQuery))
    );

    if (isTriggerHit) {
      triggerMatched.push(cluster);
      continue;
    }

    const isSynonymHit = clusterSynonyms.some(
      (syn) =>
        normalizedQuery === syn ||
        queryTokens.includes(syn) ||
        (normalizedQuery.length >= 5 && syn.includes(normalizedQuery))
    );
    if (isSynonymHit) {
      synonymFallbackMatched.push(cluster);
    }
  }

  // Prefer direct trigger-matched clusters so specific triggers (e.g. "ramzan", "animal")
  // stay focused instead of bleeding into loosely overlapping clusters.
  const matchedClusters =
    triggerMatched.length > 0 ? triggerMatched : synonymFallbackMatched;
  const expandedTermSet = new Set<string>([normalizedQuery, ...queryTokens]);
  const relatedCategoryCodes = new Set<string>();

  for (const cluster of matchedClusters) {
    for (const sym of cluster.synonyms) {
      expandedTermSet.add(sym.toLowerCase());
    }
    for (const code of cluster.related_categories || []) {
      relatedCategoryCodes.add(code);
    }
  }

  return {
    rawQuery: query,
    normalizedQuery,
    matchedClusters,
    expandedTerms: Array.from(expandedTermSet),
    relatedCategoryCodes,
  };
}

export interface IndexedStorySearch {
  story: StoryRecord;
  metaLower: string;
  metaTokens: Set<string>;
  combinedLower: string;
  tokens: Set<string>;
}

export function buildStorySearchIndex(story: StoryRecord): IndexedStorySearch {
  const metaParts = [
    story.story_code,
    story.category_code,
    story.category_name,
    story.topic,
    story.languages.en.title,
    story.languages.en.moral,
    story.languages.ur.title,
    story.languages.ur.moral,
    story.languages.rmu.title,
    story.languages.rmu.moral,
    ...(story.seo_keywords?.en || []),
    ...(story.seo_keywords?.ur_rmu || []),
  ];
  const bodyParts = [
    story.languages.en.story,
    story.languages.ur.story,
    story.languages.rmu.story,
  ];
  const metaLower = metaParts.filter(Boolean).join(' ').toLowerCase();
  const combinedLower = [...metaParts, ...bodyParts].filter(Boolean).join(' ').toLowerCase();
  const metaTokens = new Set<string>(tokenizeUnicode(metaLower));
  const tokens = new Set<string>(tokenizeUnicode(combinedLower));
  return { story, metaLower, metaTokens, combinedLower, tokens };
}

export function scoreStoryExpandedSearch(
  indexed: IndexedStorySearch,
  info: ExpandedQueryInfo
): number {
  if (!info.normalizedQuery) return 1;
  let score = 0;

  if (indexed.metaLower.includes(info.normalizedQuery)) {
    score += 120;
  } else if (indexed.combinedLower.includes(info.normalizedQuery)) {
    score += 45;
  }

  if (info.matchedClusters.length > 0) {
    if (info.relatedCategoryCodes.has(indexed.story.category_code)) {
      score += 65;
    }

    let metaHits = 0;
    let bodyHits = 0;
    for (const term of info.expandedTerms) {
      if (term === info.normalizedQuery) continue;
      const inMeta =
        term.length <= 4
          ? indexed.metaTokens.has(term)
          : indexed.metaTokens.has(term) || indexed.metaLower.includes(term);
      if (inMeta) {
        metaHits += 1;
      } else {
        const inBody =
          term.length <= 4
            ? indexed.tokens.has(term)
            : indexed.tokens.has(term) || indexed.combinedLower.includes(term);
        if (inBody) bodyHits += 1;
      }
      if (metaHits >= 8 && bodyHits >= 8) break;
    }
    score += metaHits * 18 + bodyHits * 4;
  }

  return score;
}

export function matchesStoryExpandedSearch(
  indexed: IndexedStorySearch,
  info: ExpandedQueryInfo
): boolean {
  return scoreStoryExpandedSearch(indexed, info) > 0;
}

export function scoreCategoryExpandedSearch(
  cat: StoryCategoryRecord,
  catIndexedStories: IndexedStorySearch[],
  info: ExpandedQueryInfo
): number {
  if (!info.normalizedQuery) return 1;

  const catText = [
    cat.category_code,
    cat.category_name,
    cat.category_name_ur,
    cat.category_name_rmu,
    cat.category_description,
    cat.category_description_ur,
    cat.category_description_rmu,
    ...(cat.seo_keywords?.en || []),
    ...(cat.seo_keywords?.ur || []),
    ...(cat.seo_keywords?.rmu || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  let score = 0;
  if (catText.includes(info.normalizedQuery)) score += 140;
  if (info.relatedCategoryCodes.has(cat.category_code)) score += 90;

  if (info.matchedClusters.length > 0) {
    const catTokens = new Set<string>(tokenizeUnicode(catText));
    let catTermHits = 0;
    for (const term of info.expandedTerms) {
      if (term.length <= 4 ? catTokens.has(term) : catTokens.has(term) || catText.includes(term)) {
        catTermHits += 1;
        if (catTermHits >= 8) break;
      }
    }
    score += catTermHits * 15;
  }

  let bestStoryScore = 0;
  for (const item of catIndexedStories) {
    const stScore = scoreStoryExpandedSearch(item, info);
    if (stScore > bestStoryScore) bestStoryScore = stScore;
  }

  if (bestStoryScore > 0) {
    score += Math.min(80, bestStoryScore);
  }

  return score;
}

export function matchesCategoryExpandedSearch(
  cat: StoryCategoryRecord,
  catIndexedStories: IndexedStorySearch[],
  info: ExpandedQueryInfo
): boolean {
  return scoreCategoryExpandedSearch(cat, catIndexedStories, info) > 0;
}

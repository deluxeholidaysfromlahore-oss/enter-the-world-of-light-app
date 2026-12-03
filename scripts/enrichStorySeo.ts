import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CATEGORIES_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'categories.json');
const TOPICS_INDEX_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'topics-index.json');
const BATCHES_DIR = path.join(ROOT_DIR, 'children-stories', 'batches');
const REPORTS_DIR = path.join(ROOT_DIR, 'children-stories', 'reports');
const SEO_DIR = path.join(ROOT_DIR, 'children-stories', 'seo');
const SYNONYMS_PATH = path.join(SEO_DIR, 'search-synonyms.json');
const BATCH_SEO_OUT_PATH = path.join(SEO_DIR, 'batch-seo-blocks.json');

interface CategoryRecord {
  category_code: string;
  category_order: number;
  category_name_en: string;
  category_name_ur: string;
  category_name_rmu: string;
  expected_story_count: number;
  story_code_range: string;
  seo_title_en?: string;
  seo_title_ur?: string;
  seo_title_rmu?: string;
  seo_description_en?: string;
  seo_description_ur?: string;
  seo_description_rmu?: string;
  seo_keywords?: {
    en: string[];
    ur: string[];
    rmu: string[];
  };
}

interface LangContent {
  lang_code: string;
  dir: 'ltr' | 'rtl';
  title: string;
  story: string;
  moral: string;
  word_count: number;
}

interface StoryItem {
  story_code: string;
  category_code: string;
  story_number_in_category: number;
  topic: string;
  age_group?: string;
  reading_time_minutes?: number;
  languages: {
    en: LangContent;
    ur: LangContent;
    rmu: LangContent;
  };
  seo_keywords?: {
    en?: string[];
    ur_rmu?: string[];
  };
  [key: string]: unknown;
}

interface BatchFile {
  batch_id: string;
  category_code?: string;
  story_codes?: string[];
  stories: StoryItem[];
  [key: string]: unknown;
}

const ENTITY_PAIRS: Array<{ pattern: RegExp; en: string[]; ur_rmu: string[] }> = [
  { pattern: /\blion\b|\bsher\b/i, en: ['lion story for kids'], ur_rmu: ['شیر کی کہانی', 'sher ki kahani'] },
  { pattern: /\belephant\b|\bhathi\b/i, en: ['elephant kids story'], ur_rmu: ['ہاتھی کی کہانی', 'hathi ki kahani'] },
  { pattern: /\btiger\b|\bcheetah\b/i, en: ['tiger jungle story'], ur_rmu: ['چیتے اور ٹائیگر کی کہانی', 'tiger story in urdu'] },
  { pattern: /\bsnow leopard\b/i, en: ['snow leopard wildlife story'], ur_rmu: ['برفانی چیتے کی کہانی', 'barfani cheeta kahani'] },
  { pattern: /\bfox\b|\blomdi\b|\blomri\b/i, en: ['clever fox story for kids'], ur_rmu: ['چالاک لومڑی کی کہانی', 'lomdi ki kahani'] },
  { pattern: /\brabbit\b|\bhare\b|\bkhargosh\b/i, en: ['rabbit bunny story'], ur_rmu: ['خرگوش کی کہانی', 'khargosh ki kahani'] },
  { pattern: /\btortoise\b|\bturtle\b|\bkachhua\b/i, en: ['tortoise and turtle story'], ur_rmu: ['کچھوے کی کہانی', 'kachhua kahani'] },
  { pattern: /\bcrow\b|\bkauwa\b/i, en: ['clever crow story'], ur_rmu: ['کوے کی کہانی', 'kauwa ki kahani'] },
  { pattern: /\bmonkey\b|\bbandar\b/i, en: ['monkey animal story'], ur_rmu: ['بندر کی کہانی', 'bandar ki kahani'] },
  { pattern: /\bcat\b|\bkitten\b|\bbilli\b/i, en: ['cat and kitten pet story'], ur_rmu: ['بلی اور بلی کے بچے کی کہانی', 'billi ki kahani'] },
  { pattern: /\bdog\b|\bpuppy\b/i, en: ['friendly puppy dog story'], ur_rmu: ['پالتو پلے کی کہانی', 'puppy story in urdu'] },
  { pattern: /\bparrot\b|\btota\b/i, en: ['talking parrot bird story'], ur_rmu: ['طوطے کی کہانی', 'tota ki kahani'] },
  { pattern: /\bgoat\b|\bbakri\b/i, en: ['goat kids story'], ur_rmu: ['بکری کی کہانی', 'bakri ki kahani'] },
  { pattern: /\bcamel\b|\boont\b/i, en: ['camel desert story'], ur_rmu: ['اونٹ کی کہانی', 'oont ki kahani'] },
  { pattern: /\bdinosaur\b|\bdino\b/i, en: ['dinosaur adventure story for kids'], ur_rmu: ['ڈائنوسار کی کہانی', 'dinosaur ki kahani'] },
  { pattern: /\bdolphin\b|\bwhale\b|\boctopus\b|\bfish\b/i, en: ['ocean sea animals story'], ur_rmu: ['سمندری مچھلی اور ڈولفن کی کہانی', 'samandar aur machli kahani'] },
  { pattern: /\bbutterfly\b|\bfirefly\b|\bhoneybee\b|\bant\b|\bladybug\b|\bspider\b/i, en: ['insects butterflies fireflies kids story'], ur_rmu: ['تتلی، جگنو اور چیونٹی کی کہانی', 'titli aur jugnu kahani'] },
  { pattern: /\bsparrow\b|\bpigeon\b|\bstork\b|\brooster\b|\bhen\b/i, en: ['birds sparrow pigeon story'], ur_rmu: ['چڑیا اور کبوتر کی کہانی', 'chidiya aur parinde kahani'] },
  { pattern: /\bhedgehog\b|\bsquirrel\b/i, en: ['hedgehog and squirrel wildlife story'], ur_rmu: ['گلہری اور خارپشت کی کہانی', 'gulehri aur kharpusht kahani'] },
  { pattern: /\bpakistan\b|\blahore\b|\bkarachi\b|\bislamabad\b|\bswat\b|\bhunza\b|\bziarat\b|\bkhewra\b|\bmurree\b|\btaxila\b|\bindus\b|\bravi\b|\bkarakoram\b/i, en: ['Pakistani heritage kids story', 'Pakistan geography culture story'], ur_rmu: ['پاکستان کی ثقافتی کہانی', 'pakistani bachon ki kahani'] },
  { pattern: /\bibn al-haytham\b|\bfatima al-fihri\b|\bal-jazari\b|\bmariam\b|\bal-biruni\b|\babbas ibn firnas\b|\bjabir\b/i, en: ['Muslim inventors kids biography story', 'Islamic Golden Age science story'], ur_rmu: ['مسلم سائنسدان اور موجد کہانی', 'muslim inventors urdu story'] },
  { pattern: /\brobot\b|\b3d printer\b|\bspace\b|\bastronaut\b|\balien\b|\bmoon\b/i, en: ['space science robot story for kids'], ur_rmu: ['خلا، روبوٹ اور سائنس کی کہانی', 'space aur robot kahani'] },
  { pattern: /\bcoding\b|\balgorithm\b|\bbinary\b|\bdebugging\b|\bpassword\b|\blogic\b/i, en: ['kids coding logic STEM story'], ur_rmu: ['بچوں کے لیے کوڈنگ اور منطق کی کہانی', 'coding aur logic kahani'] },
  { pattern: /\bramzan\b|\bramadan\b|\broza\b|\bsehri\b|\biftar\b/i, en: ['Ramzan Mubarak Islamic story for kids'], ur_rmu: ['رمضان مبارک بچوں کی کہانی', 'ramzan mubarak kahani'] },
  { pattern: /\beid\b|\bchand raat\b|\beidi\b|\bbakra eid\b|\bjummah\b|\bmasjid\b|\bsadaqah\b/i, en: ['Eid and Islamic festival kids story'], ur_rmu: ['عید، جمعہ اور اسلامی تہوار کی کہانی', 'eid aur jummah kahani'] },
  { pattern: /\bmath\b|\bfraction\b|\bgeometry\b|\bsymmetry\b|\bnumbers\b|\bcounting\b/i, en: ['fun math puzzles story for kids'], ur_rmu: ['حساب، گنتی اور ریاضی کی کہانی', 'hisab aur ginti kahani'] },
  { pattern: /\bkitchen\b|\bchef\b|\bbiryani\b|\bparatha\b|\bchaat\b|\bcake\b|\bbread\b/i, en: ['little chefs cooking kids story'], ur_rmu: ['ننھے باورچی اور پکوان کی کہانی', 'kitchen aur bawarchi kahani'] },
  { pattern: /\beco\b|\brecycl|\bplastic\b|\btree\b|\bforest\b|\bwater\b|\bsolar\b/i, en: ['eco-friendly nature protection kids story'], ur_rmu: ['ماحول اور درخت بچانے کی کہانی', 'mahol dosti aur qudrat kahani'] },
];

const CATEGORY_THEMATIC_EXTRAS: Record<string, { en: string[]; ur: string[]; rmu: string[] }> = {
  'C-001': { en: ['honesty and truth stories', 'good character lessons', 'Aesop style moral fables'], ur: ['ایمانداری اور سچائی کی کہانیاں', 'بچوں کے لیے اخلاقی اسباق', 'نیک عادات کی کہانیاں'], rmu: ['imaandari aur sachai ki kahaniyan', 'bachon ke liye akhlaqi sabaq', 'naik aadaat ki kahaniyan'] },
  'C-002': { en: ['jungle animal fables', 'wildlife stories for children', 'talking animal tales'], ur: ['جنگل کے جانوروں کے دلچسپ قصے', 'شیر، لومڑی اور خرگوش کی کہانیاں', 'جانوروں کی سبق آموز کہانیاں'], rmu: ['jungle ke janwaron ke qisse', 'sher lomdi khargosh ki kahaniyan', 'janwaron ki sabaq aamoz kahaniyan'] },
  'C-003': { en: ['calming bedtime stories for kids', 'sleep time read aloud tales', 'peaceful night stories'], ur: ['رات کو سونے سے پہلے کی کہانیاں', 'پُرسکون نیند کی پیاری کہانیاں', 'چاند تاروں والی کہانیاں'], rmu: ['raat ko sone se pehle ki kahaniyan', 'pursukoon neend ki pyari kahaniyan', 'chaand taaron wali kahaniyan'] },
  'C-004': { en: ['funny humorous stories for kids', 'clever wit and smart thinking tales', 'comedy children stories'], ur: ['بچوں کی مزاحیہ اور ہنسی والی کہانیاں', 'حاضر جوابی اور ذہانت کے قصے', 'مزے دار چٹکلے اور کہانیاں'], rmu: ['bachon ki mazahiya kahaniyan', 'hazir jawabi aur zahanat ke qisse', 'mazedaar hansi wali kahaniyan'] },
  'C-005': { en: ['good habits and manners for children', 'kindness sharing etiquette stories', 'cleanliness habits kids'], ur: ['بچوں کی اچھی عادات اور آداب', 'صفائی، شکر اور ادب کی کہانیاں', 'تربیتی اخلاقی کہانیاں'], rmu: ['bachon ki achi aadaat aur adab', 'safai shukar aur adab ki kahaniyan', 'tarbiyati akhlaqi kahaniyan'] },
  'C-006': { en: ['outdoor adventure stories for kids', 'nature forest river explorations', 'young explorers tales'], ur: ['قدرت اور ایڈونچر کی کہانیاں', 'ندی، پہاڑ اور باغوں کی سیر', 'بچوں کے مہم جو قصے'], rmu: ['qudrat aur adventure ki kahaniyan', 'nadi pahaar aur baghon ki sair', 'bachon ke muhim jo qisse'] },
  'C-007': { en: ['school life friendship stories', 'classroom teamwork stories for kids', 'student honesty tales'], ur: ['اسکول اور کلاس روم کی کہانیاں', 'ہم جماعت دوستوں کی کہانیاں', 'استاد اور شاگرد کی کہانیاں'], rmu: ['school aur classroom ki kahaniyan', 'hum-jamaat doston ki kahaniyan', 'ustad aur shagird ki kahaniyan'] },
  'C-008': { en: ['Islamic stories for Muslim kids', 'spiritual faith charity honesty tales', 'Islamic values bedtime stories'], ur: ['بچوں کے لیے اسلامی اور دینی کہانیاں', 'صدقہ، نماز اور دیانتداری کی کہانیاں', 'مسلم بچوں کی تربیتی کہانیاں'], rmu: ['bachon ke liye islami deeni kahaniyan', 'sadqa namaz aur diyanatdari kahaniyan', 'muslim bachon ki tarbiyati kahaniyan'] },
  'C-009': { en: ['family love parents grandparents stories', 'emotional warmth kids tales', 'respecting elders stories'], ur: ['امی ابو اور دادا دادی کی محبت کی کہانیاں', 'گھر اور خاندان کی پیاری کہانیاں', 'بزرگوں کے احترام کی کہانیاں'], rmu: ['ammi abbu dada dadi ki mohabbat kahaniyan', 'ghar aur khandan ki pyari kahaniyan', 'buzurgon ke ehtiram ki kahaniyan'] },
  'C-010': { en: ['mystery adventure stories for children', 'secret maps clues detective tales', 'exciting puzzle adventures'], ur: ['پراسرار راز اور مہمات کی کہانیاں', 'خفیہ نقشوں اور کھوج کی کہانیاں', 'بچوں کے لیے دلچسپ ایڈونچر'], rmu: ['purasrar raaz aur muhimaat ki kahaniyan', 'khufiya naqshon aur khoj ki kahaniyan', 'bachon ke liye dilchasp adventure'] },
  'C-011': { en: ['science discovery stories for kids', 'experiments curiosity STEM reading', 'how things work kids stories'], ur: ['بچوں کے لیے سائنس اور دریافت کی کہانیاں', 'تجربات اور ایجادات کے دلچسپ قصے', 'سائنسی معلومات والی کہانیاں'], rmu: ['bachon ke liye science daryaft kahaniyan', 'tajurbaat aur ijadaat ke qisse', 'science maloomat wali kahaniyan'] },
  'C-012': { en: ['Pakistani children stories', 'Pakistan culture heritage Lahore Swat Hunza', 'desh watan saqafat stories'], ur: ['پاکستانی ثقافت اور وطن کی کہانیاں', 'لاہور، سوات، ہنزہ اور گاؤں کی کہانیاں', 'پاکستانی بچوں کی پسندیدہ کہانیاں'], rmu: ['pakistani saqafat aur watan ki kahaniyan', 'lahore swat hunza gaon ki kahaniyan', 'pakistani bachon ki pasandeeda kahaniyan'] },
  'C-037': { en: ['Muslim inventors Golden Age stories', 'Ibn al-Haytham Fatima al-Fihri Al-Jazari kids', 'Islamic history STEM heroes'], ur: ['مسلم موجد اور سنہری دور کی کہانیاں', 'ابن الہیثم، الجزری اور فاطمہ الفہری کے قصے', 'اسلامی تاریخ کے سائنسدان ہیروز'], rmu: ['muslim mojid sunehri daur ki kahaniyan', 'ibn al-haytham al-jazari fatima al-fihri', 'islami tareekh ke sciencedaan heroes'] },
  'C-042': { en: ['kids coding logic puzzle stories', 'algorithm binary debugging for children', 'computational thinking fables'], ur: ['بچوں کے لیے کوڈنگ اور منطق کی کہانیاں', 'ذہانت، پہیلیوں اور حاضر دماغی کے قصے', 'الگورتھم اور کمپیوٹر سوچ کی کہانیاں'], rmu: ['bachon ke liye coding mantiq kahaniyan', 'zahanat paheliyan hazir dimaghi qisse', 'algorithm aur computer soch kahaniyan'] },
  'C-052': { en: ['Ramzan stories for kids', 'Ramadan fasting sehri iftar kindness tales', 'Muslim Ramadan bedtime stories'], ur: ['بچوں کے لیے رمضان مبارک کی کہانیاں', 'روزہ، سحری، افطار اور صدقہ کے قصے', 'ماہِ رمضان کی نورانی کہانیاں'], rmu: ['bachon ke liye ramzan mubarak kahaniyan', 'roza sehri iftar aur sadqa qisse', 'mah e ramzan ki noorani kahaniyan'] },
  'C-053': { en: ['Eid-ul-Fitr Chand Raat stories for kids', 'Eidi sharing Eid celebration tales', 'Muslim Eid children books'], ur: ['عید الفطر اور چاند رات کی کہانیاں', 'عیدی اور خوشیاں بانٹنے کے قصے', 'بچوں کی عید اسپیشل کہانیاں'], rmu: ['eid ul fitr aur chand raat kahaniyan', 'eidi aur khushiyan baantne ke qisse', 'bachon ki eid special kahaniyan'] },
  'C-054': { en: ['Bakra Eid Eid-ul-Adha kids stories', 'kindness to animals and sharing meat tales', 'Qurbani values stories'], ur: ['بقرہ عید اور قربانی کی کہانیاں', 'جانوروں سے پیار اور گوشت بانٹنے کے قصے', 'عید الاضحیٰ کی سبق آموز کہانیاں'], rmu: ['bakra eid aur qurbani ki kahaniyan', 'janwaron se pyar aur gosht baantne ke qisse', 'eid ul adha ki sabaq aamoz kahaniyan'] },
  'C-055': { en: ['Jummah Mubarak stories for kids', 'mosque manners Islamic etiquette tales', 'Friday prayer children story'], ur: ['جمعہ مبارک اور مسجد کے آداب کی کہانیاں', 'نمازِ جمعہ اور صفائی کے قصے', 'بچوں کی اسلامی اخلاقی کہانیاں'], rmu: ['jummah mubarak masjid ke aadaab kahaniyan', 'namaz e jummah aur safai ke qisse', 'bachon ki islami akhlaqi kahaniyan'] },
  'C-057': { en: ['Pakistan mountains rivers wonders stories', 'Indus River Khewra Karakoram Swat kids', 'Pakistani geography children tales'], ur: ['پاکستان کے پہاڑ، دریا اور عجائبات', 'دریائے سندھ، قراقرم اور کھیوڑہ کی کہانیاں', 'وطنِ عزیز پاکستان کی سیر'], rmu: ['pakistan ke pahaar darya aur ajaibat', 'darya e sindh karakoram khewra kahaniyan', 'watan e aziz pakistan ki sair'] },
};

function uniqueClean(list: string[], max = 14): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const trimmed = String(item || '').replace(/\s+/g, ' ').trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
    if (out.length >= max) break;
  }
  return out;
}

function slugWords(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function main() {
  if (!fs.existsSync(SEO_DIR)) {
    fs.mkdirSync(SEO_DIR, { recursive: true });
  }

  const categoriesFile = JSON.parse(fs.readFileSync(CATEGORIES_PATH, 'utf-8'));
  const topicsIndex = JSON.parse(fs.readFileSync(TOPICS_INDEX_PATH, 'utf-8'));
  const synonymsFile = JSON.parse(fs.readFileSync(SYNONYMS_PATH, 'utf-8'));
  const clusters: Array<{
    id: string;
    related_categories?: string[];
    synonyms: string[];
  }> = synonymsFile.clusters || [];

  const descriptionsMap: Record<string, { en: string; ur: string; rmu: string; folder_slug: string }> =
    topicsIndex.descriptions || {};

  const categories: CategoryRecord[] = categoriesFile.categories || [];
  const categoryMap = new Map<string, CategoryRecord>(
    categories.map((c) => [c.category_code, c])
  );

  // ---------------------------------------------------------------------------
  // 1. Load all 81 batches & snapshot original immutable fields before changes
  // ---------------------------------------------------------------------------
  const batchFiles = fs
    .readdirSync(BATCHES_DIR)
    .filter((f) => /^batch-\d+\.json$/i.test(f))
    .sort();

  const snapshot = new Map<
    string,
    {
      enTitle: string;
      enStory: string;
      enMoral: string;
      enWc: number;
      urTitle: string;
      urStory: string;
      urMoral: string;
      urWc: number;
      rmuTitle: string;
      rmuStory: string;
      rmuMoral: string;
      rmuWc: number;
    }
  >();

  const loadedBatches: Array<{ fileName: string; filePath: string; data: BatchFile }> = [];
  const storiesByCategory = new Map<string, StoryItem[]>();

  for (const fileName of batchFiles) {
    const filePath = path.join(BATCHES_DIR, fileName);
    const data: BatchFile = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    loadedBatches.push({ fileName, filePath, data });

    for (const st of data.stories || []) {
      snapshot.set(st.story_code, {
        enTitle: st.languages.en.title,
        enStory: st.languages.en.story,
        enMoral: st.languages.en.moral,
        enWc: st.languages.en.word_count,
        urTitle: st.languages.ur.title,
        urStory: st.languages.ur.story,
        urMoral: st.languages.ur.moral,
        urWc: st.languages.ur.word_count,
        rmuTitle: st.languages.rmu.title,
        rmuStory: st.languages.rmu.story,
        rmuMoral: st.languages.rmu.moral,
        rmuWc: st.languages.rmu.word_count,
      });

      const arr = storiesByCategory.get(st.category_code) || [];
      arr.push(st);
      storiesByCategory.set(st.category_code, arr);
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Enrich all 63 categories in categories.json (C-001..C-063)
  // ---------------------------------------------------------------------------
  for (const cat of categories) {
    const desc = descriptionsMap[cat.category_code];
    const catStories = (storiesByCategory.get(cat.category_code) || []).sort(
      (a, b) => a.story_number_in_category - b.story_number_in_category
    );
    const extras = CATEGORY_THEMATIC_EXTRAS[cat.category_code];
    const clusterExtrasEn: string[] = [];
    const clusterExtrasUr: string[] = [];
    for (const cl of clusters) {
      if (cl.related_categories?.includes(cat.category_code)) {
        for (const sym of cl.synonyms.slice(0, 6)) {
          if (/[\u0600-\u06FF]/.test(sym)) clusterExtrasUr.push(sym);
          else clusterExtrasEn.push(sym);
        }
      }
    }

    const baseEnName = cat.category_name_en.replace(/\s+Stories$/i, '').trim();

    cat.seo_title_en = `${cat.category_name_en} for Kids (${cat.expected_story_count} Bilingual Stories) | Read Free`;
    cat.seo_title_ur = `${cat.category_name_ur} | بچوں کی اردو کہانیاں (مکمل مجموعہ)`;
    cat.seo_title_rmu = `${cat.category_name_rmu} | Bachon Ki Roman Urdu Kahaniyan`;

    cat.seo_description_en = `${desc?.en || `Read ${cat.category_name_en} for kids.`} Includes ${cat.expected_story_count} original bilingual stories (${cat.story_code_range}) in English, Urdu, and Roman Urdu with moral lessons.`;
    cat.seo_description_ur = `${desc?.ur || `${cat.category_name_ur} پڑھیں۔`} اس مجموعے میں بچوں کے لیے ${cat.expected_story_count} سبق آموز کہانیاں اردو، انگریزی اور رومن اردو میں شامل ہیں۔`;
    cat.seo_description_rmu = `${desc?.rmu || `${cat.category_name_rmu} parhein.`} Is category mein bachon ke liye ${cat.expected_story_count} dilchasp aur sabaq aamoz kahaniyan (${cat.story_code_range}) English, Urdu aur Roman Urdu mein mojood hain.`;

    const storyTopicsEn = catStories.slice(0, 5).map((s) => `${slugWords(s.topic)} story`);
    const storyTitlesUr = catStories.slice(0, 5).map((s) => `${s.languages.ur.title}`);
    const storyTitlesRmu = catStories.slice(0, 5).map((s) => `${s.languages.rmu.title}`);

    cat.seo_keywords = {
      en: uniqueClean(
        [
          cat.category_name_en.toLowerCase(),
          `${baseEnName.toLowerCase()} stories for kids`,
          `${baseEnName.toLowerCase()} moral stories`,
          `kids ${baseEnName.toLowerCase()} tales`,
          'children stories in english and urdu',
          'moral stories for kids ages 6 to 10',
          'bedtime stories for kids',
          ...(extras?.en || []),
          ...storyTopicsEn,
          ...clusterExtrasEn,
          'bilingual kids story app',
        ],
        14
      ),
      ur: uniqueClean(
        [
          cat.category_name_ur,
          `${cat.category_name_ur} بچوں کے لیے`,
          'بچوں کی اردو کہانیاں',
          'سبق آموز اردو کہانیاں',
          'بچوں کی اخلاقی کہانیاں',
          'سونے کے وقت کی کہانیاں',
          ...(extras?.ur || []),
          ...storyTitlesUr,
          ...clusterExtrasUr,
          'اردو اور انگریزی کہانیاں',
        ],
        14
      ),
      rmu: uniqueClean(
        [
          cat.category_name_rmu.toLowerCase(),
          'bachon ki kahaniyan',
          'urdu moral stories in roman urdu',
          'bachon ki sabaq aamoz kahaniyan',
          `${cat.category_name_rmu.toLowerCase()} bachon ke liye`,
          'roman urdu kids stories',
          ...(extras?.rmu || []),
          ...storyTitlesRmu.map((t) => t.toLowerCase()),
          'pakistani bachon ki kahaniyan',
          'kids bedtime stories roman urdu',
        ],
        14
      ),
    };
  }

  fs.writeFileSync(CATEGORIES_PATH, JSON.stringify(categoriesFile, null, 2) + '\n', 'utf-8');

  // ---------------------------------------------------------------------------
  // 3. Enrich all 401 stories + optional CS-190-UR fix + build batch SEO blocks
  // ---------------------------------------------------------------------------
  const existingReportBlocks = new Map<string, { primary_keywords: string[]; long_tail_keywords: string[] }>();
  if (fs.existsSync(REPORTS_DIR)) {
    const repFiles = fs
      .readdirSync(REPORTS_DIR)
      .filter((f) => /^batch-\d+-report\.json$/i.test(f))
      .sort();
    for (const rf of repFiles) {
      const repData = JSON.parse(fs.readFileSync(path.join(REPORTS_DIR, rf), 'utf-8'));
      if (repData?.batch_id && repData?.app_promotion_seo_block) {
        existingReportBlocks.set(repData.batch_id, repData.app_promotion_seo_block);
      }
    }
  }

  const batchSeoBlocks: Array<{
    batch_id: string;
    category_codes: string[];
    story_codes: string[];
    story_count: number;
    app_promotion_seo_block: {
      primary_keywords: string[];
      long_tail_keywords: string[];
    };
  }> = [];

  for (const batchEntry of loadedBatches) {
    const { data, filePath } = batchEntry;
    const catSet = new Set<string>();
    const sCodes: string[] = [];

    for (const st of data.stories || []) {
      catSet.add(st.category_code);
      sCodes.push(st.story_code);

      // Optional CS-190-UR fix: "2050" -> "۲۰۵۰" so Urdu has 0 ASCII digits
      if (st.story_code === 'CS-190') {
        st.languages.ur.title = st.languages.ur.title.replace(/2050/g, '۲۰۵۰');
        st.languages.ur.story = st.languages.ur.story.replace(/2050/g, '۲۰۵۰');
        // Keep snapshot updated for intentional CS-190-UR digit localization
        const snap = snapshot.get('CS-190');
        if (snap) {
          snap.urTitle = st.languages.ur.title;
          snap.urStory = st.languages.ur.story;
        }
      }

      const parentCat = categoryMap.get(st.category_code);
      const combinedText = `${st.topic} ${st.languages.en.title} ${st.languages.en.story} ${st.languages.en.moral} ${parentCat?.category_name_en || ''}`;

      const detectedEn: string[] = [];
      const detectedUrRmu: string[] = [];
      for (const ep of ENTITY_PAIRS) {
        if (ep.pattern.test(combinedText)) {
          detectedEn.push(...ep.en);
          detectedUrRmu.push(...ep.ur_rmu);
        }
      }

      const topicSlug = slugWords(st.topic);
      const titleSlug = slugWords(st.languages.en.title);
      const moralShort = slugWords(st.languages.en.moral.split(/[.;!]/)[0] || '');
      const catEnName = (parentCat?.category_name_en || '').toLowerCase();

      const existingEn = Array.isArray(st.seo_keywords?.en) ? st.seo_keywords!.en! : [];
      const existingUrRmu = Array.isArray(st.seo_keywords?.ur_rmu) ? st.seo_keywords!.ur_rmu! : [];

      const enrichedEn = uniqueClean(
        [
          ...existingEn,
          `${topicSlug} story`,
          titleSlug !== topicSlug ? `${titleSlug} kids story` : '',
          catEnName,
          ...detectedEn,
          moralShort ? `${moralShort.split(' ').slice(0, 5).join(' ')} moral` : '',
          'children stories ages 6 to 10',
          'bilingual kids moral story',
          `${st.story_code.toLowerCase()} kids story`,
        ],
        13
      );

      const enrichedUrRmu = uniqueClean(
        [
          ...existingUrRmu.map((k) => k.replace(/2050/g, '۲۰۵۰')),
          st.languages.ur.title,
          `${st.languages.ur.title} کہانی`,
          parentCat?.category_name_ur || '',
          st.languages.rmu.title.toLowerCase(),
          `${st.languages.rmu.title.toLowerCase()} kahani`,
          parentCat?.category_name_rmu.toLowerCase() || '',
          ...detectedUrRmu,
          'بچوں کی سبق آموز کہانیاں',
          'bachon ki urdu aur roman urdu kahaniyan',
        ],
        13
      );

      st.seo_keywords = {
        en: enrichedEn,
        ur_rmu: enrichedUrRmu,
      };
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf-8');

    // Consolidate APP PROMOTION SEO BLOCK for all 81 batches
    const existingBlock = existingReportBlocks.get(data.batch_id);
    if (existingBlock) {
      batchSeoBlocks.push({
        batch_id: data.batch_id,
        category_codes: Array.from(catSet),
        story_codes: sCodes,
        story_count: (data.stories || []).length,
        app_promotion_seo_block: existingBlock,
      });
    } else {
      const primaryKeywords: string[] = [];
      const longTailKeywords: string[] = [];
      for (const st of data.stories || []) {
        const tSlug = slugWords(st.topic);
        primaryKeywords.push(`${tSlug} story`, st.languages.ur.title);
        longTailKeywords.push(
          `${tSlug} kids moral story`,
          `${st.languages.ur.title} کہانی`,
          `${st.languages.rmu.title.toLowerCase()} kahani`
        );
      }
      batchSeoBlocks.push({
        batch_id: data.batch_id,
        category_codes: Array.from(catSet),
        story_codes: sCodes,
        story_count: (data.stories || []).length,
        app_promotion_seo_block: {
          primary_keywords: uniqueClean(primaryKeywords, 20),
          long_tail_keywords: uniqueClean(longTailKeywords, 30),
        },
      });
    }
  }

  fs.writeFileSync(
    BATCH_SEO_OUT_PATH,
    JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        total_batches: batchSeoBlocks.length,
        total_categories: categories.length,
        total_stories: snapshot.size,
        batches: batchSeoBlocks,
      },
      null,
      2
    ) + '\n',
    'utf-8'
  );

  // ---------------------------------------------------------------------------
  // 4. Verify ZERO unintentional edits to title / story / moral / word_count
  // ---------------------------------------------------------------------------
  let checkedStories = 0;
  for (const fileName of batchFiles) {
    const filePath = path.join(BATCHES_DIR, fileName);
    const data: BatchFile = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    for (const st of data.stories || []) {
      checkedStories++;
      const snap = snapshot.get(st.story_code);
      if (!snap) {
        throw new Error(`Missing snapshot for ${st.story_code}`);
      }
      const mismatches: string[] = [];
      if (st.languages.en.title !== snap.enTitle) mismatches.push('en.title');
      if (st.languages.en.story !== snap.enStory) mismatches.push('en.story');
      if (st.languages.en.moral !== snap.enMoral) mismatches.push('en.moral');
      if (st.languages.en.word_count !== snap.enWc) mismatches.push('en.word_count');
      if (st.languages.ur.title !== snap.urTitle) mismatches.push('ur.title');
      if (st.languages.ur.story !== snap.urStory) mismatches.push('ur.story');
      if (st.languages.ur.moral !== snap.urMoral) mismatches.push('ur.moral');
      if (st.languages.ur.word_count !== snap.urWc) mismatches.push('ur.word_count');
      if (st.languages.rmu.title !== snap.rmuTitle) mismatches.push('rmu.title');
      if (st.languages.rmu.story !== snap.rmuStory) mismatches.push('rmu.story');
      if (st.languages.rmu.moral !== snap.rmuMoral) mismatches.push('rmu.moral');
      if (st.languages.rmu.word_count !== snap.rmuWc) mismatches.push('rmu.word_count');

      if (mismatches.length > 0) {
        throw new Error(`Story text mutated in ${st.story_code}: ${mismatches.join(', ')}`);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        status: 'OK',
        categoriesEnriched: categories.length,
        batchesProcessed: loadedBatches.length,
        storiesVerifiedIntact: checkedStories,
        batchSeoBlocksCount: batchSeoBlocks.length,
        cs190UrLocalized2050: true,
      },
      null,
      2
    )
  );
}

main();

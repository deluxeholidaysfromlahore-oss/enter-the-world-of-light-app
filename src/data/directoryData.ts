import { DirectoryProfile } from '../types/directory';

export const POETRY_PROFILES: DirectoryProfile[] = [
  {
    id: 'a-g-josh',
    name: 'A G Josh',
    nameUrdu: 'اے جی جوش',
    dates: '1928 - 2007',
    location: 'Lahore',
    era: 'modern',
    roleOrSubtitle: 'Modern Ghazal & Nazm Poet',
    introduction: 'Distinctive 20th century Urdu poet celebrated for classical meter and sensitive social observation in Lahore.',
    introductionUrdu: 'لاہور کے ممتاز شاعر جن کی غزلوں میں کلاسیکی رچاؤ اور دورِ جدید کے احساسات یکجا ہیں۔',
    counts: { sher: 7, ghazal: 18, ebook: 7, nazm: 4, theme: 6 },
    categories: [
      {
        id: 'agj-ghazal',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '18 ghazals',
        count: 18,
        description: 'Lyrical ghazals characterized by poignant introspection and musical meter.',
        tone: 'amber',
        items: [
          {
            id: 'agj-g-1',
            title: 'Safar Ki Dhoop Mein Saya Talash Karte Hain',
            titleUrdu: 'سفر کی دھوپ میں سایہ تلاش کرتے ہیں',
            category: 'Poetry',
            subcategory: 'Ghazal',
            author: 'A G Josh',
            poetName: 'اے جی جوش',
            description: 'Reflections on the restless human journey.',
            tags: ['Life', 'Journey'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `سفر کی دھوپ میں سایہ تلاش کرتے ہیں
ہم اہل شورشِ دنیا قرار پاتے ہیں

ہوا چلی تو بکھرنے لگے گلاب کے رنگ
چمن میں یاد کے پرچم لہو رلاتے ہیں`,
            contentBody: `We search for soothing shade amidst the journey's scorching glare;
Yet restless souls like us yearn only for peace beyond despair.`,
          },
        ],
      },
      {
        id: 'agj-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '7 sher',
        count: 7,
        description: 'Popular individual couplets.',
        tone: 'rose',
        items: [
          {
            id: 'agj-s-1',
            title: 'Chiragh Jalne Lage',
            titleUrdu: 'چراغ جلنے لگے جب شام کا ستارہ کھلا',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'A G Josh',
            poetName: 'اے جی جوش',
            description: 'Couplet on twilight reflections.',
            tags: ['Twilight', 'Couplet'],
            gradient: 'from-rose-700 to-stone-900',
            contentBodyUrdu: `چراغ جلنے لگے جب شام کا ستارہ کھلا
کسی کے نام پہ پھر دل کا در دوبارہ کھلا`,
            contentBody: `The lamps began to flicker as the twilight star shone clear;
Once more upon a whispered name, the heart's closed door drew near.`,
          },
        ],
      },
      {
        id: 'agj-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و ای بکس',
        countLabel: '7 e-books',
        count: 7,
        description: 'Digitized anthologies and verse collections.',
        tone: 'purple',
        items: [
          {
            id: 'agj-b-1',
            title: 'Mata-e-Khayal (Collected Verse)',
            titleUrdu: 'متاعِ خیال — مجموعہ کلام',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'A G Josh',
            poetName: 'اے جی جوش',
            description: 'Anthology published in Lahore collecting mid-career ghazals.',
            tags: ['Anthology', 'Lahore'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `متاعِ خیال شاعر کے تیس سالہ فکری سفر کا نچوڑ ہے جس میں روایتی اور جدید موضوعات یکجا ہیں۔`,
            contentBody: `Mata-e-Khayal reflects three decades of lyrical meditation, harmonizing classical poise with modern urban angst.`,
          },
        ],
      },
    ],
  },
  {
    id: 'a-d-azhar',
    name: 'A. D. Azhar',
    nameUrdu: 'اے ڈی اظہر',
    dates: '1900 - 1974',
    location: 'Karachi',
    era: 'modern',
    roleOrSubtitle: 'Eminent Urdu Civil Servant & Classical Poet',
    introduction: 'Distinguished Urdu poet, scholar, and senior administrator known for philosophical depth and elegant Persianized diction.',
    introductionUrdu: 'معروف شاعر، دانشور اور اعلیٰ سول سرونٹ جن کے کلام میں علمی پختگی اور صوفیانہ فکرو تدبر نمایاں ہے۔',
    counts: { sher: 7, ghazal: 18, ebook: 1, nazm: 2, quote: 1 },
    categories: [
      {
        id: 'ada-ghazal',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '18 ghazals',
        count: 18,
        description: 'Classic philosophical ghazals balancing contemplation and spiritual poise.',
        tone: 'amber',
        items: [
          {
            id: 'ada-g-1',
            title: 'Ufaq Pe Jab Bhi Chamakti Hai Roshni',
            titleUrdu: 'افق پہ جب بھی چمکتی ہے روشنی',
            category: 'Poetry',
            subcategory: 'Ghazal',
            author: 'A. D. Azhar',
            poetName: 'اے ڈی اظہر',
            description: 'Philosophical verse on morning hope.',
            tags: ['Philosophy', 'Hope'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `افق پہ جب بھی چمکتی ہے روشنی کی لکیر
ہم اپنے دل کی اداسی مٹا کے دیکھتے ہیں`,
            contentBody: `Whenever the first streak of silver dawn glimmers upon the far horizon,
We brush aside the sorrow in our hearts to greet the new day.`,
          },
        ],
      },
      {
        id: 'ada-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و ای بکس',
        countLabel: '1 e-book',
        count: 1,
        description: 'Published collection of verse.',
        tone: 'purple',
        items: [
          {
            id: 'ada-b-1',
            title: 'Naqsh-e-Dawaam',
            titleUrdu: 'نقشِ دوام — دیوان',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'A. D. Azhar',
            poetName: 'اے ڈی اظہر',
            description: 'Complete collection of ghazals and quatrains.',
            tags: ['Diwan'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `نقشِ دوام میں اے ڈی اظہر کے تمام منتخب اشعار اور صوفیانہ مضامین شامل ہیں۔`,
            contentBody: `Naqsh-e-Dawaam compiles Azhar's collected works, emphasizing ethical fortitude and serene reflection.`,
          },
        ],
      },
    ],
  },
  {
    id: 'a-hameed',
    name: 'A. Hameed',
    nameUrdu: 'اے حمید',
    dates: '1928 - 2011',
    location: 'Lahore',
    era: 'modern',
    roleOrSubtitle: 'Master Novelist, Travel Writer & Literary Stylist',
    introduction: 'Popular short story writer, novelist, romantic prose stylist, and poet, revered for his atmospheric depictions of old Lahore and Amritsar.',
    introductionUrdu: 'اردو کے مایہ ناز ناول نگار، افسانہ نگار اور رومانی نثر نگار جن کی تحریروں نے نسلوں کو مسحور کیا۔',
    counts: { quote: 1, ebook: 83, theme: 12 },
    categories: [
      {
        id: 'ah-prose',
        key: 'prose',
        title: 'PROSE & SHORT STORIES',
        titleUrdu: 'افسانے و نثری شاہکار',
        countLabel: '83 works',
        count: 83,
        description: 'Nostalgic memoirs, rainy evening chronicles, and romantic novellas.',
        tone: 'slate',
        items: [
          {
            id: 'ah-p-1',
            title: 'Lahore Ki Barish (Rain in Lahore)',
            titleUrdu: 'لاہور کی بارش اور پرانی گلیاں',
            category: 'Stories',
            subcategory: 'Memoir',
            author: 'A. Hameed',
            poetName: 'اے حمید',
            description: 'Evocative romantic reflection on monsoon breezes in Mall Road and Anarkali.',
            tags: ['Lahore', 'Monsoon'],
            gradient: 'from-slate-700 to-stone-900',
            contentBodyUrdu: `لاہور کی بارشوں میں ایک عجیب طرح کا جادو ہوتا ہے، جیسے صدیوں پرانی محبتیں گلاب کے پتوں کی طرح دل کے دریچوں پر دوبارہ دستک دینے لگتی ہوں۔`,
            contentBody: `There is a quiet sorcery in the monsoons of Lahore; as if ancient affections return like drenched rose petals tapping gently against the heart's window panes.`,
          },
        ],
      },
    ],
  },
  {
    id: 'allama-iqbal',
    name: 'Allama Muhammad Iqbal',
    nameUrdu: 'علامہ محمد اقبال',
    dates: '1877 – 1938',
    location: 'Sialkot / Lahore',
    era: 'classical',
    roleOrSubtitle: 'Shaair-e-Mashriq • Poet-Philosopher of the East',
    introduction: 'Universal poet-philosopher whose rousing verses awakened selfhood (Khudi), courage, and visionary ambition across the globe.',
    introductionUrdu: 'حکیم الامت، مفکرِ اسلام اور شاعرِ مشرق جن کے کلام نے خودی، عزم اور روحانی بیداری کا لازوال پیغام دیا۔',
    counts: { sher: 350, ghazal: 124, nazm: 86, ebook: 12, theme: 24, naat: 38 },
    categories: [
      {
        id: 'iqbal-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '124 entries',
        count: 124,
        description: 'Classical metaphysical ghazals exploring destiny, divine love, and self-sovereignty.',
        tone: 'amber',
        items: [
          {
            id: 'iqbal-ghazal-1',
            title: 'Sitaron Se Aage Jahan Aur Bhi Hain',
            titleUrdu: 'ستاروں سے آگے جہاں اور بھی ہیں',
            category: 'Poetry',
            subcategory: 'Bal-e-Jibril',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'The monumental anthem of limitless human potential and spiritual transcendence.',
            tags: ['Khudi', 'Motivation', 'Bal-e-Jibril'],
            gradient: 'from-amber-600 to-amber-900',
            contentBodyUrdu: `ستاروں سے آگے جہاں اور بھی ہیں
ابھی عشق کے امتحاں اور بھی ہیں

تہی زندگی سے نہیں یہ فضائیں
یہاں سینکڑوں کارواں اور بھی ہیں

قناعت نہ کر عالمِ رنگ و بو پر
چمن اور بھی، آشیاں اور بھی ہیں

تو شاہیں ہے، پرواز ہے کام تیرا
ترے سامنے آسماں اور بھی ہیں`,
            contentBody: `Beyond the stars there are yet other realms;
Still further trials for love to conquer remain.

These infinite vaults of space are never void;
Hundreds of caravans traverse this boundless plain.

Content not yourself with this fleeting scent and hue;
Other gardens bloom, other sacred nests await.

You are the falcon; celestial flight is your sovereign nature;
Vaster horizons open endlessly before your flight.`,
          },
          {
            id: 'iqbal-ghazal-2',
            title: 'Kabhi Ae Haqeeqat-e-Muntazar',
            titleUrdu: 'کبھی اے حقیقتِ منتظر نظر آ لباسِ مجاز میں',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Calling on transcendent Ultimate Truth to manifest in mortal realm.',
            tags: ['Tasawwuf', 'Bang-e-Dara'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `کبھی اے حقیقتِ منتظر نظر آ لباسِ مجاز میں
کہ ہزاروں سجدے تڑپ رہے ہیں مری جبینِ نیاز میں`,
            contentBody: `O Long-Awaited Truth, appear at last in mortal attire;
For thousands of restless prostrations tremble in my longing brow.`,
          },
        ],
      },
      {
        id: 'iqbal-nazms',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'نظمیں',
        countLabel: '86 entries',
        count: 86,
        description: 'Wake-up calls and masterpieces including Shikwa, Jawab-e-Shikwa, and Saqi Nama.',
        tone: 'emerald',
        items: [
          {
            id: 'iqbal-nazm-1',
            title: 'Khudi Ka Sirr-e-Pinhan',
            titleUrdu: 'خودی کا سرِ نہاں لا الہ الا اللہ',
            category: 'Poetry',
            subcategory: 'Zarb-e-Kaleem',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'The definitive philosophical proclamation defining human dignity.',
            tags: ['Hamd & Gratitude', 'Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `خودی کا سرِ نہاں لا الہ الا اللہ
خودی ہے تیغ، فساں لا الہ الا اللہ`,
            contentBody: `The hidden mystery of the Self is "There is no god but God";
The Self is the keen sword, and this truth is its whetstone.`,
          },
          {
            id: 'iqbal-nazm-dua',
            title: "Lab Pe Aati Hai Dua (A Child's Prayer)",
            titleUrdu: 'لب پہ آتی ہے دعا بن کے تمنا میری',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'The most beloved children’s prayer in Urdu asking to be a light of kindness and knowledge.',
            tags: ['Kids & Fun', 'Hamd & Gratitude', 'Honesty & Kindness', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `لب پہ آتی ہے دعا بن کے تمنا میری
زندگی شمع کی صورت ہو خدایا میری!

دور دنیا کا مرے دم سے اندھیرا ہو جائے
ہر جگہ میرے چمکنے سے اجالا ہو جائے

ہو مرے دم سے یونہی میرے وطن کی زینت
جس طرح پھول سے ہوتی ہے چمن کی زینت

زندگی ہو مری پروانے کی صورت یا رب
علم کی شمع سے ہو مجھ کو محبت یا رب

ہو مرا کام غریبوں کی حمایت کرنا
درد مندوں سے ضعیفوں سے محبت کرنا

مرے اللہ! برائی سے بچانا مجھ کو
نیک جو راہ ہو اس رہ پہ چلانا مجھ کو`,
            contentBody: `My longing comes to my lips as a tender prayer:
May my life be like a shining candle, O my Lord!

May the darkness of the world vanish because of me,
May every corner brighten wherever my light shines.

May my homeland grow beautiful through my life,
Just as a blooming flower beautifies a garden.

Let my life be like the eager moth, O Lord,
Devoted in love to the bright lamp of knowledge.

May my mission be to support the poor and needy,
To love the hurting, the humble, and the weak.

O my Allah, shield me from every path of wrong,
And guide my steps upon the righteous, noble way.`,
          },
          {
            id: 'iqbal-nazm-gilahri',
            title: 'Pahad Aur Gilahri (The Mountain & The Squirrel)',
            titleUrdu: 'پہاڑ اور گلہری',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Fun, witty fable teaching kids that everyone—big or small—has a unique gift from Allah.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `کوئی پہاڑ یہ کہتا تھا اک گلہری سے
تجھے ہو شرم تو پانی میں جا کے ڈوب مرے

زرا سی چیز ہے اس پر غرور کیا کہنا
یہ عقل اور یہ سمجھ، یہ شعور کیا کہنا

کہا گلہری نے منہ سنبھال کر بات کرو
یہ کچی باتیں ہیں دل سے انہیں نکال دو

نہیں ہے چیز نکمی کوئی زمانے میں
کوئی برا نہیں قدرت کے کارخانے میں`,
            contentBody: `A towering mountain once boasted to a little squirrel:
"You ought to be ashamed of how tiny you are!"

"Such a speck of a creature, yet full of pride—
What talk of wisdom and cleverness from one so small!"

Replied the squirrel calmly: "Speak with grace and care,
And cast such hollow arrogance out of your heart.

Nothing in this wide universe is useless or in vain;
Nothing is flawed inside the grand workshop of creation!"`,
          },
          {
            id: 'iqbal-nazm-hamdardi',
            title: 'Hamdardi (Sympathy — Nightingale & Firefly)',
            titleUrdu: 'ہمدردی (بلبل اور جگنو)',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Heartwarming story-poem about a kind firefly lighting the way home for a worried bird.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Honesty & Kindness', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ٹہنی پہ کسی شجر کی تنہا
بلبل تھا کوئی اداس بیٹھا

کہتا تھا کہ رات سر پہ آئی
اڑنے چگنے میں دن گزارا

پہنچوں کس طرح آشیاں تک
ہر چیز پہ چھا گیا اندھیرا

سن کر بلبل کی آہ و زاری
جگنو کوئی پاس ہی سے بولا

حاضر ہوں مدد کو جان و دل سے
کیڑا ہوں اگرچہ میں ذرا سا

ہیں لوگ وہی جہاں میں اچھے
آتے ہیں جو کام دوسروں کے`,
            contentBody: `Alone upon the branch of a quiet tree,
A little nightingale sat worried and sad.

"Night has fallen over the sky," he sighed,
"I spent the day flying and gathering grain.

How shall I ever find my way back home,
Now that darkness has covered everything?"

Hearing the bird's soft cry of worry,
A tiny firefly spoke from close beside:

"I am here to help you with all my heart,
Even though I am only a tiny glowing bug.

For truly, the finest people in this world
Are those who gladly help others in need."`,
          },
          {
            id: 'iqbal-nazm-jugnu',
            title: 'Jugnu (The Firefly)',
            titleUrdu: 'جگنو',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Sparkling evening wonder celebrating tiny sparks of light in the garden.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Nature & Seasons', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `جگنو کی روشنی ہے کاشانۂ چمن میں
یا شمع جل رہی ہے پھولوں کی انجمن میں

آیا ہے آسماں سے اڑ کر کوئی ستارہ
یا جان پڑ گئی ہے مہتاب کی کرن میں`,
            contentBody: `Is it the glow of a firefly inside the garden home,
Or a tiny lamp burning bright among the gathering of flowers?

Has a wandering star floated down from the night sky,
Or has a gentle moonbeam come alive with wings?`,
          },
          {
            id: 'iqbal-nazm-parinda',
            title: 'Parinde Ki Faryad (The Captive Bird’s Song)',
            titleUrdu: 'پرندے کی فریاد',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Touching classic poem teaching kids kindness toward birds and love for freedom.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Honesty & Kindness', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `آتا ہے یاد مجھ کو گزرا ہوا زمانہ
وہ باغ کی بہاریں وہ سب کا چہچہا نا

آزادیاں کہاں وہ اب اپنے گھونسلے کی
اپنی خوشی سے آنا اپنی خوشی سے جانا

لگتی ہے چوٹ دل پر آتا ہے یاد جس دم
شبنم کے آنسوؤں پر کلیوں کا مسکرانا`,
            contentBody: `I remember the joyous days that have flown away—
The garden’s bright spring, and every friend’s sweet song.

Where is that dear freedom of my little nest now,
To fly home at will, and soar out with gladness?

My heart aches whenever I picture once more
The flower buds smiling beneath drops of morning dew.`,
          },
          {
            id: 'iqbal-nazm-chand-tare',
            title: 'Chand Aur Tare (The Moon & The Stars)',
            titleUrdu: 'چاند اور تارے',
            category: 'Poetry',
            subcategory: 'Bang-e-Dara',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Inspiring night-sky dialogue encouraging continuous learning and joyful action.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Dreams & Wonder', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ڈرنے لگے سحر سے تارے
بولے یہ رات بھر کے تھارے

اب آفتاب آنے والا ہے
اپنا زمانہ جانے والا ہے

کہنے لگا چاند ان سے پیارو
ہر دم چلتے رہو ستارو

چلتے رہنا ہی زندگی ہے
رُکنا تو اک خامشی سی ہے`,
            contentBody: `As dawn drew near, the weary stars sighed:
"The bright sun approaches; our turn is passing by."

The gentle moon smiled and answered: "Dear friends,
Keep moving ahead with cheerful hearts!

For moving forward in hope is true life;
To stand still is merely silence and rest."`,
          },
          {
            id: 'iqbal-nazm-sitaron',
            title: 'Sitaron Se Aage Jahan Aur Bhi Hain',
            titleUrdu: 'ستاروں سے آگے جہاں اور بھی ہیں',
            category: 'Poetry',
            subcategory: 'Bal-e-Jibril',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Iconic motivational anthem encouraging big dreams and tireless courage.',
            tags: ['Stars & Rain', 'Dreams & Wonder', 'Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ستاروں سے آگے جہاں اور بھی ہیں
ابھی عشق کے امتحاں اور بھی ہیں

قناعت نہ کر عالمِ رنگ و بو پر
چمن اور بھی آشیاں اور بھی ہیں`,
            contentBody: `Beyond the glittering stars lie worlds still unseen;
Yet greater tests of dedication wait ahead.

Do not settle small upon one garden of ease;
Still wider meadows and brighter nests await your wings!`,
          },
        ],
      },
      {
        id: 'iqbal-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و مجموعے',
        countLabel: '12 books',
        count: 12,
        description: 'Complete Urdu & Persian anthologies: Bang-e-Dara, Bal-e-Jibril, Zarb-e-Kaleem, Armughan-e-Hijaz.',
        tone: 'purple',
        subcategories: [
          {
            id: 'bang-e-dara',
            title: 'Bang-e-Dara (1924)',
            titleUrdu: 'بانگِ درا',
            description: 'The Call of the Marching Bell.',
            countLabel: '163 items',
            items: [
              {
                id: 'bd-1',
                title: 'Tarana-e-Milli',
                titleUrdu: 'ترانۂ ملی — چین و عرب ہمارا',
                category: 'Poetry',
                subcategory: 'Bang-e-Dara',
                author: 'Allama Muhammad Iqbal',
                poetName: 'علامہ محمد اقبال',
                description: 'Universal fraternity anthem.',
                tags: ['Anthem'],
                gradient: 'from-purple-700 to-indigo-950',
                contentBodyUrdu: `چین و عرب ہمارا، ہندوستاں ہمارا
مسلم ہیں ہم، وطن ہے سارا جہاں ہمارا`,
                contentBody: `Central Asia and Arabia are ours, the subcontinent is ours;
We are souls of faith; the entire universe is our home.`,
              },
            ],
          },
          {
            id: 'bal-e-jibril',
            title: 'Bal-e-Jibril (1935)',
            titleUrdu: 'بالِ جبریل',
            description: "Gabriel's Wing.",
            countLabel: '78 items',
            items: [
              {
                id: 'bj-1',
                title: 'Masjid-e-Qurtuba',
                titleUrdu: 'مسجدِ قرطبہ — سلسلۂ روز و شب',
                category: 'Poetry',
                subcategory: 'Bal-e-Jibril',
                author: 'Allama Muhammad Iqbal',
                poetName: 'علامہ محمد اقبال',
                description: 'Meditations composed in Spain on art, time, and love.',
                tags: ['Masterpiece'],
                gradient: 'from-purple-800 to-stone-950',
                contentBodyUrdu: `سلسلۂ روز و شب، نقش گرِ حادثات
سلسلۂ روز و شب، اصلِ حیات و ممات`,
                contentBody: `The sequence of day and night is the painter of all mortal events;
The sequence of day and night is the very crucible of life and death.`,
              },
            ],
          },
        ],
      },
      {
        id: 'iqbal-themes',
        key: 'themes',
        title: 'THEMES & TOPICS',
        titleUrdu: 'مضامین و موضوعات',
        countLabel: '24 topics',
        count: 24,
        description: 'Categorized study across fundamental concepts: Khudi, Ishq, Shaheen, Elm o Amal, and Inqilab.',
        tone: 'sky',
        items: [
          {
            id: 'tk-1',
            title: 'Khudi Ko Kar Buland Itna',
            titleUrdu: 'خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے',
            category: 'Poetry',
            subcategory: 'Khudi',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'The most quoted couplet on self-determination.',
            tags: ['Khudi', 'Destiny'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے
خدا بندے سے خود پوچھے بتا تیری رضا کیا ہے!`,
            contentBody: `Elevate your inner Self to such celestial heights that before enacting any destiny,
God Himself shall ask the mortal: Tell Me, what is your desire!`,
          },
        ],
      },
      {
        id: 'iqbal-naat',
        key: 'naat',
        title: 'NAAT & HAMD',
        titleUrdu: 'نعت و حمد',
        countLabel: '38 entries',
        count: 38,
        description: 'Devotional verse and spiritual salutations.',
        tone: 'teal',
        items: [
          {
            id: 'iq-naat-1',
            title: 'Loh Bhi Tu Qalam Bhi Tu',
            titleUrdu: 'لوح بھی تو، قلم بھی تو، تیرا وجود الکتاب',
            category: 'Poetry',
            subcategory: 'Naat',
            author: 'Allama Muhammad Iqbal',
            poetName: 'علامہ محمد اقبال',
            description: 'Celebrated devotional verse from Bal-e-Jibril.',
            tags: ['Naat', 'Devotion'],
            gradient: 'from-teal-700 to-emerald-950',
            contentBodyUrdu: `لوح بھی تو، قلم بھی تو، تیرا وجود الکتاب
گنبدِ آبگینہ رنگ تیرے محیط میں حباب`,
            contentBody: `Thou art the Tablet, Thou art the Pen, Thy blessed existence is the Living Book;
The sapphire vault of the heavens is but a fragile bubble in Thy domain.`,
          },
        ],
      },
    ],
  },
  {
    id: 'mirza-ghalib',
    name: 'Mirza Asadullah Khan Ghalib',
    nameUrdu: 'مرزا اسد اللہ خان غالب',
    dates: '1797 – 1869',
    location: 'Agra / Delhi',
    era: 'classical',
    roleOrSubtitle: 'Najm-ud-Daula • Sovereign of Classical Urdu Ghazal',
    introduction: 'The quintessential master of Urdu poetry whose wit, paradox, and existential depth elevated the ghazal into universal art.',
    introductionUrdu: 'اردو کے عظیم ترین کلاسیکی شاعر جن کے کلام میں شوخی، فلسفہ اور زندگی کی حقیقتیں یکجا ہیں۔',
    counts: { sher: 280, ghazal: 234, ebook: 5, theme: 18, quote: 45 },
    categories: [
      {
        id: 'ghalib-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '234 entries',
        count: 234,
        description: 'Timeless verses exploring paradoxical human nature, yearning, and philosophical wit.',
        tone: 'amber',
        items: [
          {
            id: 'gh-1',
            title: 'Dil-e-Nadaan Tujhe Hua Kya Hai',
            titleUrdu: 'دلِ ناداں تجھے ہوا کیا ہے',
            category: 'Poetry',
            subcategory: 'Deewan-e-Ghalib',
            author: 'Mirza Asadullah Khan Ghalib',
            poetName: 'مرزا اسد اللہ خان غالب',
            description: 'Ghalib’s conversational dialogue with his own restless heart.',
            tags: ['Classic', 'Philosophy'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `دلِ ناداں تجھے ہوا کیا ہے
آخر اس درد کی دوا کیا ہے

ہم ہیں مشتاق اور وہ بیزار
یا الٰہی یہ ماجرا کیا ہے`,
            contentBody: `O foolish heart, what has come over you?
In the end, what cure is there for this ache?

We are consumed with devotion, and they remain indifferent;
O Divine Lord, what mysterious condition is this?`,
          },
          {
            id: 'gh-2',
            title: 'Hazaaron Khwahishein Aisi',
            titleUrdu: 'ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے',
            category: 'Poetry',
            subcategory: 'Deewan-e-Ghalib',
            author: 'Mirza Asadullah Khan Ghalib',
            poetName: 'مرزا اسد اللہ خان غالب',
            description: 'The definitive meditation on infinite desire.',
            tags: ['Desire', 'Existential'],
            gradient: 'from-purple-700 to-amber-950',
            contentBodyUrdu: `ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے
بہت نکلے مرے ارمان لیکن پھر بھی کم نکلے`,
            contentBody: `Thousands of desires, and each desire worth dying for;
Many of my yearnings were fulfilled, yet so few they still seem!`,
          },
        ],
      },
      {
        id: 'ghalib-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و دیوان',
        countLabel: '5 books',
        count: 5,
        description: 'Deewan-e-Ghalib, Kuliyat-e-Farsi, Ood-e-Hindi, and Urdu-e-Moalla.',
        tone: 'purple',
        items: [
          {
            id: 'dg-1',
            title: 'Deewan-e-Ghalib (Urdu)',
            titleUrdu: 'دیوانِ غالب — مکمل نسخہ',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Mirza Asadullah Khan Ghalib',
            poetName: 'مرزا اسد اللہ خان غالب',
            description: 'The monumental core text of Urdu literature.',
            tags: ['Diwan'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `بس کہ دشوار ہے ہر کام کا آساں ہونا
آدمی کو بھی میسر نہیں انساں ہونا!`,
            contentBody: `So arduous is it for any human endeavor to prove effortless;
Even for mortal man, it is scarcely possible to achieve true humanity!`,
          },
        ],
      },
      {
        id: 'ghalib-themes',
        key: 'themes',
        title: 'THEMES & TOPICS',
        titleUrdu: 'مضامین و خیالات',
        countLabel: '18 topics',
        count: 18,
        description: 'Illusion of existence, irony, solitude, and the enigma of fate.',
        tone: 'sky',
        items: [
          {
            id: 'gt-1',
            title: 'Falsafa-e-Hasti',
            titleUrdu: 'ہستی کے مت فریب میں آ جائیو اسد',
            category: 'Poetry',
            subcategory: 'Themes',
            author: 'Mirza Asadullah Khan Ghalib',
            poetName: 'مرزا اسد اللہ خان غالب',
            description: 'Warning the ego against getting seduced by outer appearances.',
            tags: ['Illusion'],
            gradient: 'from-sky-700 to-stone-900',
            contentBodyUrdu: `ہستی کے مت فریب میں آ جائیو اسد
عالم تمام حلقۂ دامِ خیال ہے!`,
            contentBody: `Do not fall prey to the grand illusion of worldly existence, Asad;
For this entire cosmos is but a snare woven from mortal imagination!`,
          },
        ],
      },
      {
        id: 'ghalib-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '280 sher',
        count: 280,
        description: 'Most quoted couplets in everyday speech.',
        tone: 'rose',
        items: [
          {
            id: 'ga-1',
            title: 'Ishq Par Zor Nahin Hai',
            titleUrdu: 'عشق پر زور نہیں ہے یہ وہ آتش غالب',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Mirza Asadullah Khan Ghalib',
            poetName: 'مرزا اسد اللہ خان غالب',
            description: 'The sovereign nature of devotion.',
            tags: ['Love'],
            gradient: 'from-rose-700 to-stone-900',
            contentBodyUrdu: `عشق پر زور نہیں ہے یہ وہ آتش غالب
کہ لگائے نہ لگے اور بجھائے نہ بنے!`,
            contentBody: `No mortal has mastery over Love; this is such a flame, Ghalib,
Which cannot be lit at will, nor extinguished when once alight!`,
          },
        ],
      },
    ],
  },
  {
    id: 'faiz-ahmed-faiz',
    name: 'Faiz Ahmed Faiz',
    nameUrdu: 'فیض احمد فیض',
    dates: '1911 – 1984',
    location: 'Narowal / Lahore',
    era: 'progressive',
    roleOrSubtitle: 'Lenin Peace Prize Laureate • Voice of Resistance & Compassion',
    introduction: 'The progressive bard who combined the musical elegance of the ghazal with humanist resistance, justice, and quiet courage.',
    introductionUrdu: 'ترقی پسند تحریک کے عظیم جدید شاعر جن کے کلام نے رومانیت اور انقلابی شعور کو لازوال حسن بخشا۔',
    counts: { sher: 110, ghazal: 98, nazm: 64, ebook: 7, theme: 16 },
    categories: [
      {
        id: 'faiz-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '98 entries',
        count: 98,
        description: 'Tender yet socially conscious ghazals set to mesmerizing musical meters.',
        tone: 'amber',
        items: [
          {
            id: 'faiz-g-1',
            title: 'Gulon Mein Rang Bhare',
            titleUrdu: 'گلوں میں رنگ بھرے، بادِ نوبہار چلے',
            category: 'Poetry',
            subcategory: 'Dast-e-Saba',
            author: 'Faiz Ahmed Faiz',
            poetName: 'فیض احمد فیض',
            description: 'Written during imprisonment in Montgomery jail, calling on spring and freedom.',
            tags: ['Spring', 'Prison'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `گلوں میں رنگ بھرے، بادِ نوبہار چلے
چلے بھی آؤ کہ گلشن کا کاروبار چلے`,
            contentBody: `Let flowers fill with vibrant hues, let the fresh breeze of spring arrive;
Come to me now, beloved, so the garden's gentle commerce may resume.`,
          },
        ],
      },
      {
        id: 'faiz-nazms',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'نظمیں',
        countLabel: '64 entries',
        count: 64,
        description: 'Monumental resistance anthems: Hum Dekhenge, Bol Ke Lab Azaad Hain Tere.',
        tone: 'emerald',
        items: [
          {
            id: 'fn-1',
            title: 'Hum Dekhenge',
            titleUrdu: 'ہم دیکھیں گے — لازم ہے کہ ہم بھی دیکھیں گے',
            category: 'Poetry',
            subcategory: 'Resistance',
            author: 'Faiz Ahmed Faiz',
            poetName: 'فیض احمد فیض',
            description: 'The world-famous anthem of perseverance against injustice.',
            tags: ['Anthem'],
            gradient: 'from-emerald-700 to-slate-900',
            contentBodyUrdu: `ہم دیکھیں گے
لازم ہے کہ ہم بھی دیکھیں گے
وہ دن کہ جس کا وعدہ ہے
جو لوحِ ازل پہ لکھا ہے`,
            contentBody: `We shall witness!
It is destined that we too shall bear witness!
The promised dawn that was inscribed
Upon the eternal tablet of time.`,
          },
        ],
      },
      {
        id: 'faiz-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و مجموعے',
        countLabel: '7 books',
        count: 7,
        description: 'Naqsh-e-Faryadi, Dast-e-Saba, Zindan-Nama, Dast-e-Tah-e-Sang, Mere Dil Mere Musafir.',
        tone: 'purple',
        items: [
          {
            id: 'nfp-1',
            title: 'Naqsh-e-Faryadi (1941)',
            titleUrdu: 'نقشِ فریادی',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Faiz Ahmed Faiz',
            poetName: 'فیض احمد فیض',
            description: 'Debut collection.',
            tags: ['First Collection'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `مجھ سے پہلی سی محبت مری محبوب نہ مانگ
اور بھی دکھ ہیں زمانے میں محبت کے سوا!`,
            contentBody: `Do not ask of me, my beloved, that selfsame love of past days;
There are other sorrows in this world besides love!`,
          },
        ],
      },
      {
        id: 'faiz-themes',
        key: 'themes',
        title: 'THEMES & TOPICS',
        titleUrdu: 'مضامین و موضوعات',
        countLabel: '16 topics',
        count: 16,
        description: 'Peace (Aman), Hope, Resistance, and Solidarity.',
        tone: 'sky',
        items: [
          {
            id: 'ft-1',
            title: 'Aao Ke Dast-e-Dua Uthaein',
            titleUrdu: 'آؤ کہ دستِ دعا اٹھائیں',
            category: 'Poetry',
            subcategory: 'Aman',
            author: 'Faiz Ahmed Faiz',
            poetName: 'فیض احمد فیض',
            description: 'Universal supplication for seekers of justice.',
            tags: ['Peace'],
            gradient: 'from-sky-700 to-stone-900',
            contentBodyUrdu: `آؤ کہ دستِ دعا اٹھائیں
ہم جنہیں رسمِ دعا یاد نہیں`,
            contentBody: `Come, let us raise our hands in prayer,
We who scarcely recall the customary ritual of prayer!`,
          },
        ],
      },
    ],
  },
  {
    id: 'ahmad-faraz',
    name: 'Ahmad Faraz',
    nameUrdu: 'احمد فراز',
    dates: '1931 – 2008',
    location: 'Kohat / Islamabad',
    era: 'modern',
    roleOrSubtitle: 'The Romantic Bard of Modern Urdu',
    introduction: 'Celebrated for lyrical romantic elegance and fierce resistance against tyranny and censorship.',
    introductionUrdu: 'اردو کے مقبول ترین رومانی اور مزاحمتی شاعر جن کی غزلیں کروڑوں دلوں کی دھڑکن ہیں۔',
    counts: { sher: 140, ghazal: 120, nazm: 52, ebook: 14, theme: 14 },
    categories: [
      {
        id: 'faraz-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'رومانی غزلیات',
        countLabel: '120 entries',
        count: 120,
        description: 'Popular melodies of modern Urdu romance.',
        tone: 'amber',
        items: [
          {
            id: 'af-g-1',
            title: 'Suna Hai Log Use Aankh Bhar Ke Dekhte Hain',
            titleUrdu: 'سنا ہے لوگ اسے آنکھ بھر کے دیکھتے ہیں',
            category: 'Poetry',
            subcategory: 'Ghazal',
            author: 'Ahmad Faraz',
            poetName: 'احمد فراز',
            description: 'One of the most famous romantic ghazals.',
            tags: ['Romance'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `سنا ہے لوگ اسے آنکھ بھر کے دیکھتے ہیں
سو اس کے شہر میں کچھ دن ٹھہر کے دیکھتے ہیں`,
            contentBody: `I hear that people gaze upon her with unblinking wonder;
So let us dwell a few days in her city to see for ourselves.`,
          },
        ],
      },
      {
        id: 'faraz-poems',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'مزاحمتی نظمیں',
        countLabel: '52 entries',
        count: 52,
        description: 'Courageous poems written against injustice.',
        tone: 'emerald',
        items: [
          {
            id: 'af-r-1',
            title: 'Muhasra (The Siege)',
            titleUrdu: 'محاصرہ — مرا قلم مری حرمت کا پاسباں ہے',
            category: 'Poetry',
            subcategory: 'Resistance',
            author: 'Ahmad Faraz',
            poetName: 'احمد فراز',
            description: 'The poet declaring his pen cannot be coerced.',
            tags: ['Courage'],
            gradient: 'from-emerald-700 to-stone-900',
            contentBodyUrdu: `مرا قلم تو امانت ہے میرے لوگوں کی
مرا قلم تو عدالت ہے میرے ضمیر کی!`,
            contentBody: `My pen is a sacred trust held on behalf of my people;
My pen is the incorruptible tribunal of my conscience!`,
          },
        ],
      },
      {
        id: 'faraz-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و مجموعے',
        countLabel: '14 books',
        count: 14,
        description: 'Tanha Tanha, Dard-e-Aashob, Janan Janan, Shabe-Khoon.',
        tone: 'purple',
        items: [
          {
            id: 'jj-1',
            title: 'Janan Janan (1976)',
            titleUrdu: 'جاناں جاناں',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Ahmad Faraz',
            poetName: 'احمد فراز',
            description: 'Mid-career masterpiece.',
            tags: ['Masterpiece'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `یہ عالم شوق کا دیکھا نہ جائے
وہ بت ہے یا خدا دیکھا نہ جائے!`,
            contentBody: `This overwhelming intensity of desire is beyond endurance;
Whether she is an idol or divine mystery cannot be discerned!`,
          },
        ],
      },
      {
        id: 'faraz-themes',
        key: 'themes',
        title: 'THEMES & TOPICS',
        titleUrdu: 'مضامین و کیفیات',
        countLabel: '14 topics',
        count: 14,
        description: 'Themes of Hijr (Separation), Wafa, and Dard.',
        tone: 'sky',
        items: [
          {
            id: 'fzh-1',
            title: 'Ab Ke Hum Bichde To',
            titleUrdu: 'اب کے ہم بچھڑے تو شاید کبھی خوابوں میں ملیں',
            category: 'Poetry',
            subcategory: 'Hijr',
            author: 'Ahmad Faraz',
            poetName: 'احمد فراز',
            description: 'Couplet on parting.',
            tags: ['Separation'],
            gradient: 'from-sky-700 to-stone-900',
            contentBodyUrdu: `اب کے ہم بچھڑے تو شاید کبھی خوابوں میں ملیں
جس طرح سوکھے ہوئے پھول کتابوں میں ملیں!`,
            contentBody: `If we part ways this time, we may perhaps meet only in dreams,
Just as pressed and dried blossoms are discovered forgotten inside books!`,
          },
        ],
      },
    ],
  },
  {
    id: 'mir-taqi-mir',
    name: 'Mir Taqi Mir',
    nameUrdu: 'میر تقی میر',
    dates: '1723 – 1810',
    location: 'Agra / Lucknow',
    era: 'classical',
    roleOrSubtitle: 'Khuda-e-Sukhan • The God of Urdu Poetry',
    introduction: 'The supreme pioneer of classical Urdu ghazal, famed for tender sadness, unmatched musical flow, and raw human pathos.',
    introductionUrdu: 'خدائے سخن جن کی غزلوں کی سادگی، موسیقیت اور سوز و گداز کو غالب اور اقبال سمیت تمام اساتذہ نے تسلیم کیا۔',
    counts: { sher: 320, ghazal: 190, ebook: 6, theme: 15 },
    categories: [
      {
        id: 'mir-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیاتِ میر',
        countLabel: '190 entries',
        count: 190,
        description: 'Sublime sad verses and timeless musical meters.',
        tone: 'amber',
        items: [
          {
            id: 'mir-g-1',
            title: 'Ibtada-e-Ishq Hai Rota Hai Kya',
            titleUrdu: 'ابتداۓ عشق ہے روتا ہے کیا',
            category: 'Poetry',
            subcategory: 'Kuliyat-e-Mir',
            author: 'Mir Taqi Mir',
            poetName: 'میر تقی میر',
            description: 'The golden opening to classical heartache.',
            tags: ['Classic', 'Mir'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `ابتداۓ عشق ہے روتا ہے کیا
آگے آگے دیکھیے ہوتا ہے کیا!`,
            contentBody: `This is merely the dawn of Love; why do you weep already?
Watch patiently as the journey unfolds ahead!`,
          },
        ],
      },
      {
        id: 'mir-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '320 sher',
        count: 320,
        description: 'Tender couplets that shaped Urdu literary tradition.',
        tone: 'rose',
        items: [
          {
            id: 'mir-s-1',
            title: 'Nazuki Uske Lab Ki Kya Kahiye',
            titleUrdu: 'نازکی اس کے لب کی کیا کہیے',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Mir Taqi Mir',
            poetName: 'میر تقی میر',
            description: 'Unrivaled comparison of delicate lips to rose petals.',
            tags: ['Beauty'],
            gradient: 'from-rose-700 to-stone-900',
            contentBodyUrdu: `نازکی اس کے لب کی کیا کہیے
پنکھڑی اک گلاب کی سی ہے!`,
            contentBody: `How can one describe the delicacy of her tender lips?
They are like the fragile petal of a fresh rose blossom!`,
          },
        ],
      },
    ],
  },
  {
    id: 'jaun-elia',
    name: 'Jaun Elia',
    nameUrdu: 'جون ایلیا',
    dates: '1931 – 2002',
    location: 'Amroha / Karachi',
    era: 'modern',
    roleOrSubtitle: 'Cult Icon of Existential Melancholy & Skepticism',
    introduction: 'Iconoclastic poet, polymath, and philosopher celebrated for searing nihilistic honesty, heartbreak, and dramatic recited cadence.',
    introductionUrdu: 'جدید اردو شاعری کے سب سے منفرد اور باغی لہجے کے شاعر جن کی بے باکی اور فلسفیانہ یاسیت نے دلوں کو ہلا دیا۔',
    counts: { sher: 180, ghazal: 110, nazm: 40, ebook: 5, theme: 20 },
    categories: [
      {
        id: 'jaun-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '110 entries',
        count: 110,
        description: 'Raw, unfiltered verses of disillusionment, memory, and existential angst.',
        tone: 'amber',
        items: [
          {
            id: 'je-g-1',
            title: 'Shayad (Perhaps)',
            titleUrdu: 'شاید کہ مجھ کو نکال کر دل سے',
            category: 'Poetry',
            subcategory: 'Shayad',
            author: 'Jaun Elia',
            poetName: 'جون ایلیا',
            description: 'Painful self-awareness and skepticism.',
            tags: ['Nihilism', 'Heartbreak'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `شاید کہ مجھ کو نکال کر دل سے
تم نے بھی سکون پایا نہ ہو گا!

حاصلِ کن ہے یہ جہانِ خراب
یہی ممکن تھا اتنی عجلت میں`,
            contentBody: `Perhaps after casting me out from your heart,
You too could find no serene peace!

This fractured universe is the hasty outcome of mortal chaos;
This was all that proved possible in such restless haste!`,
          },
        ],
      },
      {
        id: 'jaun-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و مجموعے',
        countLabel: '5 books',
        count: 5,
        description: 'Shayad, Yaani, Gumaan, Lekin, Goya.',
        tone: 'purple',
        items: [
          {
            id: 'je-b-1',
            title: 'Shayad (1991)',
            titleUrdu: 'شاید — پہلا مجموعہ',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Jaun Elia',
            poetName: 'جون ایلیا',
            description: 'The monumental first collection with famous existential preface.',
            tags: ['Shayad'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `میں بھی بہت عجیب ہوں، اتنا عجیب ہوں کہ بس
خود کو تباہ کر لیا اور ملال بھی نہیں!`,
            contentBody: `I too am astonishingly strange, so strange that words fail;
I brought ruin upon myself, yet feel no shred of regret!`,
          },
        ],
      },
    ],
  },
  {
    id: 'parveen-shakir',
    name: 'Parveen Shakir',
    nameUrdu: 'پروین شاکر',
    dates: '1952 – 1994',
    location: 'Karachi / Islamabad',
    era: 'women',
    roleOrSubtitle: 'Fragrance of the Heart • Voice of Modern Feminine Sensitivity',
    introduction: 'Path-breaking Urdu poet who voiced feminine feelings, spontaneous love, professional dignity, and delicate beauty through Khushbu.',
    introductionUrdu: 'خوشبو کی شاعرہ جن کے کلام نے اردو شاعری میں نسائی احساسات اور نازک جذبوں کو سچی آواز بخشی۔',
    counts: { sher: 95, ghazal: 85, nazm: 48, ebook: 5, theme: 12 },
    categories: [
      {
        id: 'ps-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '85 entries',
        count: 85,
        description: 'Delicate verses capturing youthful innocence, fragrance, and yearning.',
        tone: 'amber',
        items: [
          {
            id: 'ps-g-1',
            title: 'Wo To Khushbu Hai Hawaon Mein Bikhar Jayega',
            titleUrdu: 'وہ تو خوشبو ہے ہواؤں میں بکھر جائے گا',
            category: 'Poetry',
            subcategory: 'Khushbu',
            author: 'Parveen Shakir',
            poetName: 'پروین شاکر',
            description: 'Classic couplet on transient love.',
            tags: ['Fragrance', 'Love'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `وہ تو خوشبو ہے ہواؤں میں بکھر جائے گا
مسئلہ پھول کا ہے، پھول کدھر جائے گا!`,
            contentBody: `He is but fragrant perfume; he will drift freely upon the wind;
The sorrow belongs to the fragile flower—where shall the plucked petal go!`,
          },
        ],
      },
      {
        id: 'ps-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و مجموعے',
        countLabel: '5 books',
        count: 5,
        description: 'Khushbu, Sad-Barg, Khud-Kalami, Inkaar, Mah-e-Tamaam.',
        tone: 'purple',
        items: [
          {
            id: 'ps-b-1',
            title: 'Khushbu (1976)',
            titleUrdu: 'خوشبو — پہلا مجموعہ',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Parveen Shakir',
            poetName: 'پروین شاکر',
            description: 'Debut collection that won the Adamjee Literary Award.',
            tags: ['Khushbu'],
            gradient: 'from-purple-800 to-stone-900',
            contentBodyUrdu: `کو بہ کو پھیل گئی بات شناسائی کی
اس نے خوشبو کی طرح میری پذیرائی کی!`,
            contentBody: `From lane to lane spread the tender rumor of our acquaintance;
He welcomed my soul just as blossoming fragrance welcomes the breeze!`,
          },
        ],
      },
    ],
  },
  {
    id: 'habib-jalib',
    name: 'Habib Jalib',
    nameUrdu: 'حبیب جالب',
    dates: '1928 – 1993',
    location: 'Hoshiarpur / Lahore',
    era: 'progressive',
    roleOrSubtitle: 'Shaair-e-Awam • The Indomitable Poet of the Masses',
    introduction: 'Fearless people’s poet whose defiant street verses ("Main Nahi Manta") championed civil liberty, laborers, and democracy.',
    introductionUrdu: 'عوامی شاعر جن کی گرجدار آواز اور مزاحمتی نظموں نے آمریت اور ناانصافی کے ایوانوں کو لرزا دیا۔',
    counts: { sher: 60, ghazal: 45, nazm: 78, ebook: 4, theme: 10 },
    categories: [
      {
        id: 'jalib-nazm',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'عوامی و مزاحمتی نظمیں',
        countLabel: '78 entries',
        count: 78,
        description: 'Dastoor, Zulam Rahe Aur Aman Bhi Ho, and anthems of the working people.',
        tone: 'emerald',
        items: [
          {
            id: 'hj-n-1',
            title: 'Dastoor (Main Nahi Manta)',
            titleUrdu: 'دستور — ایسے دستور کو صبحِ بے نور کو میں نہیں مانتا',
            category: 'Poetry',
            subcategory: 'Dastoor',
            author: 'Habib Jalib',
            poetName: 'حبیب جالب',
            description: 'The definitive protest anthem rejected deceptive tyranny.',
            tags: ['Protest', 'Dastoor'],
            gradient: 'from-emerald-700 to-stone-900',
            contentBodyUrdu: `دیپ جس کا محلات ہی میں جلے
چند لوگوں کی خوشیوں کو لے کر چلے
وہ جو سائے میں ہر مصلحت کے پلے
ایسے دستور کو، صبحِ بے نور کو
میں نہیں مانتا، میں نہیں جانتا!`,
            contentBody: `A law whose lone lamp glimmers only in the palace of the rich,
Which caters solely to the pleasure of the select few,
Which breeds in the cowardly shadow of every compromise—
Such an unjust order, such a dawn bereft of light:
I refuse to accept, I refuse to acknowledge!`,
          },
        ],
      },
    ],
  },
  {
    id: 'bahadur-shah-zafar',
    name: 'Bahadur Shah Zafar',
    nameUrdu: 'بہادر شاہ ظفر',
    dates: '1775 – 1862',
    location: 'Delhi / Rangoon',
    era: 'classical',
    roleOrSubtitle: 'The Last Mughal Emperor & Melancholic Poet',
    introduction: 'The tragic final sovereign of Delhi who poured his exile and longing for his homeland into heartbreaking ghazals in Burma.',
    introductionUrdu: 'آخری مغل تاجدار جن کی شاعری میں زوالِ دہلی اور جلاوطنی کا درد دل دہلا دینے والے انداز میں ملتا ہے۔',
    counts: { sher: 140, ghazal: 80, ebook: 3, theme: 8 },
    categories: [
      {
        id: 'zafar-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '80 entries',
        count: 80,
        description: 'Exile laments from Rangoon and memories of the Red Fort.',
        tone: 'amber',
        items: [
          {
            id: 'bsz-g-1',
            title: 'Lagta Nahi Hai Dil Mera Ujde Dayar Mein',
            titleUrdu: 'لگتا نہیں ہے دل مرا اجڑے دیار میں',
            category: 'Poetry',
            subcategory: 'Kulliyat-e-Zafar',
            author: 'Bahadur Shah Zafar',
            poetName: 'بہادر شاہ ظفر',
            description: 'Immortal elegy of exile from Rangoon.',
            tags: ['Exile', 'Delhi'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `لگتا نہیں ہے دل مرا اجڑے دیار میں
کس کی بنی ہے عالمِ ناپائیدار میں

کتنا ہے بد نصیب ظفرؔ دفن کے لیے
دو گز زمین بھی نہ ملی کوئے یار میں!`,
            contentBody: `My desolate heart finds no solace in this ruined land;
Who has ever achieved lasting contentment in this transient realm?

How unfortunate is Zafar, that even for his final rest,
He could not secure two yards of earth in the soil of his beloved home!`,
          },
        ],
      },
    ],
  },
  {
    id: 'momin-khan-momin',
    name: 'Momin Khan Momin',
    nameUrdu: 'مومن خان مومن',
    dates: '1800 – 1851',
    location: 'Delhi',
    era: 'classical',
    roleOrSubtitle: 'Master of Subtle Romance & Astrological Insight',
    introduction: 'Classical contemporary of Ghalib famed for sublime romantic intimacy and musical modesty.',
    introductionUrdu: 'غالب کے عظیم ہم عصر جن کے ایک شعر پر غالب نے اپنا پورا دیوان نچھاور کرنے کی تمنا ظاہر کی تھی۔',
    counts: { sher: 110, ghazal: 70, ebook: 2, theme: 6 },
    categories: [
      {
        id: 'momin-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '70 entries',
        count: 70,
        description: 'Exquisite verses on fidelity and silent companionship.',
        tone: 'amber',
        items: [
          {
            id: 'mkm-g-1',
            title: 'Tum Mere Paas Hote Ho Gooya',
            titleUrdu: 'تم مرے پاس ہوتے ہو گویا جب کوئی دوسرا نہیں ہوتا',
            category: 'Poetry',
            subcategory: 'Diwan-e-Momin',
            author: 'Momin Khan Momin',
            poetName: 'مومن خان مومن',
            description: 'The couplet Ghalib prized above all his own works.',
            tags: ['Love', 'Famous'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `تم مرے پاس ہوتے ہو گویا
جب کوئی دوسرا نہیں ہوتا!`,
            contentBody: `It feels as though you are tenderly near me,
Precisely when no other living soul is around!`,
          },
        ],
      },
    ],
  },
  {
    id: 'nasir-kazmi',
    name: 'Nasir Kazmi',
    nameUrdu: 'ناصر کاظمی',
    dates: '1925 – 1972',
    location: 'Ambala / Lahore',
    era: 'modern',
    roleOrSubtitle: 'The Melodious Singer of Twilight & Nostalgia',
    introduction: 'Post-partition master of short meter, autumn melancholies, nocturnal streets, and gentle musical pathos.',
    introductionUrdu: 'جدید غزل کو میر تقی میر کا دردمند لہجہ اور چھوٹی بحروں کی دلفریب موسیقی دینے والے عظیم شاعر۔',
    counts: { sher: 90, ghazal: 65, ebook: 4, theme: 10 },
    categories: [
      {
        id: 'nasir-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '65 entries',
        count: 65,
        description: 'Barg-e-Nai, Deewan, and Pehli Barish.',
        tone: 'amber',
        items: [
          {
            id: 'nk-g-1',
            title: 'Dil Mein Ek Lehr Si Uthi Hai Abhi',
            titleUrdu: 'دل میں اک لہر سی اٹھی ہے ابھی',
            category: 'Poetry',
            subcategory: 'Deewan',
            author: 'Nasir Kazmi',
            poetName: 'ناصر کاظمی',
            description: 'Sudden surge of memory in the quiet of evening.',
            tags: ['Memory'],
            gradient: 'from-amber-700 to-stone-900',
            contentBodyUrdu: `دل میں اک لہر سی اٹھی ہے ابھی
کوئی تازہ ہوا چلی ہے ابھی

شور برپا ہے خانۂ دل میں
کوئی دیوار سی گری ہے ابھی!`,
            contentBody: `A sudden ripple has stirred within my heart just now;
A fresh, nostalgic breeze has drifted past just now.

A deafening tremor echoes inside the chamber of the heart;
It feels as though an ancient wall collapsed just now!`,
          },
        ],
      },
    ],
  },
  {
    id: 'sahir-ludhianvi',
    name: 'Sahir Ludhianvi',
    nameUrdu: 'ساحر لدھیانوی',
    dates: '1921 – 1980',
    location: 'Ludhiana / Mumbai',
    era: 'progressive',
    roleOrSubtitle: 'Poet of Humanity, Romance & Progressive Cinema',
    introduction: 'Visionary poet of Talkhiyan and Indian cinema whose verses challenged war, exploitation, and hypocritical monuments.',
    introductionUrdu: 'تلخیاں کے خالق اور اردو کے انقلابی نغمہ نگار جن کے قلم نے تاج محل سے لے کر امنِ عالم تک پر انمٹ کلام لکھا۔',
    counts: { sher: 85, ghazal: 55, nazm: 60, ebook: 4, theme: 14 },
    categories: [
      {
        id: 'sahir-nazm',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'نظمیں',
        countLabel: '60 entries',
        count: 60,
        description: 'Taj Mahal, Parchhaiyan, and anti-war epics.',
        tone: 'emerald',
        items: [
          {
            id: 'sl-n-1',
            title: 'Taj Mahal (Ek Shahenshah Ne Daulat Ka Sahara Le Kar)',
            titleUrdu: 'تاج محل — اک شہنشاہ نے دولت کا سہارا لے کر',
            category: 'Poetry',
            subcategory: 'Talkhiyan',
            author: 'Sahir Ludhianvi',
            poetName: 'ساحر لدھیانوی',
            description: 'Famous critique of imperial opulence mocking poor lovers.',
            tags: ['Taj Mahal', 'Progressive'],
            gradient: 'from-emerald-700 to-stone-900',
            contentBodyUrdu: `اک شہنشاہ نے دولت کا سہارا لے کر
ہم غریبوں کی محبت کا اڑایا ہے مذاق!

میری محبوب! کہیں اور ملا کر مجھ سے!`,
            contentBody: `An emperor, taking pride in his imperial hoard,
Has made a mocking spectacle of poor lovers' hearts!

My beloved, let us meet somewhere far away from here!`,
          },
        ],
      },
    ],
  },
  {
    id: 'ibrahim-zauq',
    name: 'Sheikh Muhammad Ibrahim Zauq',
    nameUrdu: 'شیخ محمد ابراہیم ذوق',
    dates: '1789 – 1854',
    location: 'Delhi',
    era: 'classical',
    roleOrSubtitle: 'Ustad of Bahadur Shah Zafar • Classical Delhi Master',
    introduction: 'Poet laureate of the last Mughal court famed for crisp idiomatic mastery, musical fluency, and philosophical detachment from Delhi.',
    introductionUrdu: 'دربارِ مغلیہ کے ملک الشعرا اور بہادر شاہ ظفر کے استاد، جو محاورے اور زبان دانی کے بے تاج بادشاہ کہلائے۔',
    counts: { sher: 2, ghazal: 2 },
    categories: [
      {
        id: 'zauq-ghazals',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '2 ghazals',
        count: 2,
        description: 'Classical Delhi ghazals showcasing elegance and spoken warmth.',
        tone: 'amber',
        items: [
          {
            id: 'iz-g-1',
            title: 'Layi Hayat Aaye Qaza Le Chali Chale',
            titleUrdu: 'لائی حیات آئے قضا لے چلی چلے',
            category: 'Poetry',
            subcategory: 'Diwan-e-Zauq',
            author: 'Sheikh Muhammad Ibrahim Zauq',
            poetName: 'شیخ محمد ابراہیم ذوق',
            description: 'Timeless reflection on mortality and the fleeting road of life.',
            tags: ['Classical', 'Delhi', 'Philosophy'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `لائی حیات آئے قضا لے چلی چلے
اپنی خوشی نہ آئے نہ اپنی خوشی چلے

بہتر تو ہے یہی کہ نہ دنیا سے دل لگے
پر کیا کریں جو کام نہ بے دل لگی چلے

ہو عمرِ خضر بھی تو کہیں گے بوقتِ مرگ
ہم کیا رہے یہاں ابھی آئے ابھی چلے`,
            contentBody: `Life brought us in, so we arrived; death leads us out, so we depart;
Neither did we come by our own will, nor do we leave by our own will.

Better indeed it were if the heart never grew attached to this world;
Yet what can one do, when no work moves forward without affection?

Even were a life as long as Khidr's granted, at the hour of death one would sigh:
"How brief our stay was here—we had just arrived, and now we depart."`,
          },
          {
            id: 'iz-g-2',
            title: 'In Dinon Garche Dakan Mein Hai Badi Qadr-e-Sukhan',
            titleUrdu: 'ان دنوں گرچہ دکن میں ہے بڑی قدرِ سخن',
            category: 'Poetry',
            subcategory: 'Diwan-e-Zauq',
            author: 'Sheikh Muhammad Ibrahim Zauq',
            poetName: 'شیخ محمد ابراہیم ذوق',
            description: 'Beloved tribute to the streets and literary soul of old Delhi.',
            tags: ['Delhi', 'Homeland', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ان دنوں گرچہ دکن میں ہے بڑی قدرِ سخن
کون جائے ذوقؔ پر دلی کی گلیاں چھوڑ کر`,
            contentBody: `Though nowadays the Deccan holds high esteem for the craft of verse,
Yet who, O Zauq, could ever leave behind the cherished lanes of Delhi?`,
          },
        ],
      },
      {
        id: 'zauq-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Celebrated single couplets of Zauq.',
        tone: 'rose',
        items: [
          {
            id: 'iz-s-1',
            title: 'Waqt-e-Piri Shabab Ki Baatein',
            titleUrdu: 'وقتِ پیری شباب کی باتیں',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Sheikh Muhammad Ibrahim Zauq',
            poetName: 'شیخ محمد ابراہیم ذوق',
            description: 'Poignant couplet on aging and fading memories of youth.',
            tags: ['Wisdom', 'Youth'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `وقتِ پیری شباب کی باتیں
ایسی ہیں جیسے خواب کی باتیں`,
            contentBody: `In the season of old age, tales of bygone youth
Seem no more real than echoes recalled from a fleeting dream.`,
          },
          {
            id: 'iz-s-2',
            title: 'Aey Zauq Takalluf Mein Hai Takleef Sarasar',
            titleUrdu: 'اے ذوقؔ تکلف میں ہے تکلیف سراسر',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Sheikh Muhammad Ibrahim Zauq',
            poetName: 'شیخ محمد ابراہیم ذوق',
            description: 'Famous maxim celebrating simplicity and ease.',
            tags: ['Simplicity', 'Couplet'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `اے ذوقؔ تکلف میں ہے تکلیف سراسر
آرام سے ہے وہ جو تکلف نہیں کرتا`,
            contentBody: `O Zauq, endless formality breeds nothing but quiet strain;
Truly at ease is the soul that lives without pretense.`,
          },
        ],
      },
    ],
  },
  {
    id: 'altaf-hussain-hali',
    name: 'Maulana Altaf Hussain Hali',
    nameUrdu: 'مولانا الطاف حسین حالی',
    dates: '1837 – 1914',
    location: 'Panipat / Delhi',
    era: 'classical',
    roleOrSubtitle: 'Pioneer of Modern Urdu Nazm & Reformist Verse',
    introduction: 'Disciple of Ghalib and author of Musaddas-e-Hali who guided Urdu literature toward social awakening, honesty, and moral purpose.',
    introductionUrdu: 'غالب کے شاگرد اور مسدسِ حالی کے خالق جنہوں نے اردو نظم کو اصلاح، اخلاق اور سادگی کی نئی راہ دکھائی۔',
    counts: { nazm: 2, sher: 1, ebook: 1 },
    categories: [
      {
        id: 'hali-nazms',
        key: 'poems',
        title: 'POEMS / NAZMAN',
        titleUrdu: 'نظمیں',
        countLabel: '2 nazms',
        count: 2,
        description: 'Classic moral and awakening poems from Hali.',
        tone: 'emerald',
        items: [
          {
            id: 'ahh-n-1',
            title: 'Barkha Rut (The Rainy Season)',
            titleUrdu: 'برکھا رُت',
            category: 'Poetry',
            subcategory: 'Nazm',
            author: 'Maulana Altaf Hussain Hali',
            poetName: 'مولانا الطاف حسین حالی',
            description: 'Celebrated nature poem welcoming monsoon relief over parched plains.',
            tags: ['Nature', 'Monsoon', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہے وقتِ برکھا کی اب آمد آمد
ہواؤں میں ہے ٹھنڈک، چہک رہے ہیں پرندے

خشک تھی جو زمین اب تک، ہوئی شاداب
جھومے ہیں درخت، نکھرے ہیں ہر اک باغ کے آب`,
            contentBody: `Now draws near the blessed arrival of the monsoon season;
Coolness fills the breeze and songbirds brighten every bough.

The earth that lay parched until now awakens in lush green;
Trees sway in joy and fresh radiance washes over every garden.`,
          },
          {
            id: 'ahh-n-2',
            title: 'Musaddas-e-Hali (Opening Stanza)',
            titleUrdu: 'مسدسِ حالی — مدّ و جزرِ اسلام',
            category: 'Poetry',
            subcategory: 'Musaddas',
            author: 'Maulana Altaf Hussain Hali',
            poetName: 'مولانا الطاف حسین حالی',
            description: 'Historic stanza reflecting on rise, renewal, and collective conscience.',
            tags: ['Awakening', 'History'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `کوئی دیکھے اس قوم کا حال جا کر
وہ تنہائی و بے کسی کی ہے تصویر

جہاں علم و حکمت کے روشن تھے مینار
وہاں آج خوابیدہ ہے ہر اک تدبیر`,
            contentBody: `Let one look upon the state of a once-bright community,
Now cast as a quiet portrait of solitude and longing.

Where towering beacons of knowledge and wisdom once shone clear,
Every bold resolve now slumbers, awaiting a new dawn.`,
          },
        ],
      },
      {
        id: 'hali-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '1 sher',
        count: 1,
        description: 'Well-known couplet on learning and humility.',
        tone: 'rose',
        items: [
          {
            id: 'ahh-s-1',
            title: 'Hai Justuju Ke Khub Se Hai Khubtar Kahan',
            titleUrdu: 'ہے جستجو کہ خوب سے ہے خوب تر کہاں',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Maulana Altaf Hussain Hali',
            poetName: 'مولانا الطاف حسین حالی',
            description: 'Iconic couplet on relentless pursuit of excellence.',
            tags: ['Motivation', 'Wisdom'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہے جستجو کہ خوب سے ہے خوب تر کہاں
اب دیکھیے ٹھہرتی ہے جا کر نظر کہاں`,
            contentBody: `Forever the quest asks: where lies what is finer than the fine?
Now wait and see where the searching gaze at last comes to rest.`,
          },
        ],
      },
      {
        id: 'hali-books',
        key: 'books',
        title: 'BOOKS & COLLECTIONS',
        titleUrdu: 'کتب و تصانیف',
        countLabel: '1 book',
        count: 1,
        description: 'Landmark critical and poetic works of Hali.',
        tone: 'purple',
        items: [
          {
            id: 'ahh-b-1',
            title: 'Muqaddama-e-Sher-o-Shairi (1893)',
            titleUrdu: 'مقدمہ شعر و شاعری',
            category: 'Poetry',
            subcategory: 'Books',
            author: 'Maulana Altaf Hussain Hali',
            poetName: 'مولانا الطاف حسین حالی',
            description: 'Foundational treatise of modern Urdu literary criticism.',
            tags: ['Criticism', 'Classic'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `مقدمہ شعر و شاعری اردو تنقید کی پہلی باقاعدہ کتاب ہے جس نے سادگی، جوش اور اصلیت کو اعلیٰ شاعری کے بنیادی ستون قرار دیا۔`,
            contentBody: `Muqaddama-e-Sher-o-Shairi is the pioneering work of modern Urdu literary criticism, defining simplicity, sincerity, and passion as the three pillars of enduring poetry.`,
          },
        ],
      },
    ],
  },
  {
    id: 'akbar-allahabadi',
    name: 'Akbar Allahabadi',
    nameUrdu: 'اکبر الٰہ آبادی',
    dates: '1846 – 1921',
    location: 'Allahabad',
    era: 'classical',
    roleOrSubtitle: 'Master of Satire, Wit & Cultural Commentary',
    introduction: 'Beloved satirist who defended cultural dignity with razor-sharp humor, unforgettable punchlines, and memorable ghazal couplets.',
    introductionUrdu: 'طنز و مزاح کے امام جن کے شگفتہ اشعار میں تہذیبی بصیرت اور بے ساختہ مسکراہٹ ایک ساتھ ملتی ہے۔',
    counts: { ghazal: 1, sher: 2 },
    categories: [
      {
        id: 'akbar-ghazal',
        key: 'poetry',
        title: 'POETRY & GHAZALS',
        titleUrdu: 'غزلیات',
        countLabel: '1 ghazal',
        count: 1,
        description: 'Classic lyrical verse written with poise and grace.',
        tone: 'amber',
        items: [
          {
            id: 'aa-g-1',
            title: 'Hum Kya Kahein Ahbab Kya Kaar-e-Numayan Kar Gaye',
            titleUrdu: 'ہم کیا کہیں احباب کیا کارِ نمایاں کر گئے',
            category: 'Poetry',
            subcategory: 'Kulliyat-e-Akbar',
            author: 'Akbar Allahabadi',
            poetName: 'اکبر الٰہ آبادی',
            description: 'Classic clean, witty satire about rushing through degrees and jobs without reflection.',
            tags: ['Humor & Wit', 'Wisdom & Life', 'Kids & Fun'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہم کیا کہیں احباب کیا کارِ نمایاں کر گئے
بی اے ہوئے، نوکر ہوئے، پینشن ملی، پھر مر گئے

علم سے حاصل اگر کردار اور حکمت نہ ہو
پھر کتابیں ڈھو کے چلنے سے بھلا کیا فائدہ`,
            contentBody: `What can I say of the grand feats my dear friends achieved?
They got a degree, took a desk job, drew a pension—and left the world!

If learning does not cultivate wisdom and noble character,
What joy is there in merely carrying heavy books all day?`,
          },
        ],
      },
      {
        id: 'akbar-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Clean humorous and reflective couplets.',
        tone: 'rose',
        items: [
          {
            id: 'aa-s-1',
            title: 'Hum Aah Bhi Karte Hain To Ho Jaate Hain Badnam',
            titleUrdu: 'ہم آہ بھی کرتے ہیں تو ہو جاتے ہیں بدنام',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Akbar Allahabadi',
            poetName: 'اکبر الٰہ آبادی',
            description: 'Iconic couplet on double standards and silent endurance.',
            tags: ['Humor & Wit', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہم آہ بھی کرتے ہیں تو ہو جاتے ہیں بدنام
وہ قتل بھی کرتے ہیں تو چرچا نہیں ہوتا`,
            contentBody: `If we merely heave a quiet sigh, our name is tarnished at once;
While even when they strike a harsh blow, not a whisper is raised.`,
          },
          {
            id: 'aa-s-2',
            title: 'Tifl Mein Bu Aaye Kya Maan Baap Ke Atwar Ki',
            titleUrdu: 'طفل میں بو آئے کیا ماں باپ کے اطوار کی',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Akbar Allahabadi',
            poetName: 'اکبر الٰہ آبادی',
            description: 'Classic couplet reminding elders that children absorb kindness and habits from home.',
            tags: ['Kids & Fun', 'Honesty & Kindness', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `طفل میں بو آئے کیا ماں باپ کے اطوار کی
دودھ تو ڈبے کا ہے، تعلیم ہے سرکار کی`,
            contentBody: `How can a child carry the warm grace of parents' ways,
When even simple care at home gets left to routines and books alone?`,
          },
        ],
      },
    ],
  },
  {
    id: 'ismail-meeruthi',
    name: 'Maulana Ismail Meeruthi',
    nameUrdu: 'مولانا اسماعیل میرٹھی',
    dates: '1844 – 1917',
    location: 'Meerut',
    era: 'classical',
    roleOrSubtitle: 'Classic Master of Urdu Children’s & Nature Poems',
    introduction: 'The most beloved Urdu children’s poet, remembered across generations for joyful poems about morning, rain, stars, animals, honesty, and gratitude.',
    introductionUrdu: 'بچوں کے سب سے محبوب اردو شاعر جن کی صبح، برسات، رات، جانوروں اور اخلاق پر لکھی نظمیں ہر نسل کا سرمایہ ہیں۔',
    counts: { nazm: 4 },
    categories: [
      {
        id: 'im-nazms',
        key: 'poems',
        title: 'KIDS & NATURE POEMS',
        titleUrdu: 'بچوں اور فطرت کی نظمیں',
        countLabel: '4 nazms',
        count: 4,
        description: 'Fun, easy-to-read classical Urdu poems perfect for kids and families.',
        tone: 'emerald',
        items: [
          {
            id: 'im-n-1',
            title: 'Subah Ki Aamad (Morning Joy)',
            titleUrdu: 'صبح کی آمد',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Bright morning poem inviting kids to rise early with gratitude and joy.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Hamd & Gratitude'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `خوشی کی خبر لائی صبحِ بہار
اٹھو سونے والو! ہوا دن نکھار

پرندوں نے گائے خوشی کے ترانے
چمن میں کھلے پھول رنگیں سہانے

ٹھنڈی ہوا چل رہی ہے رواں
خدا کے کرم کا ہے ہر سو سماں`,
            contentBody: `Bright morning brings news of gladness and cheer;
Arise, gentle sleepers—the fresh day is here!

The songbirds are singing their chorus of light,
And colorful flowers bloom fresh in the bright.

A cool breeze is flowing across hill and plain;
The mercy of God shines on forest and lane.`,
          },
          {
            id: 'im-n-2',
            title: 'Barsat (The Monsoon Rain)',
            titleUrdu: 'برسات کی بہار',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Playful poem celebrating dark clouds, raindrops, and fresh green trees.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `گھٹا کالی کالی اُٹھی آسماں پر
برسنے لگا مینہ ہر اک مکاں پر

ہوئے سبز جنگل، کھلے پھول سارے
نہا کر درخت اور بھی ہیں پیارے

بچے خوشی سے لگے ہیں نہانے
برسات آئی ہے رونق بڑھانے`,
            contentBody: `Dark velvet clouds rose across the wide sky,
And raindrops poured softly on rooftops nearby.

The forests turned emerald, blossoms shone bright,
And washed by the shower, the trees looked delightful.

The children laughed out in the cooling cascade—
The monsoon has come with joy newly made!`,
          },
          {
            id: 'im-n-3',
            title: 'Raat Aur Sitaare (Night & Stars)',
            titleUrdu: 'رات اور ستارے',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Gentle bedtime poem marveling at the moon and glittering stars.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `چمکتے ہیں تارے فلک پر ہزاروں
نکھر آئے شب کے سبھی یہ نظارے

بھلا کون ہے جو انہیں جگمگائے
یہ قدرت کی روشن ہیں ساری نشانیاں`,
            contentBody: `Thousands of stars gleam above in the blue,
Brightening every calm wonder of night.

Who keeps every lantern aglow up so high?
All these are the radiant signs of His might.`,
          },
          {
            id: 'im-n-4',
            title: 'Sachi Baat (The Power of Truth)',
            titleUrdu: 'سچ کی طاقت',
            category: 'Poetry',
            subcategory: 'Moral Rhymes',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Crisp moral rhyme encouraging children to love truthfulness and kindness.',
            tags: ['Kids & Fun', 'Honesty & Kindness', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہمیشہ کہو سچ، نہ بولو دروغ
کہ سچائی سے دل کو ملتا فروغ

جو سچ بولتا ہے وہ نڈر رہے
ہر اک کی نظر میں معزز رہے`,
            contentBody: `Always speak truth and turn falsehood away,
For honesty brightens the heart every day.

The truthful walk fearless, serene, and upright,
Honored and trusted in everyone's sight.`,
          },
          {
            id: 'im-n-5',
            title: 'Hamari Gaye (The Kind Cow)',
            titleUrdu: 'ہماری گائے',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Classic Urdu children’s poem praising gentleness, gratitude, and Allah’s gifts.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Hamd & Gratitude'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `رب کا شکر ادا کر بھائی
جس نے ہماری گائے بنائی

اس مالک کو کیوں نہ پکاریں
جس نے پلائیں دودھ کی دھاریں

گھاس کھاتی ہے سبز ہری بھری
کتنی سادہ اور کتنی بھلی`,
            contentBody: `Give thanks to the Lord, dear brother and friend,
Who created our gentle, useful cow.

How could we forget to praise the One
Who provides us with sweet, nourishing milk?

She grazes quietly on soft green grass—
So peaceful, patient, and kind to all.`,
          },
          {
            id: 'im-n-6',
            title: 'Kachhwa Aur Khargosh (The Tortoise & The Hare)',
            titleUrdu: 'کچھوا اور خرگوش',
            category: 'Poetry',
            subcategory: 'Moral Rhymes',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Fun rhyming version of the classic race showing steady effort beats boasting.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `خرگوش کو اپنی تیزی پہ بڑا ناز تھا
کچھوے کی سست چال پہ وہ ہنستا رہا

دوڑ لگی تو خرگوش رستے میں سو گیا
کچھوا آہستہ چلتا رہا، اور جیت گیا!

جو مستقل مزاجی سے چلتے رہیں
وہی آخر میں اپنی منزل پا لیتے ہیں`,
            contentBody: `The speedy hare was proud of how fast he could run,
And laughed at the tortoise’s slow, steady pace.

When the race began, the hare lay down for a nap;
The tortoise walked calmly—and won the entire race!

Those who keep moving with steady patience
Always reach the bright finish line first.`,
          },
          {
            id: 'im-n-7',
            title: 'Baadal Ki Kahani (Fluffy Clouds)',
            titleUrdu: 'بادلوں کی کہانی',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Playful rhyme watching floating white and grey clouds sail across the sky.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Dreams & Wonder', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `نیلے آسمان پر بادل اُڑتے جائیں
کبھی سفید، کبھی گہرے رنگ میں آئیں

گرمی کی تپش کو ٹھنڈک سے مٹائیں
پھولوں اور کھیتوں کو پانی پلائیں`,
            contentBody: `Across the wide blue sky the fluffy clouds glide by,
Sometimes snowy white, sometimes soft silver grey.

They cool the burning warmth of summer afternoons,
And shower gentle rain on thirsty flowers and fields.`,
          },
          {
            id: 'im-n-8',
            title: 'Sacha Dost (A True Friend)',
            titleUrdu: 'سچا دوست',
            category: 'Poetry',
            subcategory: 'Moral Rhymes',
            author: 'Maulana Ismail Meeruthi',
            poetName: 'مولانا اسماعیل میرٹھی',
            description: 'Warm poem reminding kids to stand by friends with honesty and care.',
            tags: ['Kids & Fun', 'Friendship & Peace', 'Honesty & Kindness'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `سچا دوست وہی ہے جو ہر حال میں ساتھ دے
اچھے راستے کی طرف پیار سے ہاتھ دے

خوشی میں ہنسے، غم میں حوصلہ بڑھائے
نیک دوستی زندگی کو خوبصورت بنائے`,
            contentBody: `A true friend is the one who stands beside you in every season,
Offering a helping hand along the righteous road.

They smile in your joy and lift your heart in worry—
Good friendship makes the whole world brighter.`,
          },
        ],
      },
    ],
  },
  {
    id: 'maulana-rumi',
    name: 'Maulana Jalaluddin Rumi',
    nameUrdu: 'مولانا جلال الدین رومی',
    dates: '1207 – 1273',
    location: 'Balkh / Konya',
    era: 'classical',
    roleOrSubtitle: 'Universal Sage of Gratitude, Kindness & Inner Light',
    introduction: 'Beloved classical Muslim poet whose timeless reflections on gratitude, humility, kindness, and inner peace inspire readers of all ages worldwide.',
    introductionUrdu: 'عالمِ اسلام کے عظیم صوفی شاعر جن کے حکمت بھرے اشعار شکر، عاجزی، محبت، نرمی اور روشنی کا پیغام دیتے ہیں۔',
    counts: { sher: 3 },
    categories: [
      {
        id: 'rumi-wisdom',
        key: 'sher',
        title: 'WISDOM COUPLETS',
        titleUrdu: 'حکمت و بصیرت کے اشعار',
        countLabel: '3 couplets',
        count: 3,
        description: 'Clean, inspiring public-domain verses rendered in Urdu Nastaliq & English.',
        tone: 'amber',
        items: [
          {
            id: 'rm-s-1',
            title: 'You Were Born With Wings',
            titleUrdu: 'تم پرواز کے لیے پیدا ہوئے ہو',
            category: 'Poetry',
            subcategory: 'Wisdom',
            author: 'Maulana Jalaluddin Rumi',
            poetName: 'مولانا جلال الدین رومی',
            description: 'Uplifting reminder for young dreamers to aim high with courage.',
            tags: ['Kids & Fun', 'Motivation & Courage', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `تم گرنے کے لیے نہیں، بلندی کے لیے بنے ہو
تمہارے پاس پروں کا تحفہ ہے، پرواز کرنا سیکھو`,
            contentBody: `You were not born to crawl along the ground;
You were given wings—learn to rise and soar!`,
          },
          {
            id: 'rm-s-2',
            title: 'Let Your Words Be Rain, Not Thunder',
            titleUrdu: 'الفاظ کو بارش بناؤ، گرج نہیں',
            category: 'Poetry',
            subcategory: 'Kindness',
            author: 'Maulana Jalaluddin Rumi',
            poetName: 'مولانا جلال الدین رومی',
            description: 'Gentle rule of speech: kindness helps hearts grow like soft rain.',
            tags: ['Honesty & Kindness', 'Stars & Rain', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `اپنی باتوں کو بلند کرو، آواز کو نہیں
پھول بارش سے کھلتے ہیں، طوفانی گرج سے نہیں`,
            contentBody: `Raise your words, not your voice;
It is gentle rain that grows flowers, not loud thunder.`,
          },
          {
            id: 'rm-s-3',
            title: 'Gratitude Opens Every Door',
            titleUrdu: 'شکرگزاری سے دل روشن ہوتا ہے',
            category: 'Poetry',
            subcategory: 'Gratitude',
            author: 'Maulana Jalaluddin Rumi',
            poetName: 'مولانا جلال الدین رومی',
            description: 'Joyful reminder to notice everyday blessings.',
            tags: ['Hamd & Gratitude', 'Wisdom & Life', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `شکر کا لباس پہن لو، دل کی وادی کھل اٹھے گی
صبر اور رحمت سے ہر راہ روشن ہو جائے گی`,
            contentBody: `Wear gratitude like a cloak, and your heart will bloom like spring;
With patience and mercy, every path grows luminous.`,
          },
          {
            id: 'rm-s-4',
            title: 'One Candle Lights a Thousand',
            titleUrdu: 'ایک چراغ سے ہزار چراغ روشن ہوتے ہیں',
            category: 'Poetry',
            subcategory: 'Friendship',
            author: 'Maulana Jalaluddin Rumi',
            poetName: 'مولانا جلال الدین رومی',
            description: 'Timeless image of sharing knowledge, smiles, and kindness generously.',
            tags: ['Kids & Fun', 'Honesty & Kindness', 'Friendship & Peace', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہزاروں چراغ ایک ہی شمع سے روشن کیے جا سکتے ہیں
اور اس پہلی شمع کی روشنی ذرا بھی کم نہیں ہوتی`,
            contentBody: `A thousand candles may be lit from one single flame,
And the brightness of that first candle never grows dim.`,
          },
          {
            id: 'rm-s-5',
            title: 'Be a Lantern in the Dark',
            titleUrdu: 'دوسروں کے لیے چراغ بنو',
            category: 'Poetry',
            subcategory: 'Kindness',
            author: 'Maulana Jalaluddin Rumi',
            poetName: 'مولانا جلال الدین رومی',
            description: 'Encouraging couplet about spreading warmth, peace, and quiet goodness.',
            tags: ['Hamd & Gratitude', 'Honesty & Kindness', 'Friendship & Peace', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `جہاں بھی جاؤ امن اور رحمت کا پیغام بنو
چراغ بنو، کشتی بنو، یا کسی مسافر کا سہارا بنو`,
            contentBody: `Wherever you go, carry peace and gentle mercy;
Be a lamp, a sturdy boat, or a kind ladder for a friend in need.`,
          },
        ],
      },
    ],
  },
  {
    id: 'khwaja-mir-dard',
    name: 'Khwaja Mir Dard',
    nameUrdu: 'خواجہ میر درد',
    dates: '1721 – 1785',
    location: 'Delhi',
    era: 'classical',
    roleOrSubtitle: 'Classical Master of Humility & Gratitude',
    introduction: 'Pioneering Urdu poet of Delhi renowned for crisp, serene verses praising gratitude, humility, and the precious gift of time.',
    introductionUrdu: 'دبستانِ دہلی کے عظیم بزرگ شاعر جن کا کلام سادگی، شکرگزاری، عاجزی اور پاکیزہ فکر سے بھرپور ہے۔',
    counts: { sher: 2 },
    categories: [
      {
        id: 'kmd-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Pure reflective couplets suitable for every reader.',
        tone: 'teal',
        items: [
          {
            id: 'kmd-s-1',
            title: 'Arz-o-Sama Kahan Teri Wusat Ko Pa Sake',
            titleUrdu: 'ارض و سما کہاں تیری وسعت کو پا سکے',
            category: 'Poetry',
            subcategory: 'Hamd',
            author: 'Khwaja Mir Dard',
            poetName: 'خواجہ میر درد',
            description: 'Classic Hamd couplet celebrating the greatness of Allah and humility of the heart.',
            tags: ['Hamd & Gratitude', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ارض و سما کہاں تیری وسعت کو پا سکے
میرا ہی دل ہے وہ کہ جہاں تو سما سکے`,
            contentBody: `Where can earth or sky encompass Your boundless majesty?
Yet a humble, sincere heart is vast enough to hold Your remembrance.`,
          },
          {
            id: 'kmd-s-2',
            title: 'Waqt Ko Na Ganwao',
            titleUrdu: 'اس قدر وقت کو ضائع نہ کرو',
            category: 'Poetry',
            subcategory: 'Wisdom',
            author: 'Khwaja Mir Dard',
            poetName: 'خواجہ میر درد',
            description: 'Timeless reminder to treat every passing breath as a gift.',
            tags: ['Wisdom & Life', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `تہمتیں چند اپنے ذمے دھر چلے
جس لیے آئے تھے سو ہم کر چلے`,
            contentBody: `Carry your duties with patience and grace,
And fulfill the good purpose for which you were sent.`,
          },
        ],
      },
    ],
  },
  {
    id: 'dagh-dehlvi',
    name: 'Dagh Dehlvi',
    nameUrdu: 'داغ دہلوی',
    dates: '1831 – 1905',
    location: 'Delhi / Hyderabad',
    era: 'classical',
    roleOrSubtitle: 'Champion of Sweet & Musical Urdu Language',
    introduction: 'Beloved classical poet famed for crystal-clear Urdu idiom, witty charm, and joyful pride in the beauty of the Urdu language.',
    introductionUrdu: 'اردو زبان کی مٹھاس، صفائی اور روانی کے عظیم شاعر جن کے اشعار پڑھنے میں انتہائی لطف اور تازگی دیتے ہیں۔',
    counts: { sher: 2 },
    categories: [
      {
        id: 'dd-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Fun, crisp Urdu classics celebrating language and wit.',
        tone: 'amber',
        items: [
          {
            id: 'dd-s-1',
            title: 'Urdu Hai Jis Ka Naam',
            titleUrdu: 'اردو ہے جس کا نام ہمیں جانتے ہیں داغؔ',
            category: 'Poetry',
            subcategory: 'Language Pride',
            author: 'Dagh Dehlvi',
            poetName: 'داغ دہلوی',
            description: 'The single most famous tribute to the charm and melody of Urdu.',
            tags: ['Kids & Fun', 'Humor & Wit', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `اردو ہے جس کا نام ہمیں جانتے ہیں داغؔ
سارے جہاں میں دھوم ہماری زباں کی ہے`,
            contentBody: `That sweet tongue called Urdu—we know it well, O Dagh!
Its joyful renown echoes across the entire wide world.`,
          },
          {
            id: 'dd-s-2',
            title: 'Sabaq Yaad Karne Ki Shokhi',
            titleUrdu: 'لطفِ سخن کی تازگی',
            category: 'Poetry',
            subcategory: 'Ashar',
            author: 'Dagh Dehlvi',
            poetName: 'داغ دہلوی',
            description: 'Lighthearted couplet praising grace, calm words, and polite speech.',
            tags: ['Humor & Wit', 'Honesty & Kindness'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `نہ جانا کہ دنیا سے جاتا ہے کوئی
بہت دیر کی مہرباں آتے آتے`,
            contentBody: `Speak kindly while the moment is bright and near;
Good words mean most before the season slips away.`,
          },
        ],
      },
    ],
  },
  {
    id: 'hasrat-mohani',
    name: 'Maulana Hasrat Mohani',
    nameUrdu: 'مولانا حسرت موہانی',
    dates: '1875 – 1951',
    location: 'Mohan / Kanpur',
    era: 'classical',
    roleOrSubtitle: 'Scholar-Poet of Steadfastness & Freedom',
    introduction: 'Courageous freedom fighter and classical master celebrated for simple, principled living and dignified verses of hope and perseverance.',
    introductionUrdu: 'بے باک مجاہدِ آزادی اور سادہ مزاج عالم شاعر جن کے اشعار استقامت، خودداری اور حوصلے کی روشن مثال ہیں۔',
    counts: { sher: 2 },
    categories: [
      {
        id: 'hm-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Clean motivational couplets on patience and resolve.',
        tone: 'sky',
        items: [
          {
            id: 'hm-s-1',
            title: 'Roshan Hai Mera Azm',
            titleUrdu: 'ہے مشقِ سخن جاری، چکی کی مشقت بھی',
            category: 'Poetry',
            subcategory: 'Resolve',
            author: 'Maulana Hasrat Mohani',
            poetName: 'مولانا حسرت موہانی',
            description: 'Famous testament to keeping creativity and hope alive through hard work.',
            tags: ['Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہے مشقِ سخن جاری، چکی کی مشقت بھی
اک طرفہ تماشا ہے حسرتؔ کی طبیعت بھی`,
            contentBody: `Poetry flows right alongside hard, honest toil—
Such a cheerful, unbreakable spirit belongs to Hasrat!`,
          },
          {
            id: 'hm-s-2',
            title: 'Naam-e-Wafa',
            titleUrdu: 'ثابت قدمی کا پیغام',
            category: 'Poetry',
            subcategory: 'Courage',
            author: 'Maulana Hasrat Mohani',
            poetName: 'مولانا حسرت موہانی',
            description: 'Gentle reminder of loyalty and steadfast truth.',
            tags: ['Honesty & Kindness', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `جو دل میں ہو سچائی تو ڈر کیسا زمانے سے
حوصلہ بلند رکھ، ہر مشکل آسان ہو جاتی ہے`,
            contentBody: `When truth fills the heart, what fear remains of the world?
Keep courage high, and every steep hill turns smooth.`,
          },
        ],
      },
    ],
  },
  {
    id: 'nazeer-akbarabadi',
    name: 'Nazeer Akbarabadi',
    nameUrdu: 'نظیر اکبر آبادی',
    dates: '1735 – 1830',
    location: 'Agra',
    era: 'classical',
    roleOrSubtitle: 'The Cheerful People’s Poet of Seasons & Everyday Life',
    introduction: 'Warm, lively poet who celebrated everyday joys—monsoon showers, kites, gardens, fairness, and kind humanity—in vivid musical Urdu.',
    introductionUrdu: 'عوامی شاعر جنہوں نے برسات، بہار، صحت، تندرستی اور انسان دوستی جیسے موضوعات کو بے حد دلکش اور سادہ انداز میں بیان کیا۔',
    counts: { nazm: 2 },
    categories: [
      {
        id: 'na-nazms',
        key: 'poems',
        title: 'SEASONS & JOYFUL POEMS',
        titleUrdu: 'موسم اور خوشی کی نظمیں',
        countLabel: '2 nazms',
        count: 2,
        description: 'Pure universal poems celebrating rain, health, and cheerfulness.',
        tone: 'emerald',
        items: [
          {
            id: 'na-n-1',
            title: 'Barsat Ki Baharein (Selected Clean Stanza)',
            titleUrdu: 'برسات کی بہاریں',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'Nazeer Akbarabadi',
            poetName: 'نظیر اکبر آبادی',
            description: 'Joyful celebration of raindrops turning the entire landscape bright green.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہیں اس ہوا میں کیا کیا برسات کی بہاریں
سبزوں کی لہلہاہٹ باغات کی بہاریں

بوندوں کی جھم جھماہٹ قطرات کی بہاریں
ہر بات کے تماشے ہر گھات کی بہاریں

کیا کیا مچی ہیں یارو برسات کی بہاریں`,
            contentBody: `What wonders ride upon this breeze—the glories of the rain!
The swaying emerald meadows, the blossoms of the lane!

The shimmering, dancing droplets falling clear and bright,
New sights on every corner filled with fresh delight—

Oh friends, what radiant joy awakens with the rain!`,
          },
          {
            id: 'na-n-2',
            title: 'Aadmi Nama (Kindness & Humanity Stanza)',
            titleUrdu: 'آدمی نامہ — انسانیت کا پیغام',
            category: 'Poetry',
            subcategory: 'Humanity',
            author: 'Nazeer Akbarabadi',
            poetName: 'نظیر اکبر آبادی',
            description: 'Memorable verse reminding everyone that true honor lies in goodness and kindness.',
            tags: ['Honesty & Kindness', 'Wisdom & Life', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `دنیا میں بادشاہ ہے سو ہے وہ بھی آدمی
اور مفلس و گدا ہے سو ہے وہ بھی آدمی

اچھا بھی آدمی ہی کہلاتا ہے اے نظیرؔ
اور سب میں جو برا ہے سو ہے وہ بھی آدمی`,
            contentBody: `The king who rules a realm is human, just like you;
The humble traveler in need is human, just like you.

It is the noble soul who earns the praise of good, Nazeer;
Our character alone shapes what we truly become.`,
          },
          {
            id: 'na-n-3',
            title: 'Tandurusti (Good Health & Cheer)',
            titleUrdu: 'تندرستی اور خوشی کی قدر',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Nazeer Akbarabadi',
            poetName: 'نظیر اکبر آبادی',
            description: 'Playful cheerful verse celebrating good health, fresh air, and bright energy.',
            tags: ['Kids & Fun', 'Humor & Wit', 'Hamd & Gratitude', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `جس شخص کو حاصل ہے صحت و آرام کی دولت
وہی دنیا میں سب سے بڑا خوش نصیب ہے

تازہ ہوا، سادہ غذا اور ہنس مکھ مزاج
یہی سب سے پیارا اور بہترین علاج ہے`,
            contentBody: `Whoever enjoys the blessing of good health and peace
Holds the greatest treasure in the entire world.

Fresh air, simple food, and a cheerful smiling heart—
That is the sweetest recipe for every bright day!`,
          },
        ],
      },
    ],
  },
  {
    id: 'sheikh-saadi',
    name: 'Sheikh Saadi Shirazi',
    nameUrdu: 'شیخ سعدی شیرازی',
    dates: '1210 – 1291',
    location: 'Shiraz',
    era: 'classical',
    roleOrSubtitle: 'Classic Moral Teacher • Author of Gulistan & Bostan',
    introduction: 'One of the most revered classical Muslim storytellers and poets whose gentle verses on mercy, honesty, friendship, and gratitude have shaped young hearts for centuries.',
    introductionUrdu: 'گلستان و بوستان کے مصنف اور عظیم مسلم معلم اخلاق جن کے سبق آموز اشعار صدیاں گزرنے کے بعد بھی دلوں کو منور کر رہے ہیں۔',
    counts: { nazm: 3 },
    categories: [
      {
        id: 'saadi-wisdom',
        key: 'poems',
        title: 'MORAL & WISDOM VERSE',
        titleUrdu: 'اخلاق اور حکمت کا کلام',
        countLabel: '3 poems',
        count: 3,
        description: 'Classic public-domain moral poetry translated gracefully into Urdu & English.',
        tone: 'teal',
        items: [
          {
            id: 'ss-p-1',
            title: 'Bani Adam (Humanity Is One Family)',
            titleUrdu: 'بنی آدم — انسانیت ایک جسم کی مانند ہے',
            category: 'Poetry',
            subcategory: 'Gulistan',
            author: 'Sheikh Saadi Shirazi',
            poetName: 'شیخ سعدی شیرازی',
            description: 'World-famous classic celebrating empathy, brotherhood, and caring for others.',
            tags: ['Friendship & Peace', 'Honesty & Kindness', 'Wisdom & Life', 'Kids & Fun'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `تمام انسان ایک ہی جسم کے اعضا کی مانند ہیں
کیونکہ سب کی تخلیق ایک ہی جوہر سے ہوئی ہے

جب زمانے کا درد کسی ایک عضو کو تکلیف دیتا ہے
تو جسم کے باقی حصے بھی بے چین ہو جاتے ہیں`,
            contentBody: `All human beings are limbs of one single body,
Created together from the very same noble essence.

When time brings sorrow to even one single limb,
The rest of the body cannot remain calm and untouched.`,
          },
          {
            id: 'ss-p-2',
            title: 'Kareema (Praising Allah’s Mercy & Gratitude)',
            titleUrdu: 'کریما — رحمت اور شکرگزاری کی دعا',
            category: 'Poetry',
            subcategory: 'Karima',
            author: 'Sheikh Saadi Shirazi',
            poetName: 'شیخ سعدی شیرازی',
            description: 'Beloved classical prayer teaching children gratitude and seeking Allah’s mercy.',
            tags: ['Hamd & Gratitude', 'Kids & Fun', 'Honesty & Kindness'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `اے مہربان رب! اپنی رحمت سے ہم پر نظر فرما
تو ہی ہر حال میں ہمارا کارساز اور نگہبان ہے

تیرا نام لینے سے دل کو سکون ملتا ہے
ہر نعمت پر تیرا شکر ادا کرنا ہمارا فرض ہے`,
            contentBody: `O Most Generous Lord, look upon us with Your mercy;
You alone are our Helper and Guardian in every moment.

Remembrance of Your name fills the heart with calm,
And gratitude for every blessing is our sweetest duty.`,
          },
          {
            id: 'ss-p-3',
            title: 'Sweet Speech & Truthfulness',
            titleUrdu: 'میٹھی گفتگو اور سچائی',
            category: 'Poetry',
            subcategory: 'Bostan',
            author: 'Sheikh Saadi Shirazi',
            poetName: 'شیخ سعدی شیرازی',
            description: 'Memorable moral verse showing how polite words win hearts effortlessly.',
            tags: ['Honesty & Kindness', 'Kids & Fun', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `نرم گفتگو اور سچائی سے پتھر دل بھی موم ہو جاتے ہیں
عقل مند وہی ہے جو دوسروں کا احترام کرے`,
            contentBody: `Through gentle speech and truth even hard hearts soften;
Truly wise is the one who treats every soul with respect.`,
          },
        ],
      },
    ],
  },
  {
    id: 'muhammad-ali-jauhar',
    name: 'Maulana Muhammad Ali Jauhar',
    nameUrdu: 'مولانا محمد علی جوہر',
    dates: '1878 – 1931',
    location: 'Rampur',
    era: 'classical',
    roleOrSubtitle: 'Courageous Scholar-Poet of Faith & Resolve',
    introduction: 'Inspiring orator, educator, and poet known for fearless dignity, strong gratitude, and uplifting classical couplets.',
    introductionUrdu: 'ممتاز عالم، ادیب اور نڈر شاعر جن کے اشعار ایمان، حوصلے، شکر اور خودداری کا بہترین درس دیتے ہیں۔',
    counts: { sher: 2 },
    categories: [
      {
        id: 'maj-sher',
        key: 'sher',
        title: 'SHER / ASHAR',
        titleUrdu: 'منتخب اشعار',
        countLabel: '2 sher',
        count: 2,
        description: 'Pure motivational and gratitude couplets.',
        tone: 'sky',
        items: [
          {
            id: 'maj-s-1',
            title: 'Koi Chara Na Raha To Yaad Aaye Tu',
            titleUrdu: 'غمِ زمانہ سے دل جب اداس ہوتا ہے',
            category: 'Poetry',
            subcategory: 'Hamd',
            author: 'Maulana Muhammad Ali Jauhar',
            poetName: 'مولانا محمد علی جوہر',
            description: 'Heartfelt couplet on finding calm and hope through gratitude and trust in Allah.',
            tags: ['Hamd & Gratitude', 'Motivation & Courage', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `غمِ زمانہ سے دل جب اداس ہوتا ہے
خدا کا ذکر بہت ہی پُرسکون ہوتا ہے`,
            contentBody: `Whenever the heart grows weary with the worries of the day,
Remembering Allah fills the soul with quiet peace and light.`,
          },
          {
            id: 'maj-s-2',
            title: 'Tund-e-Baad-e-Mukhalif (Courage in Storms)',
            titleUrdu: 'حوصلہ بلند رکھو',
            category: 'Poetry',
            subcategory: 'Resolve',
            author: 'Maulana Muhammad Ali Jauhar',
            poetName: 'مولانا محمد علی جوہر',
            description: 'Crisp inspiring reminder to keep climbing higher even in tough winds.',
            tags: ['Motivation & Courage', 'Dreams & Wonder', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `ہمتِ مرداں مددِ خدا ہے، رکنے کا نہیں نام
چل پڑو عزم کے ساتھ تو آسان ہیں سب کام`,
            contentBody: `Courage earns Divine help—never give up halfway;
Step forward with strong resolve and every path opens up.`,
          },
        ],
      },
    ],
  },
];

// ============================================================================
// PUBLIC-DOMAIN ENGLISH POETRY DIRECTORY (100% BILINGUAL: ENGLISH + URDU)
// Every poem opens inside the app reader with instant Urdu/English/Both switch
// ============================================================================
export const ENGLISH_POETRY_PROFILES: DirectoryProfile[] = [
  {
    id: 'william-shakespeare',
    name: 'William Shakespeare',
    nameUrdu: 'ولیم شیکسپیئر',
    dates: '1564 – 1616',
    location: 'Stratford-upon-Avon, England',
    era: 'classical',
    roleOrSubtitle: 'The Bard of Avon • Master of Sonnets & Drama',
    introduction: 'Public-domain icon of English literature whose timeless sonnets and soliloquies explore enduring love, time, beauty, and the stages of human life.',
    introductionUrdu: 'انگریزی ادب کے عظیم ترین شاعر اور ڈرامہ نگار جن کے سونیٹس اور اشعار محبت، وقت اور انسانی زندگی کی گہری حقیقتیں بیان کرتے ہیں۔',
    counts: { nazm: 3, sher: 1 },
    categories: [
      {
        id: 'ws-sonnets',
        key: 'poems',
        title: 'SONNETS & POEMS',
        titleUrdu: 'سونیٹس اور نظمیں',
        countLabel: '3 poems',
        count: 3,
        description: 'Enduring public-domain sonnets and dramatic monologues with Urdu translations.',
        tone: 'sky',
        items: [
          {
            id: 'ws-p-1',
            title: "Sonnet 18: Shall I Compare Thee to a Summer's Day?",
            titleUrdu: 'سونیٹ ۱۸ — کیا میں تمہیں موسمِ گرما کے دن سے تشبیہ دوں؟',
            category: 'Poetry',
            subcategory: 'Sonnet',
            author: 'William Shakespeare',
            poetName: 'ولیم شیکسپیئر',
            description: 'One of the most celebrated love sonnets in world literature.',
            tags: ['English', 'Sonnet', 'Love', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date:

Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd;
And every fair from fair sometime declines,
By chance, or nature's changing course untrimm'd;

But thy eternal summer shall not fade,
Nor lose possession of that fair thou ow'st;
Nor shall death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st:

So long as men can breathe or eyes can see,
So long lives this, and this gives life to thee.`,
            contentBodyUrdu: `کیا میں تمہیں موسمِ گرما کے کسی حسین دن سے تشبیہ دوں؟
تم اس سے کہیں زیادہ دلکش اور معتدل مزاج ہو:
تیز ہوائیں مئی کی نازک کلیوں کو جھنجھوڑ دیتی ہیں،
اور گرمی کی بہار کی مدت بہت ہی مختصر ہوتی ہے؛

کبھی آسمان کی آنکھ (سورج) حد سے زیادہ تپنے لگتی ہے،
اور اکثر اس کا سنہرا چہرہ بادلوں میں مدہم پڑ جاتا ہے؛
ہر حسن ایک نہ ایک دن اپنے زوال کی طرف بڑھتا ہے،
اتفاق سے یا فطرت کے بدلتے ہوئے دستور کے باعث؛

مگر تمہارا ابدی موسمِ بہار کبھی ماند نہیں پڑے گا،
اور نہ ہی وہ جمال کھوئے گا جو تمہاری پہچان ہے؛
نہ موت یہ فخر کر سکے گی کہ تم اس کے سائے میں کھو گئے،
کیونکہ لافانی اشعار میں تم وقت کے ساتھ ہمیشہ زندہ رہو گے؛

جب تک انسان سانس لیتے رہیں گے اور آنکھیں دیکھتی رہیں گی،
تب تک یہ نظم زندہ رہے گی، اور یہی تمہیں زندگی بخشتی رہے گی۔`,
          },
          {
            id: 'ws-p-2',
            title: 'Sonnet 116: Let Me Not to the Marriage of True Minds',
            titleUrdu: 'سونیٹ ۱۱۶ — سچے دلوں کے رشتے میں رکاوٹ نہیں',
            category: 'Poetry',
            subcategory: 'Sonnet',
            author: 'William Shakespeare',
            poetName: 'ولیم شیکسپیئر',
            description: 'A steadfast tribute to unchanging love that endures every storm.',
            tags: ['English', 'Love', 'Sonnet'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Let me not to the marriage of true minds
Admit impediments. Love is not love
Which alters when it alteration finds,
Or bends with the remover to remove:

O no! it is an ever-fixed mark
That looks on tempests and is never shaken;
It is the star to every wandering bark,
Whose worth's unknown, although his height be taken.`,
            contentBodyUrdu: `مجھے سچے دلوں کے ملن میں کوئی رکاوٹ تسلیم نہ ہو؛
وہ محبت، محبت نہیں جو بدلتے حالات دیکھ کر بدل جائے،
یا کسی چھوڑ جانے والے کے ساتھ اپنا رخ موڑ لے۔

ہرگز نہیں! سچی محبت تو ایک اٹل نشان ہے،
جو طوفانوں کو دیکھتی ہے مگر کبھی لرزتی نہیں؛
یہ ہر بھٹکتی ہوئی کشتی کے لیے رہنما ستارہ ہے،
جس کی بلندی ناپی جا سکتی ہے، مگر اس کا مول بے بہا ہے۔`,
          },
          {
            id: 'ws-p-3',
            title: "All the World's a Stage",
            titleUrdu: 'ساری دنیا ایک سٹیج ہے',
            category: 'Poetry',
            subcategory: 'Monologue',
            author: 'William Shakespeare',
            poetName: 'ولیم شیکسپیئر',
            description: 'From As You Like It — the timeless reflection on the seven ages of life.',
            tags: ['English', 'Life', 'Wisdom'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `All the world's a stage,
And all the men and women merely players;
They have their exits and their entrances,
And one man in his time plays many parts.`,
            contentBodyUrdu: `یہ ساری دنیا محض ایک تماشہ گاہ اور سٹیج ہے،
اور تمام مرد و عورت صرف اس کے اداکار ہیں؛
ان سب کے آنے اور رخصت ہونے کے اوقات مقرر ہیں،
اور ہر انسان اپنے وقت میں کئی کردار ادا کرتا ہے۔`,
          },
        ],
      },
      {
        id: 'ws-quotes',
        key: 'sher',
        title: 'FAMOUS LINES',
        titleUrdu: 'مشہور اشعار و اقوال',
        countLabel: '1 line',
        count: 1,
        description: 'Memorable brief poetic lines.',
        tone: 'rose',
        items: [
          {
            id: 'ws-s-1',
            title: 'To Thine Own Self Be True',
            titleUrdu: 'ہمیشہ اپنے آپ سے سچے رہو',
            category: 'Poetry',
            subcategory: 'Lines',
            author: 'William Shakespeare',
            poetName: 'ولیم شیکسپیئر',
            description: 'Enduring maxim of integrity from Hamlet.',
            tags: ['English', 'Wisdom', 'Truth'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `This above all: to thine own self be true,
And it must follow, as the night the day,
Thou canst not then be false to any man.`,
            contentBodyUrdu: `سب سے بڑھ کر یہ بات یاد رکھو: اپنے آپ سے سچے رہو؛
پھر جس طرح دن کے بعد رات کا آنا طے ہے،
اسی طرح تم کسی دوسرے سے بھی بے وفائی نہیں کر سکو گے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'william-wordsworth',
    name: 'William Wordsworth',
    nameUrdu: 'ولیم ورڈزورتھ',
    dates: '1770 – 1850',
    location: 'Lake District, England',
    era: 'classical',
    roleOrSubtitle: 'Poet of Nature & Romantic Serenity',
    introduction: 'Laureate of the English Romantic movement who discovered quiet spiritual joy in daffodils, valleys, clouds, and humble country melodies.',
    introductionUrdu: 'انگریزی رومانوی تحریک کے عظیم شاعر جنہوں نے نرگس کے پھولوں، وادیوں، بادلوں اور فطرت کی سادگی میں روحانی مسرت تلاش کی۔',
    counts: { nazm: 4 },
    categories: [
      {
        id: 'ww-poems',
        key: 'poems',
        title: 'NATURE POEMS',
        titleUrdu: 'فطرت پر نظمیں',
        countLabel: '4 poems',
        count: 4,
        description: 'Classic public-domain Romantic poems celebrating the living world.',
        tone: 'emerald',
        items: [
          {
            id: 'ww-p-1',
            title: 'I Wandered Lonely as a Cloud (Daffodils)',
            titleUrdu: 'میں بادل کی طرح تنہا آوارہ پھرتا تھا (نرگس کے پھول)',
            category: 'Poetry',
            subcategory: 'Romantic',
            author: 'William Wordsworth',
            poetName: 'ولیم ورڈزورتھ',
            description: 'Beloved lyrical poem inspired by golden daffodils along Ullswater lake.',
            tags: ['English', 'Nature', 'Joy', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.`,
            contentBodyUrdu: `میں اس اکیلے بادل کی طرح آوارہ پھر رہا تھا
جو وادیوں اور پہاڑوں کے اوپر بلند فضا میں تیرتا ہے،
جب اچانک میری نظر سنہرے نرگس کے ایک ہجوم پر پڑی،
جھیل کے کنارے، گھنے درختوں کے سائے تلے،
جو ہلکی ہوا کے جھونکوں میں لہرا اور ناچ رہے تھے۔

ان ستاروں کی مانند جو کہکشاں میں مسلسل چمکتے
اور جھلملاتے رہتے ہیں،
وہ ساحل کے ساتھ ساتھ ایک نہ ختم ہونے والی قطار میں پھیلے تھے؛
ایک ہی نظر میں میں نے دس ہزار پھول دیکھے
جو شوخی و مسرت سے اپنے سر جھوم جھوم کر ہلا رہے تھے۔`,
          },
          {
            id: 'ww-p-2',
            title: 'Lines Written in Early Spring (Opening)',
            titleUrdu: 'ابتدائی بہار میں لکھی گئی سطور',
            category: 'Poetry',
            subcategory: 'Romantic',
            author: 'William Wordsworth',
            poetName: 'ولیم ورڈزورتھ',
            description: 'Gentle meditation contrasting harmony in nature with human restlessness.',
            tags: ['English', 'Nature', 'Spring'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I heard a thousand blended notes,
While in a grove I sate reclined,
In that sweet mood when pleasant thoughts
Bring sad thoughts to the mind.`,
            contentBodyUrdu: `جب میں ایک گھنے جھنڈ میں ٹیک لگا کر بیٹھا تھا
تو مجھے ہزاروں مدہم سروں کی آمیزش سنائی دی،
اس دلکش کیفیت میں جب خوشگوار خیال بھی
دل میں کہیں یکدم ہلکی سی اداسی لے آتے ہیں۔`,
          },
          {
            id: 'ww-p-3',
            title: 'My Heart Leaps Up (The Rainbow)',
            titleUrdu: 'قوسِ قزح دیکھ کر دل خوش ہو جاتا ہے',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'William Wordsworth',
            poetName: 'ولیم ورڈزورتھ',
            description: 'Short, joyful celebration of the wonder a rainbow brings at every age.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Stars & Rain', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `My heart leaps up when I behold
A rainbow in the sky:
So was it when my life began;
So is it now I am a man;
So be it when I shall grow old,
Or let me die!
The Child is father of the Man;
And I could wish my days to be
Bound each to each by natural piety.`,
            contentBodyUrdu: `جب میں آسمان پر قوسِ قزح دیکھتا ہوں
تو میرا دل خوشی سے اچھل پڑتا ہے:
میری زندگی کے آغاز میں بھی یہی کیفیت تھی،
اب بڑا ہو کر بھی یہی جذبہ باقی ہے،
اور دعا ہے کہ بڑھاپے میں بھی یوں ہی رہے!
بچے کی معصومیت ہی بڑے انسان کی اصل پہچان ہے،
کاش میرے تمام دن قدرت کی حیرت اور شکر سے جڑے رہیں۔`,
          },
          {
            id: 'ww-p-4',
            title: 'To the Cuckoo (Opening)',
            titleUrdu: 'کوئل کے نام',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'William Wordsworth',
            poetName: 'ولیم ورڈزورتھ',
            description: 'Cheerful greeting to the joyful spring bird echoing across green valleys.',
            tags: ['Nature & Seasons', 'Animals & Birds', 'Kids & Fun'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `O blithe New-comer! I have heard,
I hear thee and rejoice.
O Cuckoo! shall I call thee Bird,
Or but a wandering Voice?

While I am lying on the grass
Thy twofold shout I hear;
From hill to hill it seems to pass
At once far off, and near.`,
            contentBodyUrdu: `اے بہار کی خوشگوار مہمان! میں نے تیری آواز سنی ہے
اور اسے سن کر میرا دل کھل اٹھتا ہے۔
اے کوئل! کیا میں تجھے صرف ایک پرندہ کہوں،
یا فضا میں گونجتی ہوئی ایک پیاری سی آواز؟

جب میں ہری گھاس پر لیٹا ہوتا ہوں
تو تیری میٹھی کوکو کی صدا سنتا ہوں؛
جو ایک پہاڑی سے دوسری پہاڑی تک پھیل جاتی ہے،
کبھی دور لگتی ہے اور کبھی بالکل پاس!`,
          },
        ],
      },
    ],
  },
  {
    id: 'john-keats',
    name: 'John Keats',
    nameUrdu: 'جان کیٹس',
    dates: '1795 – 1821',
    location: 'London, England',
    era: 'classical',
    roleOrSubtitle: 'Poet of Beauty, Wonder & Eternal Art',
    introduction: 'Lyrical master whose vivid imagery celebrated beauty, truth, quiet stars, and the healing grace of timeless art.',
    introductionUrdu: 'حسن اور صداقت کے لاثانی شاعر جن کی شاعری نے دلکش تخیل، ستاروں کے سکون اور فن کے لافانی حسن کو امر کر دیا۔',
    counts: { nazm: 2 },
    categories: [
      {
        id: 'jk-poems',
        key: 'poems',
        title: 'ODES & POEMS',
        titleUrdu: 'نظمیں اور قصائد',
        countLabel: '2 poems',
        count: 2,
        description: 'Classic public-domain verse celebrating beauty and permanence.',
        tone: 'purple',
        items: [
          {
            id: 'jk-p-1',
            title: 'A Thing of Beauty (from Endymion)',
            titleUrdu: 'حسین شے ہمیشہ کی مسرت ہے',
            category: 'Poetry',
            subcategory: 'Classic',
            author: 'John Keats',
            poetName: 'جان کیٹس',
            description: 'Keats’s celebrated opening lines on the undying comfort of beauty.',
            tags: ['English', 'Beauty', 'Inspirational'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `A thing of beauty is a joy for ever:
Its loveliness increases; it will never
Pass into nothingness; but still will keep
A bower quiet for us, and a sleep
Full of sweet dreams, and health, and quiet breathing.`,
            contentBodyUrdu: `ایک خوبصورت شے ہمیشہ کی مسرت ہوتی ہے:
اس کی دلکشی ہر آن بڑھتی رہتی ہے، اور یہ کبھی بھی
عدم اور فنا کی نذر نہیں ہوتی؛ بلکہ یہ ہمارے لیے
ایک پرسکون سایہ دار ٹھکانہ، اور ایسی نیند محفوظ رکھتی ہے
جو میٹھے خوابوں، صحت اور مطمئن سانسوں سے بھرپور ہو۔`,
          },
          {
            id: 'jk-p-2',
            title: 'Bright Star (Opening Lines)',
            titleUrdu: 'اے روشن ستارے',
            category: 'Poetry',
            subcategory: 'Sonnet',
            author: 'John Keats',
            poetName: 'جان کیٹس',
            description: 'Tender sonnet longing for constancy amidst fleeting mortality.',
            tags: ['English', 'Stars', 'Love'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Bright star, would I were stedfast as thou art—
Not in lone splendour hung aloft the night
And watching, with eternal lids apart,
Like nature's patient, sleepless Eremite.`,
            contentBodyUrdu: `اے روشن ستارے! کاش میں بھی تیری طرح ثابت قدم ہوتا—
رات کے بلند آسمان پر تنہا شان کے ساتھ لٹک کر نہیں،
اور نہ ہی فطرت کے صابر و بیدار درویش کی مانند
اپنی ابدی پلکیں کھولے مسلسل نگہبانی کرتے ہوئے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'william-blake',
    name: 'William Blake',
    nameUrdu: 'ولیم بلیک',
    dates: '1757 – 1827',
    location: 'London, England',
    era: 'classical',
    roleOrSubtitle: 'Mystic Visionary & Painter-Poet',
    introduction: 'Prophetic English poet known for luminous short lyrics exploring innocence, wonder, imagination, and divine symmetry.',
    introductionUrdu: 'انگریزی کے صوفی مزاج اور مصور شاعر جن کے سادہ مگر گہرے اشعار معصومیت، کائنات کی ہم آہنگی اور تخیل کی وسعت بیان کرتے ہیں۔',
    counts: { nazm: 4 },
    categories: [
      {
        id: 'wb-poems',
        key: 'poems',
        title: 'SONGS & POEMS',
        titleUrdu: 'گیت اور نظمیں',
        countLabel: '4 poems',
        count: 4,
        description: 'Classic selections from Songs of Experience and Auguries of Innocence.',
        tone: 'amber',
        items: [
          {
            id: 'wb-p-1',
            title: 'Auguries of Innocence (Opening Stanza)',
            titleUrdu: 'ریت کے ایک ذرّے میں پوری دنیا دیکھنا',
            category: 'Poetry',
            subcategory: 'Mystic',
            author: 'William Blake',
            poetName: 'ولیم بلیک',
            description: 'Famous quatrain uniting infinity with the smallest grain of sand.',
            tags: ['English', 'Wisdom', 'Philosophy'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `To see a World in a Grain of Sand
And a Heaven in a Wild Flower
Hold Infinity in the palm of your hand
And Eternity in an hour.`,
            contentBodyUrdu: `ریت کے ایک ذرے میں پوری دنیا کا مشاہدہ کرنا،
اور ایک جنگلی پھول میں جنت کا جلوہ دیکھ لینا؛
اپنی ہتھیلی پر لامحدودیت کو تھام لینا،
اور ایک ہی لمحے میں ابدیت کو محسوس کر لینا۔`,
          },
          {
            id: 'wb-p-2',
            title: 'The Tyger (Opening Stanzas)',
            titleUrdu: 'شیرِ جنگل (دی ٹائیگر)',
            category: 'Poetry',
            subcategory: 'Classic',
            author: 'William Blake',
            poetName: 'ولیم بلیک',
            description: 'Iconic hymn of awe questioning the creator of fierce beauty.',
            tags: ['English', 'Nature', 'Classic'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Tyger Tyger, burning bright,
In the forests of the night;
What immortal hand or eye,
Could frame thy fearful symmetry?`,
            contentBodyUrdu: `اے چیتے! اے رات کے گہرے جنگلوں میں
شعلے کی طرح روشن اور دہکنے والے!
وہ کون سا لافانی ہاتھ یا نگاہ تھی،
جس نے تیرا یہ ہیبت ناک توازن اور حسن تخلیق کیا؟`,
          },
          {
            id: 'wb-p-3',
            title: 'The Lamb (Opening Stanza)',
            titleUrdu: 'ننھا میمنا اور اس کا خالق',
            category: 'Poetry',
            subcategory: 'Gratitude',
            author: 'William Blake',
            poetName: 'ولیم بلیک',
            description: 'Gentle question of wonder admiring the Creator of soft wool and peaceful meadows.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Hamd & Gratitude'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Little Lamb, who made thee?
Dost thou know who made thee?
Gave thee life, and bid thee feed,
By the stream and o'er the mead;
Gave thee clothing of delight,
Softest clothing, woolly, bright;
Gave thee such a tender voice,
Making all the vales rejoice!`,
            contentBodyUrdu: `اے ننھے میمنے! تجھے کس نے بنایا ہے؟
کیا تو جانتا ہے کہ تیرا خالق کون ہے؟
جس نے تجھے زندگی عطا کی اور ندی کنارے
اور سرسبز چراگاہوں میں رزق کا انتظام کیا؛
تجھے اتنی نرم، سفید اور چمکدار اون کا خوبصورت لباس دیا،
اور ایسی میٹھی اور معصوم آواز بخشی
جسے سن کر پوری وادی خوشی سے مہک اٹھتی ہے!`,
          },
          {
            id: 'wb-p-4',
            title: 'Night (Opening Stanza)',
            titleUrdu: 'رات کی پرسکون آمد',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'William Blake',
            poetName: 'ولیم بلیک',
            description: 'Peaceful lullaby painting the sunset, evening star, and sleeping birds.',
            tags: ['Stars & Rain', 'Nature & Seasons', 'Animals & Birds', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The sun descending in the west,
The evening star does shine;
The birds are silent in their nest,
And I must seek for mine.
The moon, like a flower,
In heaven's high bower,
With silent delight
Sits and smiles on the night.`,
            contentBodyUrdu: `سورج مغرب میں ڈھل رہا ہے،
اور شام کا روشن ستارہ آسمان پر چمک رہا ہے؛
پرندے اپنے گھونسلوں میں خاموشی سے آرام کر رہے ہیں،
اور اب مجھے بھی اپنے گھر کے سکون کی طرف لوٹنا ہے۔
چاند، گویا آسمان کے بلند باغ میں ایک کھلا ہوا پھول ہے،
جو خاموش مسرت کے ساتھ
رات کو دیکھ کر دھیمے سے مسکراتا ہے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'percy-shelley',
    name: 'Percy Bysshe Shelley',
    nameUrdu: 'پرسی بشے شیلے',
    dates: '1792 – 1822',
    location: 'Sussex, England',
    era: 'classical',
    roleOrSubtitle: 'Lyric Visionary of Freedom & Impermanence',
    introduction: 'Fiery Romantic poet whose unforgettable sonnet Ozymandias remains one of literature’s sharpest meditations on fallen empire and pride.',
    introductionUrdu: 'انگریزی کے انقلابی رومانوی شاعر جن کی نظم اوزی مینڈیس غرورِ اقتدار اور وقت کے ناپائیدار پن پر ایک لازوال سبق ہے۔',
    counts: { nazm: 2 },
    categories: [
      {
        id: 'ps-eng-poems',
        key: 'poems',
        title: 'POEMS & SONNETS',
        titleUrdu: 'نظمیں اور سونیٹس',
        countLabel: '2 poems',
        count: 2,
        description: 'Classic public-domain works on history, love, and eternity.',
        tone: 'teal',
        items: [
          {
            id: 'pbs-p-1',
            title: 'Ozymandias',
            titleUrdu: 'اوزی مینڈیس — زوالِ تکبر',
            category: 'Poetry',
            subcategory: 'Sonnet',
            author: 'Percy Bysshe Shelley',
            poetName: 'پرسی بشے شیلے',
            description: 'Immortal sonnet about shattered royal pride standing alone in desert sand.',
            tags: ['English', 'History', 'Wisdom', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I met a traveller from an antique land,
Who said—"Two vast and trunkless legs of stone
Stand in the desert. . . . Near them, on the sand,
Half sunk a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read...

And on the pedestal, these words appear:
My name is Ozymandias, King of Kings;
Look on my Works, ye Mighty, and despair!
Nothing beside remains. Round the decay
Of that colossal Wreck, boundless and bare
The lone and level sands stretch far away."`,
            contentBodyUrdu: `میری ملاقات ایک قدیم دیس سے آئے ہوئے مسافر سے ہوئی،
جس نے کہا: "صحرا میں پتھر کی دو دیو ہیکل ٹانگیں بے دھڑ کھڑی ہیں؛
اور انہی کے قریب ریت میں آدھا دھنسا ہوا
ایک ٹوٹا پھوٹا چہرہ پڑا ہے، جس کے تیور اور مغرور ہونٹ
بتاتے ہیں کہ مجسمہ ساز نے ان جذبوں کو خوب پڑھا تھا۔

اور اس کے ستون پر یہ الفاظ کندہ ہیں:
میرا نام اوزی مینڈیس ہے، شہنشاہوں کا شہنشاہ!
اے طاقتورو! میرے کارنامے دیکھو اور مایوس ہو جاؤ!
مگر اب وہاں اس کے سوا کچھ باقی نہیں؛
اس عظیم الشان کھنڈر کے چاروں طرف دور دور تک
صرف بے کراں اور ویران ریت ہی ریت پھیلی ہوئی ہے۔"`,
          },
          {
            id: 'pbs-p-2',
            title: "Love's Philosophy (First Stanza)",
            titleUrdu: 'فلسفۂ محبت',
            category: 'Poetry',
            subcategory: 'Lyric',
            author: 'Percy Bysshe Shelley',
            poetName: 'پرسی بشے شیلے',
            description: 'Musical Romantic lyric celebrating universal connection.',
            tags: ['English', 'Love', 'Nature'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The fountains mingle with the river
And the rivers with the Ocean,
The winds of Heaven mix for ever
With a sweet emotion;
Nothing in the world is single;
All things by a law divine
In one spirit meet and mingle.
Why not I with thine?`,
            contentBodyUrdu: `چشمے دریاؤں میں جا کر گھل مل جاتے ہیں،
اور دریا سمندروں میں سما جاتے ہیں؛
آسمان کی ہوائیں ایک میٹھے جذبے کے ساتھ
ہمیشہ آپس میں ملتی رہتی ہیں؛
اس دنیا میں کوئی چیز تنہا نہیں ہے،
ہر شے ایک الٰہی قانون کے تحت
ایک ہی روح میں آ کر مل جاتی ہے؛
پھر میں تمہاری روح سے کیوں نہ مل جاؤں؟`,
          },
        ],
      },
    ],
  },
  {
    id: 'emily-dickinson',
    name: 'Emily Dickinson',
    nameUrdu: 'ایملی ڈکنسن',
    dates: '1830 – 1886',
    location: 'Amherst, Massachusetts',
    era: 'women',
    roleOrSubtitle: 'Quiet Voice of Hope, Soul & Eternity',
    introduction: 'Reclusive American poet celebrated for crystalline short poems about hope, courage, solitude, and inner wonder.',
    introductionUrdu: 'امریکی شاعرہ جن کی مختصر اور پُراثر نظمیں امید، حوصلے، تنہائی اور باطنی سکون کی لازوال مثال ہیں۔',
    counts: { nazm: 4 },
    categories: [
      {
        id: 'ed-poems',
        key: 'poems',
        title: 'SHORT POEMS',
        titleUrdu: 'مختصر نظمیں',
        countLabel: '4 poems',
        count: 4,
        description: 'Classic public-domain poems brimming with hope and wit.',
        tone: 'rose',
        items: [
          {
            id: 'ed-p-1',
            title: '"Hope" is the Thing with Feathers',
            titleUrdu: 'امید ایک پروں والا پرندہ ہے',
            category: 'Poetry',
            subcategory: 'Lyric',
            author: 'Emily Dickinson',
            poetName: 'ایملی ڈکنسن',
            description: 'Beloved anthem of quiet resilience that never ceases to sing.',
            tags: ['English', 'Hope', 'Motivation', 'Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `"Hope" is the thing with feathers -
That perches in the soul -
And sings the tune without the words -
And never stops - at all -

And sweetest - in the Gale - is heard -
And sore must be the storm -
That could abash the little Bird
That kept so many warm -

I've heard it in the chillest land -
And on the strangest Sea -
Yet - never - in Extremity,
It asked a crumb - of me.`,
            contentBodyUrdu: `"امید" وہ پروں والی چیز ہے
جو روح کے اندر آ کر بسیرا کرتی ہے،
اور بغیر لفظوں کے ایک مدہم نغمہ گاتی ہے،
اور کبھی بھی—بالکل کبھی—خاموش نہیں ہوتی۔

تند آندھیوں میں بھی اس کی آواز سب سے میٹھی لگتی ہے،
اور کتنا ہی شدید کیوں نہ ہو وہ طوفان
جو اس ننھے سے پرندے کو ڈرا سکے
جس نے اتنے دلوں کو گرماہٹ دی ہے!

میں نے اسے سرد ترین دیاروں میں سنا ہے،
اور عجیب ترین سمندروں کی لہروں پر بھی؛
پھر بھی کسی سخت ترین گھڑی میں بھی
اس نے مجھ سے ایک دانہ تک نہ مانگا۔`,
          },
          {
            id: 'ed-p-2',
            title: "I'm Nobody! Who Are You?",
            titleUrdu: 'میں کوئی نہیں! تم کون ہو؟',
            category: 'Poetry',
            subcategory: 'Satire',
            author: 'Emily Dickinson',
            poetName: 'ایملی ڈکنسن',
            description: 'Charming, playful defense of humble obscurity over noisy fame.',
            tags: ['English', 'Humor', 'Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I'm Nobody! Who are you?
Are you – Nobody – too?
Then there's a pair of us!
Don't tell! they'd advertise – you know!`,
            contentBodyUrdu: `میں تو کوئی نہیں ہوں! تم کون ہو؟
کیا تم بھی میری طرح کوئی خاص نہیں؟
تب تو ہم دونوں ایک جوڑی بن گئے!
کسی کو بتانا مت، ورنہ وہ ڈھنڈورا پیٹ دیں گے!`,
          },
          {
            id: 'ed-p-3',
            title: 'A Bird Came Down the Walk (Opening)',
            titleUrdu: 'راستے پر آیا ہوا ایک پرندہ',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'Emily Dickinson',
            poetName: 'ایملی ڈکنسن',
            description: 'Delightful close-up sketch of a polite little bird hopping down a garden path.',
            tags: ['Animals & Birds', 'Nature & Seasons', 'Kids & Fun'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `A Bird came down the Walk—
He did not know I saw—
He bit an Angleworm in halves
And ate the fellow, raw,

And then he drank a Dew
From a convenient Grass—
And then hopped sidewise to the Wall
To let a Beetle pass—`,
            contentBodyUrdu: `ایک ننھا پرندہ اتر کر راستے پر آیا—
اسے خبر نہ تھی کہ میں اسے دیکھ رہی ہوں!
اس نے اپنی چونچ سے ایک کیڑا پکڑ کر کھایا،

اور پھر قریب کی ایک ہری گھاس کے پتے سے
شبنم کا ایک شفاف قطرہ پیا—
اور پھر بڑے ادب سے ایک طرف کو پھدک کر ہٹ گیا
تاکہ ایک ننھا بھونرا آرام سے گزر سکے!`,
          },
          {
            id: 'ed-p-4',
            title: 'If I Can Stop One Heart From Breaking',
            titleUrdu: 'اگر میں کسی ایک دل کو ٹوٹنے سے بچا سکوں',
            category: 'Poetry',
            subcategory: 'Kindness',
            author: 'Emily Dickinson',
            poetName: 'ایملی ڈکنسن',
            description: 'Timeless promise that helping even one person or tiny robin makes life worthwhile.',
            tags: ['Honesty & Kindness', 'Friendship & Peace', 'Animals & Birds', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `If I can stop one heart from breaking,
I shall not live in vain;
If I can ease one life the aching,
Or cool one pain,
Or help one fainting robin
Unto his nest again,
I shall not live in vain.`,
            contentBodyUrdu: `اگر میں کسی ایک دل کو ٹوٹنے سے بچا سکوں،
تو میرا جینا رائیگاں نہیں جائے گا؛
اگر میں کسی ایک زندگی کا درد ہلکا کر سکوں،
یا کسی کا دکھ بانٹ کر سکون دے سکوں،
یا کسی تھکی ہوئی ننھی چڑیا کو
واپس اس کے گھونسلے تک پہنچا سکوں،
تو یقیناً میرا جینا بامقصد اور کامیاب ہوگا!`,
          },
        ],
      },
    ],
  },
  {
    id: 'lord-byron',
    name: 'Lord Byron',
    nameUrdu: 'لارڈ بائرن',
    dates: '1788 – 1824',
    location: 'London, England',
    era: 'classical',
    roleOrSubtitle: 'Romantic Master of Grace & Passion',
    introduction: 'Passionate English Romantic celebrated for graceful melody, vivid emotion, and his iconic lyric She Walks in Beauty.',
    introductionUrdu: 'انگریزی رومانوی عہد کے ممتاز شاعر جو اپنے پُرکشش انداز، جذبات کی شدت اور نظم "شی واکس ان بیوٹی" سے عالمگیر شہرت رکھتے ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'lb-poems',
        key: 'poems',
        title: 'LYRIC POEMS',
        titleUrdu: 'غنائی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Signature Romantic lyrics.',
        tone: 'amber',
        items: [
          {
            id: 'lb-p-1',
            title: 'She Walks in Beauty',
            titleUrdu: 'وہ حسن کے سائے میں چلتی ہے',
            category: 'Poetry',
            subcategory: 'Romantic',
            author: 'Lord Byron',
            poetName: 'لارڈ بائرن',
            description: 'Celebrated tribute to harmony of inner peace and quiet radiance.',
            tags: ['English', 'Beauty', 'Love', 'Classical'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `She walks in beauty, like the night
Of cloudless climes and starry skies;
And all that's best of dark and bright
Meet in her aspect and her eyes;
Thus mellowed to that tender light
Which heaven to gaudy day denies.`,
            contentBodyUrdu: `وہ حسن کے وقار میں یوں چلتی ہے جیسے
بے ابر فضاؤں اور ستاروں بھرے آسمان کی حسین رات ہو؛
تاریکی اور روشنی کا بہترین امتزاج
اس کے چہرے اور آنکھوں میں یکجا نظر آتا ہے؛
یوں ایک نرم و ملائم نور میں ڈھل کر،
جو آسمان چمک دار دن کو بھی عطا نہیں کرتا۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'edgar-allan-poe',
    name: 'Edgar Allan Poe',
    nameUrdu: 'ایڈگر ایلن پو',
    dates: '1809 – 1849',
    location: 'Baltimore, USA',
    era: 'classical',
    roleOrSubtitle: 'Poet of Mystery, Dreams & Echoing Memory',
    introduction: 'Haunting American master whose musical stanzas ponder fleeting dreams, longing, and the relentless tide of time.',
    introductionUrdu: 'امریکی ادب کے پُراسرار اور موسیقیت بھرے شاعر جن کے اشعار خوابوں، یادوں اور وقت کے گزر جانے کی کسک بیان کرتے ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'eap-poems',
        key: 'poems',
        title: 'POEMS',
        titleUrdu: 'نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Atmospheric public-domain verse.',
        tone: 'purple',
        items: [
          {
            id: 'eap-p-1',
            title: 'A Dream Within a Dream (Excerpt)',
            titleUrdu: 'خواب کے اندر ایک خواب',
            category: 'Poetry',
            subcategory: 'Lyric',
            author: 'Edgar Allan Poe',
            poetName: 'ایڈگر ایلن پو',
            description: 'Memorable meditation on how swiftly cherished moments slip away like sand.',
            tags: ['English', 'Dreams', 'Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `All that we see or seem
Is but a dream within a dream.

I stand amid the roar
Of a surf-tormented shore,
And I hold within my hand
Grains of the golden sand—
How few! yet how they creep
Through my fingers to the deep.`,
            contentBodyUrdu: `جو کچھ ہم دیکھتے ہیں یا ہمیں محسوس ہوتا ہے،
وہ خواب کے اندر بس ایک اور خواب کے سوا کچھ نہیں۔

میں ایک ایسے ساحل کے شور میں کھڑا ہوں
جہاں طوفانی لہریں ٹکراتی ہیں،
اور میری مٹھی میں سنہری ریت کے چند ذرّے ہیں—
کتنے قلیل! اور پھر بھی کیسے چپکے سے
میری انگلیوں کے درمیان سے گہرے سمندر میں پھسل جاتے ہیں۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'alfred-tennyson',
    name: 'Alfred, Lord Tennyson',
    nameUrdu: 'الفریڈ لارڈ ٹینی سن',
    dates: '1809 – 1892',
    location: 'Lincolnshire, England',
    era: 'classical',
    roleOrSubtitle: 'Victorian Laureate of Quiet Resolve',
    introduction: 'Poet Laureate of Britain admired for stately rhythm, sea imagery, and dignified hope at life’s twilight.',
    introductionUrdu: 'برطانوی عہد کے عظیم ملک الشعرا جو اپنی پُر وقار بحروں، سمندر کے استعاروں اور امید بھرے اختتامی اشعار کے لیے مشہور ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'at-poems',
        key: 'poems',
        title: 'POEMS',
        titleUrdu: 'نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic public-domain poems.',
        tone: 'teal',
        items: [
          {
            id: 'at-p-1',
            title: 'Crossing the Bar (Opening Stanzas)',
            titleUrdu: 'ساحل سے پار کا سفر',
            category: 'Poetry',
            subcategory: 'Lyric',
            author: 'Alfred, Lord Tennyson',
            poetName: 'الفریڈ لارڈ ٹینی سن',
            description: 'Serene farewell filled with calm acceptance and light.',
            tags: ['English', 'Peace', 'Hope', 'Wisdom'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Sunset and evening star,
And one clear call for me!
And may there be no moaning of the bar,
When I put out to sea,

But such a tide as moving seems asleep,
Too full for sound and foam,
When that which drew from out the boundless deep
Turns again home.`,
            contentBodyUrdu: `سورج غروب ہو رہا ہے اور شام کا ستارہ طلوع ہوا،
اور میرے لیے ایک صاف اور واضح پکار آئی ہے!
اور دعا ہے کہ جب میں سمندر کے سفر پر روانہ ہوں
تو ساحل کی لہروں میں کوئی آہ و فغاں نہ ہو،

بلکہ ایک ایسی خاموش لہر ہو جو چلتے ہوئے بھی گویا سو رہی ہو،
شور اور جھاگ سے بے نیاز و پُر سکون،
جب وہ جان جو بے کراں گہرائیوں سے ابھری تھی
واپس اپنے اصل گھر کی طرف لوٹ جائے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'robert-louis-stevenson',
    name: 'Robert Louis Stevenson',
    nameUrdu: 'رابرٹ لوئس سٹیونسن',
    dates: '1850 – 1894',
    location: 'Edinburgh, Scotland',
    era: 'classical',
    roleOrSubtitle: 'Classic Master of Joyful Children’s Verse',
    introduction: 'Beloved storyteller and children’s poet whose playful rhymes about swings, shadows, summer mornings, and imagination delight every generation.',
    introductionUrdu: 'بچوں کے معروف شاعر اور ادیب جن کی جھولے، سائے، موسموں اور خوشیوں پر لکھی نظمیں ہر عمر کے قارئین کو مسکرانے پر مجبور کر دیتی ہیں۔',
    counts: { nazm: 8 },
    categories: [
      {
        id: 'rls-poems',
        key: 'poems',
        title: 'KIDS & PLAYFUL POEMS',
        titleUrdu: 'بچوں کی دلچسپ نظمیں',
        countLabel: '8 poems',
        count: 8,
        description: 'Pure fun public-domain classics from A Child’s Garden of Verses.',
        tone: 'emerald',
        items: [
          {
            id: 'rls-p-1',
            title: 'The Swing',
            titleUrdu: 'جھولا (دی سوئنگ)',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Joyful ride soaring above green garden walls and wide blue sky.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `How do you like to go up in a swing,
Up in the air so blue?
Oh, I do think it the pleasantest thing
Ever a child can do!

Up in the air and over the wall,
Till I can see so wide,
Rivers and trees and cattle and all
Over the countryside—

Till I look down on the garden green,
Down on the roof so brown—
Up in the air I go flying again,
Up in the air and down!`,
            contentBodyUrdu: `نیلی کھلی فضا میں جھولے پر اوپر جانا تمہیں کیسا لگتا ہے؟
سچ کہوں تو بچوں کے لیے اس سے زیادہ مزیدار کھیل
شاید ہی کوئی دوسرا ہو!

ہوا میں بلند اور دیوار سے پار،
جہاں سے مجھے دور تک پھیلے دریا،
درخت اور کھیت سب نظر آتے ہیں—

پھر نیچے سرسبز باغ اور کتنی خوبصورت چھتیں دکھتی ہیں،
اور پھر میں اُڑ کر اوپر ہوا میں جاتی ہوں،
کبھی بلند، اور پھر نیچے!`,
          },
          {
            id: 'rls-p-2',
            title: 'My Shadow',
            titleUrdu: 'میرا سایہ',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Funny, charming poem about a playful shadow that hops ahead of you.',
            tags: ['Kids & Fun', 'Humor & Wit', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I have a little shadow that goes in and out with me,
And what can be the use of him is more than I can see.
He is very, very like me from the heels up to the head;
And I see him jump before me, when I jump into my bed.

The funniest thing about him is the way he likes to grow—
Not at all like proper children, which is always very slow;
For he sometimes shoots up taller like an india-rubber ball,
And he sometimes gets so little that there's none of him at all.`,
            contentBodyUrdu: `میرے ساتھ ایک ننھا سا سایہ رہتا ہے جو ہر جگہ اندر باہر میرے ساتھ جاتا ہے،
سمجھ نہیں آتا کہ اس کا آخر کیا کام ہے!
وہ ایڑی سے لے کر سر تک بالکل میرے جیسا ہے،
اور جب میں بستر پر چھلانگ لگاتا ہوں تو وہ مجھ سے پہلے کود جاتا ہے۔

اس کی سب سے مزے دار بات اس کا بڑھنے کا انداز ہے—
عام بچوں کی طرح آہستہ آہستہ نہیں بڑھتا؛
کبھی تو ربر کی گیند کی طرح بہت لمبا ہو جاتا ہے،
اور کبھی اتنا چھوٹا ہو جاتا ہے کہ جیسے غائب ہی ہو گیا!`,
          },
          {
            id: 'rls-p-3',
            title: 'Bed in Summer',
            titleUrdu: 'گرمیوں کا بستر اور سردیوں کی صبح',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Relatable, humorous kids poem about waking up in winter dark and sleeping in summer sun.',
            tags: ['Kids & Fun', 'Humor & Wit', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `In winter I get up at night
And dress by yellow candle-light.
In summer, quite the other way,
I have to go to bed by day.

And does it not seem hard to you,
When all the sky is clear and blue,
And I should like so much to play,
To have to go to bed by day?`,
            contentBodyUrdu: `سردیوں میں مجھے گویا رات ہی میں اٹھنا پڑتا ہے
اور پیلی موم بتی کی روشنی میں تیار ہونا پڑتا ہے،
مگر گرمیوں میں معاملہ بالکل الٹا ہے—
مجھے تو دن کی روشنی میں ہی سونا پڑتا ہے!

بھلا سوچو، کیا یہ ذرا مشکل بات نہیں
جب سارا آسمان صاف اور نیلا چمک رہا ہو
اور میرا دل خوب کھیلنے کو چاہے،
مگر مجھے دن ہی میں بستر پر جانا پڑے؟`,
          },
          {
            id: 'rls-p-4',
            title: 'Happy Thought',
            titleUrdu: 'خوشگوار خیال',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Short, joyful two-line reminder to appreciate the bright world around us.',
            tags: ['Kids & Fun', 'Hamd & Gratitude', 'Humor & Wit'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The world is so full of a number of things,
I'm sure we should all be as happy as kings.`,
            contentBodyUrdu: `یہ دنیا اتنی ساری خوبصورت اور دلچسپ نعمتوں سے بھری پڑی ہے،
کہ ہم سب کو دل سے خوش اور شکر گزار رہنا چاہیے!`,
          },
          {
            id: 'rls-p-5',
            title: 'Rain',
            titleUrdu: 'بارش ہر طرف برستی ہے',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Short, sparkling four-line rhyme dancing with raindrops on umbrellas and ships.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Nature & Seasons'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The rain is raining all around,
It falls on field and tree,
It rains on the umbrellas here,
And on the ships at sea.`,
            contentBodyUrdu: `بارش چاروں طرف خوب برس رہی ہے،
یہ کھیتوں پر اور درختوں پر بھی گرتی ہے؛
یہاں کھلی ہوئی چھتریوں پر بھی برستی ہے،
اور دور سمندر میں تیرتے جہازوں پر بھی!`,
          },
          {
            id: 'rls-p-6',
            title: 'Time to Rise',
            titleUrdu: 'صبح اٹھنے کا وقت (چڑیا کا پیغام)',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Cheeky morning wake-up call from a bright yellow-billed birdie on the windowsill.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Motivation & Courage'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `A birdie with a yellow bill
Hopped upon my window sill,
Cocked his shining eye and said:
"Ain't you 'shamed, you sleepy-head!"`,
            contentBodyUrdu: `زرد چونچ والی ایک ننھی سی چڑیا
پھدک کر میری کھڑکی پر آ بیٹھی،
اپنی چمکتی ہوئی آنکھ جھپکائی اور بولی:
"اب تک سو رہے ہو؟ ذرا شرم کرو، جلدی اٹھ جاؤ!"`,
          },
          {
            id: 'rls-p-7',
            title: 'At the Seaside',
            titleUrdu: 'سمندر کے کنارے (ریت کا گھر)',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Playful seaside memory of digging little holes in soft sand with a wooden spade.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Humor & Wit'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `When I was down beside the sea
A wooden spade they gave to me
To dig the sandy shore.

My holes were empty like a cup.
In every hole the sea came up,
Till it could come no more.`,
            contentBodyUrdu: `جب میں سمندر کے کنارے گیا
تو انہوں نے مجھے لکڑی کا ایک چھوٹا بیلچہ دیا
تاکہ میں ریتیلے ساحل پر گڑھے کھودوں۔

میرے بنائے ہوئے گڑھے پیالی کی طرح خالی تھے،
پھر ہر گڑھے میں سمندر کی لہر بھر گئی،
یہاں تک کہ مزید پانی کی جگہ ہی نہ رہی!`,
          },
          {
            id: 'rls-p-8',
            title: 'The Land of Counterpane (Opening)',
            titleUrdu: 'چادر کے اوپر خیالوں کی دنیا',
            category: 'Poetry',
            subcategory: 'Kids Classics',
            author: 'Robert Louis Stevenson',
            poetName: 'رابرٹ لوئس سٹیونسن',
            description: 'Imaginative poem turning a cozy bedsheet into hills, cities, and sailing fleets.',
            tags: ['Kids & Fun', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `When I was sick and lay a-bed,
I had two pillows at my head,
And all my toys beside me lay,
To keep me happy all the day.

And sometimes for an hour or so
I watched my leaden soldiers go,
With different uniforms and drills,
Among the bed-clothes, through the hills.`,
            contentBodyUrdu: `جب میں بیمار تھا اور بستر پر لیٹا ہوا تھا،
میرے سر کے نیچے دو نرم تکیے رکھے تھے،
اور میرے سارے کھلونے میرے پاس پڑے تھے
تاکہ میرا دل دن بھر خوش رہے۔

اور کبھی کبھار میں پورے گھنٹے تک
اپنے کھلونا سپاہیوں کو چادر کے سلوٹوں اور پہاڑیوں میں
مزے مزے کی پریڈ کرتے ہوئے دیکھتا رہتا تھا!`,
          },
        ],
      },
    ],
  },
  {
    id: 'ann-jane-taylor',
    name: 'Ann & Jane Taylor',
    nameUrdu: 'این اور جین ٹیلر',
    dates: '1782 – 1866',
    location: 'London, England',
    era: 'women',
    roleOrSubtitle: 'Authors of Twinkle, Twinkle, Little Star',
    introduction: 'Beloved English sisters whose gentle bedtime classic remains one of the most cherished children’s star poems ever written.',
    introductionUrdu: 'دو معروف شاعرہ بہنیں جن کی نظم "ٹونکل ٹونکل لٹل سٹار" پوری دنیا کے بچوں کی پسندیدہ ترین لوری اور نظم ہے۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'ajt-poems',
        key: 'poems',
        title: 'BEDTIME & STAR POEMS',
        titleUrdu: 'ستاروں اور رات کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic complete gentle stanzas for kids.',
        tone: 'sky',
        items: [
          {
            id: 'ajt-p-1',
            title: 'Twinkle, Twinkle, Little Star (Complete Classic)',
            titleUrdu: 'ٹمٹماؤ اے ننھے ستارے',
            category: 'Poetry',
            subcategory: 'Lullaby',
            author: 'Ann & Jane Taylor',
            poetName: 'این اور جین ٹیلر',
            description: 'The beloved classic star poem—including the rarely heard traveler verse!',
            tags: ['Kids & Fun', 'Stars & Rain', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Twinkle, twinkle, little star,
How I wonder what you are!
Up above the world so high,
Like a diamond in the sky.

When the blazing sun is gone,
When he nothing shines upon,
Then you show your little light,
Twinkle, twinkle, all the night.

Then the trav'ller in the dark,
Thanks you for your tiny spark,
He could not see which way to go,
If you did not twinkle so.`,
            contentBodyUrdu: `ٹمٹماؤ، ٹمٹماؤ، اے ننھے ستارے!
مجھے حیرت ہے کہ تم کتنے پیارے اور کیا ہو!
اس دنیا سے اتنی بلندی پر چمکتے ہوئے،
جیسے آسمان میں کوئی ہیرے کا ٹکڑا جڑا ہو۔

جب تپتا ہوا سورج غروب ہو جاتا ہے،
اور کہیں اس کی روشنی باقی نہیں رہتی،
تب تم اپنا ننھا سا چراغ روشن کرتے ہو،
اور پوری رات یوں ہی ٹمٹماتے رہتے ہو۔

پھر اندھیرے میں چلنے والا مسافر
تمہاری اس چھوٹی سی چمک کا شکر گزار ہوتا ہے،
کیونکہ اگر تم اس طرح نہ جگمگاتے
تو اسے کبھی راستہ نظر نہ آتا!`,
          },
        ],
      },
    ],
  },
  {
    id: 'christina-rossetti',
    name: 'Christina Rossetti',
    nameUrdu: 'کرسٹینا روزیٹی',
    dates: '1830 – 1894',
    location: 'London, England',
    era: 'women',
    roleOrSubtitle: 'Lyric Poet of Wind, Colors & Kindness',
    introduction: 'Graceful English poet cherished by young readers for crystal-clear imagery about breezes, colors, butterflies, and gentle compassion.',
    introductionUrdu: 'انگریزی کی معروف شاعرہ جن کی نظمیں ہوا کی سرگوشی، رنگوں کی خوبصورتی، تتلیوں اور بے زبان مخلوق پر رحم کا درس دیتی ہیں۔',
    counts: { nazm: 6 },
    categories: [
      {
        id: 'cr-poems',
        key: 'poems',
        title: 'NATURE & KINDNESS',
        titleUrdu: 'فطرت اور مہربانی کی نظمیں',
        countLabel: '6 poems',
        count: 6,
        description: 'Wholesome short poems full of color and empathy.',
        tone: 'rose',
        items: [
          {
            id: 'cr-p-1',
            title: 'Who Has Seen the Wind?',
            titleUrdu: 'ہوا کو کس نے دیکھا ہے؟',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Magical little rhyme celebrating the unseen power of a gentle breeze.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling,
The wind is passing through.

Who has seen the wind?
Neither you nor I:
But when the trees bow down their heads,
The wind is passing by.`,
            contentBodyUrdu: `ہوا کو کس نے دیکھا ہے؟
نہ میں نے دیکھا، نہ تم نے؛
مگر جب پتے ہلکے سے لرزنے لگتے ہیں،
تو ہوا وہاں سے گزر رہی ہوتی ہے۔

ہوا کو کس نے دیکھا ہے؟
نہ تم نے دیکھا، نہ میں نے؛
مگر جب درخت اپنے سر جھکا لیتے ہیں،
تو سمجھ لو ہوا قریب سے گزر گئی۔`,
          },
          {
            id: 'cr-p-2',
            title: 'Hurt No Living Thing',
            titleUrdu: 'کسی جاندار کو تکلیف نہ دو',
            category: 'Poetry',
            subcategory: 'Kindness',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Sweet lesson in mercy toward butterflies, crickets, and tiny creatures.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Honesty & Kindness'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Hurt no living thing:
Ladybird, nor butterfly,
Nor moth with dusty wing,
Nor cricket chirping cheerily,
Nor grasshopper so light of leap,
Nor dancing gnat, nor beetle fat,
Nor harmless worms that creep.`,
            contentBodyUrdu: `کسی بھی جاندار کو کبھی تکلیف نہ دو:
نہ ننھی سی لیڈی برڈ، نہ رنگ برنگی تتلی،
نہ خاکستری پروں والے پروانے،
نہ خوشی سے چہکنے والے جھینگر،
نہ پھدک کر اچھلنے والے ٹڈے،
اور نہ ہی بے ضرر چھوٹی مخلوقات کو۔`,
          },
          {
            id: 'cr-p-3',
            title: 'What Is Pink?',
            titleUrdu: 'گلابی کیا ہے؟ (رنگوں کی نظم)',
            category: 'Poetry',
            subcategory: 'Colors',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Playful color rhyme linking pink, red, blue, white, green, and orange to nature.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Humor & Wit'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `What is pink? a rose is pink
By a fountain's brink.
What is red? a poppy's red
In its barley bed.
What is blue? the sky is blue
Where the clouds float thru.
What is white? a swan is white
Sailing in the light.`,
            contentBodyUrdu: `گلابی کیا ہے؟ چشمے کے کنارے کھلا گلاب گلابی ہے!
سرخ کیا ہے؟ کھیت میں لہراتا لالہ کا پھول سرخ ہے!
نیلا کیا ہے؟ وہ آسمان نیلا ہے جہاں بادل تیرتے ہیں!
سفید کیا ہے؟ روشنی میں تیرتا ہوا راج ہنس سفید ہے!`,
          },
          {
            id: 'cr-p-4',
            title: 'The Caterpillar',
            titleUrdu: 'ننھی سنڈی (آنے والی تتلی)',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Sweet gentle rhyme wishing a furry little caterpillar a safe journey into a butterfly.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Nature & Seasons', 'Honesty & Kindness'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Brown and furry
Caterpillar in a hurry,
Take your walk
To the shady leaf, or stalk,
Or what not,
Which may be the chosen spot.
No toad spy you,
Hovering bird of prey pass by you;
Spin and die,
To live again a butterfly.`,
            contentBodyUrdu: `بھوری اور روئیں دار ننھی سنڈی!
بڑی جلدی میں کہاں جا رہی ہو؟
آرام سے چلتے چلتے اس سایہ دار پتے
یا محفوظ ڈالی تک پہنچ جاؤ
جو تمہارے لیے بہتر جگہ ہو۔
کوئی مینڈک یا شکار کرنے والا پرندہ تمہیں نہ دیکھے؛
اپنے ریشمی خول میں سکون سے آرام کرو،
تاکہ پھر ایک خوبصورت تتلی بن کر اڑ سکو!`,
          },
          {
            id: 'cr-p-5',
            title: 'Boats Sail on the Rivers (The Rainbow)',
            titleUrdu: 'دریا کی کشتیاں اور آسمان کا پل (قوسِ قزح)',
            category: 'Poetry',
            subcategory: 'Wonder',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Beloved comparison praising clouds and rainbows as prettier than ships and bridges.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Nature & Seasons', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Boats sail on the rivers,
And ships sail on the seas;
But clouds that sail across the sky
Are prettier far than these.

There are bridges on the rivers,
As pretty as you please;
But the bow that bridges heaven,
And overtops the trees,
And builds a road from earth to sky,
Is prettier far than these.`,
            contentBodyUrdu: `کشتیاں دریاؤں پر چلتی ہیں،
اور بڑے جہاز سمندروں پر تیرتے ہیں؛
مگر وہ سفید بادل جو آسمان پر سفر کرتے ہیں
ان سب سے کہیں زیادہ حسین ہیں!

دریاؤں پر بھی بڑے پیارے پل بنے ہوتے ہیں؛
مگر آسمان کو چھونے والی قوسِ قزح،
جو درختوں کی چوٹیوں سے بھی اونچی ہو کر
گویا زمین سے آسمان تک ایک رنگین سڑک بنا دیتی ہے،
وہ دنیا کے ہر پل سے کہیں زیادہ خوبصورت ہے!`,
          },
          {
            id: 'cr-p-6',
            title: 'Clouds (White Sheep)',
            titleUrdu: 'سفید بھیڑوں جیسے بادل',
            category: 'Poetry',
            subcategory: 'Wonder',
            author: 'Christina Rossetti',
            poetName: 'کرسٹینا روزیٹی',
            description: 'Playful rhyme imagining fluffy white clouds as gentle sheep standing on a blue hill.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Animals & Birds', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `White sheep, white sheep,
On a blue hill,
When the wind stops,
You all stand still.

When the wind blows,
You walk away slow.
White sheep, white sheep,
Where do you go?`,
            contentBodyUrdu: `سفید بھیڑیں، پیاری سفید بھیڑیں،
آسمان کی نیلی پہاڑی پر!
جب ہوا تھم جاتی ہے
تو تم سب خاموشی سے رک جاتی ہو۔

اور جب ہوا پھر چلتی ہے
تو تم آہستہ آہستہ چل پڑتی ہو؛
اے سفید بادلوں کی بھیڑو،
بتاؤ تم آخر کہاں جاتی ہو؟`,
          },
        ],
      },
    ],
  },
  {
    id: 'ralph-waldo-emerson',
    name: 'Ralph Waldo Emerson',
    nameUrdu: 'رالف والڈو ایمرسن',
    dates: '1803 – 1882',
    location: 'Concord, Massachusetts',
    era: 'classical',
    roleOrSubtitle: 'Poet of Fables, Humility & Respect',
    introduction: 'American essayist and poet whose classic fable The Mountain and the Squirrel inspired Allama Iqbal’s famous Urdu masterpiece Pahad Aur Gilahri!',
    introductionUrdu: 'امریکی مفکر اور شاعر جن کی معروف نظم "پہاڑ اور گلہری" سے متاثر ہو کر علامہ اقبال نے اپنی مشہور اردو نظم لکھی۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'rwe-poems',
        key: 'poems',
        title: 'MORAL FABLES',
        titleUrdu: 'سبق آموز کہانی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic fable praising every creature’s unique talent.',
        tone: 'amber',
        items: [
          {
            id: 'rwe-p-1',
            title: 'Fable (The Mountain and the Squirrel)',
            titleUrdu: 'پہاڑ اور گلہری (اصل انگریزی حکایت)',
            category: 'Poetry',
            subcategory: 'Fable',
            author: 'Ralph Waldo Emerson',
            poetName: 'رالف والڈو ایمرسن',
            description: 'The charming English fable that pairs directly with Allama Iqbal’s Pahad Aur Gilahri.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The mountain and the squirrel
Had a quarrel,
And the former called the latter "Little Prig";
Bun replied,
"You are doubtless very big;
But all sorts of things and weather
Must be taken in together,
To make up a year
And a sphere.
Talents differ; all is well and wisely put;
If I cannot carry forests on my back,
Neither can you crack a nut."`,
            contentBodyUrdu: `ایک پہاڑ اور ایک گلہری میں
ذرا سی بحث چھڑ گئی،
پہاڑ نے گلہری کو طنز سے "چھوٹی سی مغرور" کہہ دیا۔
گلہری نے مسکرا کر جواب دیا:
"اس میں کوئی شک نہیں کہ تم بہت بڑے ہو!
مگر ایک پورا سال اور کائنات بنانے کے لیے
ہر طرح کی چیزیں اور موسم ضروری ہوتے ہیں۔
ہر ایک کا ہنر الگ ہے، اور سب حکمت سے رکھا گیا ہے؛
اگر میں اپنی پیٹھ پر جنگل نہیں اٹھا سکتی،
تو تم بھی ایک اخروٹ نہیں توڑ سکتے!"`,
          },
        ],
      },
    ],
  },
  {
    id: 'rudyard-kipling',
    name: 'Rudyard Kipling',
    nameUrdu: 'رڈیارڈ کپلنگ',
    dates: '1865 – 1936',
    location: 'Lahore / Sussex',
    era: 'classical',
    roleOrSubtitle: 'Classic Storyteller & Voice of Calm Courage',
    introduction: 'Famed writer connected with old Lahore whose poem "If—" delivers timeless advice on patience, honesty, composure, and perseverance.',
    introductionUrdu: 'لاہور سے گہرا تعلق رکھنے والے معروف ادیب جن کی نظم "اگر" صبر، حوصلے، سچائی اور استقامت کا شاندار سبق دیتی ہے۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'rk-poems',
        key: 'poems',
        title: 'INSPIRING POEMS',
        titleUrdu: 'حوصلہ افزا نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic encouraging verse for young learners and adults alike.',
        tone: 'teal',
        items: [
          {
            id: 'rk-p-1',
            title: 'If— (Selected Stanzas)',
            titleUrdu: 'اگر — حوصلہ اور وقار کی نظم',
            category: 'Poetry',
            subcategory: 'Motivation',
            author: 'Rudyard Kipling',
            poetName: 'رڈیارڈ کپلنگ',
            description: 'One of the most empowering poems ever written on staying steady and humble.',
            tags: ['Motivation & Courage', 'Honesty & Kindness', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `If you can keep your head when all about you
Are losing theirs and blaming it on you,
If you can trust yourself when all men doubt you,
But make allowance for their doubting too;

If you can wait and not be tired by waiting,
Or being lied about, don't deal in lies,
Or being hated, don't give way to hating,
And yet don't look too good, nor talk too wise:

If you can fill the unforgiving minute
With sixty seconds' worth of distance run,
Yours is the Earth and everything that's in it,
And—which is more—you'll be a true human!`,
            contentBodyUrdu: `اگر تم اس وقت بھی پرسکون رہ سکو
جب تمہارے گرد سب لوگ گھبرا کر تمہیں الزام دیں؛
اگر سب تم پر شک کریں پھر بھی تم خود پر اعتماد رکھو،
اور صبر سے کام لے کر کبھی نہ تھکو؛

اگر کوئی جھوٹ بولے مگر تم جھوٹ کا سہارا نہ لو،
کوئی نفرت کرے مگر تمہارا دل نفرت سے پاک رہے؛
اگر تم ہر ایک قیمتی منٹ کے ساٹھ سیکنڈ
بھرپور محنت اور اچھے کاموں میں گزار سکو،
تو کامیابی کی دنیا تمہاری ہے—اور سب سے بڑھ کر تم ایک بہترین انسان بنو گے!`,
          },
        ],
      },
    ],
  },
  {
    id: 'henry-longfellow',
    name: 'Henry Wadsworth Longfellow',
    nameUrdu: 'ہنری ویڈز ورتھ لانگ فیلو',
    dates: '1807 – 1882',
    location: 'Portland, Maine, USA',
    era: 'classical',
    roleOrSubtitle: 'Poet of Kind Words & Purposeful Life',
    introduction: 'Warm, accessible American poet loved for simple musical poems reminding readers that kind words and good deeds always endure.',
    introductionUrdu: 'امریکی شاعر جن کی سادہ اور خوبصورت نظمیں یہ سکھاتی ہیں کہ پیارے الفاظ اور نیک اعمال کبھی ضائع نہیں جاتے۔',
    counts: { nazm: 3 },
    categories: [
      {
        id: 'hwl-poems',
        key: 'poems',
        title: 'MORAL & INSPIRING POEMS',
        titleUrdu: 'اخلاقی اور سبق آموز نظمیں',
        countLabel: '3 poems',
        count: 3,
        description: 'Classic universal poems celebrating kindness and hope.',
        tone: 'amber',
        items: [
          {
            id: 'hwl-p-1',
            title: 'The Arrow and the Song',
            titleUrdu: 'تیر اور پیارا گیت',
            category: 'Poetry',
            subcategory: 'Moral',
            author: 'Henry Wadsworth Longfellow',
            poetName: 'ہنری لانگ فیلو',
            description: 'Memorable reminder that a gentle song or kind word lives forever in a friend’s heart.',
            tags: ['Kids & Fun', 'Honesty & Kindness', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `I shot an arrow into the air,
It fell to earth, I knew not where;
For, so swiftly it flew, the sight
Could not follow it in its flight.

I breathed a song into the air,
It fell to earth, I knew not where;
For who has sight so keen and strong,
That it can follow the flight of song?

Long, long afterward, in an oak
I found the arrow, still unbroke;
And the song, from beginning to end,
I found again in the heart of a friend.`,
            contentBodyUrdu: `میں نے ہوا میں ایک تیر چھوڑا،
وہ زمین پر کہاں گرا، مجھے خبر نہ ہوئی؛
وہ اتنی تیزی سے فضا میں اڑا
کہ میری آنکھیں اس کا تعاقب نہ کر سکیں۔

پھر میں نے ہوا میں ایک میٹھا گیت (نرم بات) بکھیرا،
وہ کہاں پہنچا، مجھے معلوم نہ ہوا؛
بھلا کس کی نظر اتنی تیز ہو سکتی ہے
جو ایک پیاری بات کی پرواز دیکھ سکے؟

بہت عرصے بعد ایک شاہ بلوط کے درخت میں
مجھے وہ تیر سلامت مل گیا؛
اور وہ پیارا گیت، شروع سے آخر تک،
مجھے ایک دوست کے دل میں محفوظ ملا!`,
          },
          {
            id: 'hwl-p-2',
            title: 'A Psalm of Life (Key Stanza)',
            titleUrdu: 'زندگی کا نغمہ — نیک نشانات',
            category: 'Poetry',
            subcategory: 'Motivation',
            author: 'Henry Wadsworth Longfellow',
            poetName: 'ہنری لانگ فیلو',
            description: 'Inspiring lines encouraging young minds to leave footprints of goodness.',
            tags: ['Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Lives of great men all remind us
We can make our lives sublime,
And, departing, leave behind us
Footprints on the sands of time.`,
            contentBodyUrdu: `عظیم انسانوں کی زندگیاں ہمیں یہی یاد دلاتی ہیں
کہ ہم بھی اپنی زندگی کو اعلیٰ اور بامقصد بنا سکتے ہیں،
اور اس دنیا سے جاتے وقت اپنے پیچھے
وقت کی ریت پر بھلائی کے روشن نشانات چھوڑ سکتے ہیں۔`,
          },
          {
            id: 'hwl-p-3',
            title: 'The Rainy Day (Final Stanza)',
            titleUrdu: 'برسات کا دن — بادلوں کے پیچھے سورج',
            category: 'Poetry',
            subcategory: 'Motivation',
            author: 'Henry Wadsworth Longfellow',
            poetName: 'ہنری لانگ فیلو',
            description: 'Comforting reminder that behind every cloudy day the sun is still shining bright.',
            tags: ['Stars & Rain', 'Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Be still, sad heart! and cease repining;
Behind the clouds is the sun still shining;
Thy fate is the common fate of all,
Into each life some rain must fall,
Some days must be dark and dreary.`,
            contentBodyUrdu: `اے اداس دل! مطمئن ہو جا اور شکوہ کرنا چھوڑ دے؛
کیونکہ گہرے بادلوں کے پیچھے اب بھی سورج چمک رہا ہے!
یہی تو ہر انسان کی زندگی کا عام دستور ہے—
ہر کسی پر کچھ نہ کچھ بارش اور آزمائش آتی ہے،
کچھ دن بادلوں بھرے ہوتے ہیں، مگر روشنی ضرور لوٹتی ہے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'lewis-carroll',
    name: 'Lewis Carroll',
    nameUrdu: 'لوئس کیرل',
    dates: '1832 – 1898',
    location: 'Oxford, England',
    era: 'classical',
    roleOrSubtitle: 'Playful Genius of Funny Kids Rhymes',
    introduction: 'Author of Alice’s Adventures in Wonderland, remembered for hilariously imaginative poems that make children laugh out loud.',
    introductionUrdu: 'بچوں کی مشہور کہانی "ایلس ان ونڈر لینڈ" کے مصنف جن کی شگفتہ اور مزاحیہ نظمیں پڑھ کر بچے کھلکھلا اٹھتے ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'lc-poems',
        key: 'poems',
        title: 'FUNNY RHYMES',
        titleUrdu: 'مزاحیہ نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Giggle-worthy classic animal verse.',
        tone: 'emerald',
        items: [
          {
            id: 'lc-p-1',
            title: 'How Doth the Little Crocodile',
            titleUrdu: 'ننھا مگرمچھ کتنا چمکدار ہے!',
            category: 'Poetry',
            subcategory: 'Funny',
            author: 'Lewis Carroll',
            poetName: 'لوئس کیرل',
            description: 'Classic cheeky animal rhyme celebrating shiny scales and sneaky smiles.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `How doth the little crocodile
Improve his shining tail,
And pour the waters of the Nile
On every golden scale!

How cheerfully he seems to grin,
How neatly spreads his claws,
And welcomes little fishes in
With gently smiling jaws!`,
            contentBodyUrdu: `دیکھو تو یہ ننھا مگرمچھ کس شان سے
اپنی چمکتی دم کو سنوارتا ہے،
اور دریائے نیل کا پانی
اپنے ہر سنہرے چھلکے پر ڈالتا ہے!

کتنی خوشی سے وہ مسکراتا دکھائی دیتا ہے،
کتنی صفائی سے اپنے پنجے پھیلاتا ہے،
اور چھوٹی مچھلیوں کا استقبال
بڑی نرمی اور مسکراہٹ سے کرتا ہے!`,
          },
        ],
      },
    ],
  },
  {
    id: 'edward-lear',
    name: 'Edward Lear',
    nameUrdu: 'ایڈورڈ لیئر',
    dates: '1812 – 1888',
    location: 'London, England',
    era: 'classical',
    roleOrSubtitle: 'King of Nonsense & Whimsical Adventures',
    introduction: 'Cheerful illustrator-poet famous for musical nonsense adventures featuring friendly owls, singing cats, and pea-green boats.',
    introductionUrdu: 'دلچسپ مزاحیہ شاعر جن کی نظمیں ہرے رنگ کی کشتی، پیارے الو اور خوش مزاج بلی کے مزیدار سفر سناتی ہیں۔',
    counts: { nazm: 3 },
    categories: [
      {
        id: 'el-poems',
        key: 'poems',
        title: 'ADVENTURE RHYMES',
        titleUrdu: 'دلچسپ سفری نظمیں',
        countLabel: '3 poems',
        count: 3,
        description: 'Silly, joyful classic rhyming tale.',
        tone: 'purple',
        items: [
          {
            id: 'el-p-1',
            title: 'The Owl and the Pussy-Cat (Opening)',
            titleUrdu: 'الو اور بلی کا مزیدار سفر',
            category: 'Poetry',
            subcategory: 'Whimsy',
            author: 'Edward Lear',
            poetName: 'ایڈورڈ لیئر',
            description: 'Beloved musical adventure sailing out to sea in a pea-green boat.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The Owl and the Pussy-cat went to sea
In a beautiful pea-green boat,
They took some honey, and plenty of money,
Wrapped up in a five-pound note.

The Owl looked up to the stars above,
And sang to a small guitar,
"O lovely Pussy! O Pussy, my friend,
What a beautiful Pussy you are!"`,
            contentBodyUrdu: `ایک الو اور ایک پیاری بلی
مٹر جیسے ہرے رنگ کی خوبصورت کشتی میں سمندر کی سیر کو نکلے!
انہوں نے کچھ شہد اور کافی سارے پیسے
ایک صاف کاغذ میں لپیٹ کر ساتھ رکھ لیے۔

الو نے اوپر چمکتے ستاروں کی طرف دیکھا،
اور چھوٹے سے گٹار پر گنگنانے لگا:
"اے میری پیاری دوست بلی!
تم واقعی کتنی خوش مزاج اور پیاری ہو!"`,
          },
          {
            id: 'el-p-2',
            title: 'The Duck and the Kangaroo (Opening)',
            titleUrdu: 'بطخ اور کنگارو کی دوستی',
            category: 'Poetry',
            subcategory: 'Funny',
            author: 'Edward Lear',
            poetName: 'ایڈورڈ لیئر',
            description: 'Giggle-filled conversation where a polite duck asks a bouncy kangaroo for a world tour.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Said the Duck to the Kangaroo,
"Good gracious! how you hop!
Over the fields and the water too,
As if you never would stop!
My life is a bore in this nasty pond,
And I long to go out in the world beyond!
I wish I could hop like you!"
Said the Duck to the Kangaroo.`,
            contentBodyUrdu: `بطخ نے کنگارو سے کہا:
"واہ بھائی! تم کتنی شاندار چھلانگ لگاتے ہو!
کھیتوں کے اوپر اور پانی کے پار بھی،
جیسے کبھی رکنے کا نام ہی نہ لو!
میری زندگی اس تالاب میں بس ایک جیسی گزرتی ہے،
اور میرا دل چاہتا ہے کہ میں باہر کی دنیا دیکھوں!
کاش میں بھی تمہاری طرح اچھل سکتی!"`,
          },
          {
            id: 'el-p-3',
            title: 'There Was an Old Man With a Beard',
            titleUrdu: 'ایک بزرگ کی مزاحیہ داڑھی',
            category: 'Poetry',
            subcategory: 'Limerick',
            author: 'Edward Lear',
            poetName: 'ایڈورڈ لیئر',
            description: 'Lear’s most famous silly five-line limerick packed with birds building cozy nests.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Humor & Wit'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `There was an Old Man with a beard,
Who said, "It is just as I feared!—
Two Owls and a Hen,
Four Larks and a Wren,
Have all built their nests in my beard!"`,
            contentBodyUrdu: `ایک لمبی داڑھی والے بزرگ میاں تھے،
جو بولے: "لو، ٹھیک وہی ہوا جس کا مجھے ڈر تھا!
دو الو، ایک مرغی،
چار چندول اور ایک ننھی چڑیا—
سب نے میری داڑھی میں اپنے گھونسلے بنا لیے ہیں!"`,
          },
        ],
      },
    ],
  },
  {
    id: 'robert-browning',
    name: 'Robert Browning',
    nameUrdu: 'رابرٹ براؤننگ',
    dates: '1812 – 1889',
    location: 'London, England',
    era: 'classical',
    roleOrSubtitle: 'Voice of Bright Morning Optimism',
    introduction: 'English Victorian poet celebrated for cheerful short verses welcoming fresh dawn, singing birds, and hopeful gratitude.',
    introductionUrdu: 'برطانوی شاعر جن کی مختصر اور تروتازہ نظم "پپاز سونگ" صبح کی خوشی، بہار اور پرامید یقین کی خوبصورت مثال ہے۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'rb-poems',
        key: 'poems',
        title: 'MORNING & HOPE',
        titleUrdu: 'صبح اور امید کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Bright, uplifting morning lyrics.',
        tone: 'amber',
        items: [
          {
            id: 'rb-p-1',
            title: "Pippa's Song (Year's at the Spring)",
            titleUrdu: 'بہار کی خوشگوار صبح',
            category: 'Poetry',
            subcategory: 'Joy',
            author: 'Robert Browning',
            poetName: 'رابرٹ براؤننگ',
            description: 'Eight joyous lines brimming with sunshine, dew, larks, and reassurance.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Hamd & Gratitude', 'Animals & Birds'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `The year's at the spring,
And day's at the morn;
Morning's at seven;
The hill-side's dew-pearled;
The lark's on the wing;
The snail's on the thorn;
God's in His heaven—
All's right with the world!`,
            contentBodyUrdu: `سال میں بہار کا موسم آ چکا ہے،
اور دن اپنی تروتازہ صبح میں ہے؛
صبح کے سات بج رہے ہیں،
پہاڑی ڈھلوان شبنم کے موتیوں سے سجی ہے!
چندول فضا میں اڑ رہا ہے،
اور ننھا گھونگھا کانٹے پر آرام کر رہا ہے؛
رب کی رحمت آسمانوں پر سایہ فگن ہے—
اور اس کی دنیا میں سب کچھ بہتر ہے!`,
          },
        ],
      },
    ],
  },
  {
    id: 'william-henry-davies',
    name: 'William Henry Davies',
    nameUrdu: 'ولیم ہنری ڈیویز',
    dates: '1871 – 1940',
    location: 'Newport, Wales',
    era: 'modern',
    roleOrSubtitle: 'Poet of Simple Wonder & Peaceful Nature',
    introduction: 'Gentle Welsh poet remembered worldwide for Leisure, reminding busy readers to pause and enjoy squirrels, streams, and starry nights.',
    introductionUrdu: 'ویلز کے شاعر جن کی مشہور نظم "لیژر" (فرصت) مصروف انسانوں کو ٹھہر کر درختوں، گلہریوں اور قدرت کی خوبصورتی دیکھنے کا درس دیتی ہے۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'whd-poems',
        key: 'poems',
        title: 'NATURE & PEACE',
        titleUrdu: 'سکون اور فطرت کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic reflection on pausing to appreciate simple wonders.',
        tone: 'teal',
        items: [
          {
            id: 'whd-p-1',
            title: 'Leisure',
            titleUrdu: 'فرصت — قدرت کے نظاروں کا لطف',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'William Henry Davies',
            poetName: 'ولیم ہنری ڈیویز',
            description: 'Beloved classic asking why we rush through life without pausing to notice beauty.',
            tags: ['Kids & Fun', 'Nature & Seasons', 'Animals & Birds', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `What is this life if, full of care,
We have no time to stand and stare?

No time to stand beneath the boughs
And stare as long as sheep or cows.

No time to see, when woods we pass,
Where squirrels hide their nuts in grass.

A poor life this if, full of care,
We have no time to stand and stare.`,
            contentBodyUrdu: `ایسی زندگی کا بھلا کیا مزہ اگر فکروں سے بھری ہو،
اور ہمارے پاس ٹھہر کر دنیا کو دیکھنے کی فرصت ہی نہ ہو؟

اتنا وقت بھی نہ ہو کہ درختوں کی چھاؤں تلے کھڑے ہوں،
اور جنگل سے گزرتے ہوئے یہ دیکھ سکیں
کہ گلہریاں اپنے اخروٹ گھاس میں کہاں چھپاتی ہیں!

اگر ہم فکروں میں الجھے ٹھہر کر خوشی نہ دیکھ سکیں،
تو پھر یہ زندگی واقعی بہت ادھوری رہ جاتی ہے۔`,
          },
        ],
      },
    ],
  },
  {
    id: 'eugene-field',
    name: 'Eugene Field',
    nameUrdu: 'یوجین فیلڈ',
    dates: '1850 – 1895',
    location: 'St. Louis, Missouri, USA',
    era: 'classical',
    roleOrSubtitle: 'Beloved Poet of Childhood Lullabies & Stars',
    introduction: 'Warm-hearted American children’s poet famed for soothing bedtime lullabies sailing through star-filled skies.',
    introductionUrdu: 'امریکی بچوں کے مشہور شاعر جن کی میٹھی اور خوابناک لوریاں ستاروں بھرے آسمان اور پرسکون نیند کا جادو جگاتی ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'ef-poems',
        key: 'poems',
        title: 'BEDTIME & STAR POEMS',
        titleUrdu: 'لوری اور ستاروں کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic public-domain starry lullaby for children.',
        tone: 'sky',
        items: [
          {
            id: 'ef-p-1',
            title: 'Wynken, Blynken, and Nod (Opening)',
            titleUrdu: 'ستاروں کے دریا میں لکڑی کی جوتی والی کشتی',
            category: 'Poetry',
            subcategory: 'Lullaby',
            author: 'Eugene Field',
            poetName: 'یوجین فیلڈ',
            description: 'Enchanting dream voyage sailing across a river of crystal light to catch silver stars.',
            tags: ['Kids & Fun', 'Stars & Rain', 'Dreams & Wonder'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Wynken, Blynken, and Nod one night
Sailed off in a wooden shoe,—
Sailed on a river of crystal light
Into a sea of dew.
"Where are you going, and what do you wish?"
The old moon asked the three.
"We have come to fish for the herring-fish
That live in this beautiful sea;
Nets of silver and gold have we!"
Said Wynken, Blynken, and Nod.`,
            contentBodyUrdu: `ونکن، بلنکن اور نوڈ ایک خوبصورت رات
لکڑی کے ایک ننھے جوتے کی کشتی میں سوار ہو کر نکلے—
وہ بلوریں روشنی کے دریا سے گزر کر
شبنم کے سمندر میں پہنچ گئے۔
بوڑھے چاند نے ان تینوں سے پوچھا: "تم کہاں جا رہے ہو اور کیا چاہتے ہو؟"
تینوں نے مسکرا کر جواب دیا:
"ہم اس حسین سمندر میں چمکدار مچھلیاں پکڑنے آئے ہیں،
اور ہمارے پاس سونے اور چاندی کے جال ہیں!"`,
          },
        ],
      },
    ],
  },
  {
    id: 'isaac-watts',
    name: 'Isaac Watts',
    nameUrdu: 'آئزک واٹس',
    dates: '1674 – 1748',
    location: 'Southampton, England',
    era: 'classical',
    roleOrSubtitle: 'Classic Author of Wholesome Moral Rhymes',
    introduction: 'English writer admired across generations for crisp, joyful moral verses encouraging hard work, curiosity, and good character.',
    introductionUrdu: 'انگریزی کے معروف شاعر جن کی سادہ اور بامقصد نظمیں بچوں کو محنت، نظم و ضبط اور اچھے کاموں میں مصروف رہنے کا درس دیتی ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'iw-poems',
        key: 'poems',
        title: 'MORAL & NATURE RHYMES',
        titleUrdu: 'اخلاقی اور محنت کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Classic public-domain poem celebrating the hardworking honeybee.',
        tone: 'amber',
        items: [
          {
            id: 'iw-p-1',
            title: 'How Doth the Little Busy Bee',
            titleUrdu: 'ننھی محنتی شہد کی مکھی',
            category: 'Poetry',
            subcategory: 'Moral',
            author: 'Isaac Watts',
            poetName: 'آئزک واٹس',
            description: 'Timeless cheerful rhyme encouraging children to stay curious, useful, and industrious.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Motivation & Courage', 'Wisdom & Life'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `How doth the little busy bee
Improve each shining hour,
And gather honey all the day
From every opening flower!

How skilfully she builds her cell!
How neat she spreads the wax!
And labours hard to store it well
With the sweet food she makes.

In works of labour or of skill,
I would be busy too.`,
            contentBodyUrdu: `دیکھو تو یہ ننھی اور محنتی شہد کی مکھی
کس طرح اپنے ہر روشن گھنٹے کو قیمتی بناتی ہے،
اور سارا دن ہر کھلتے ہوئے پھول سے
میٹھا شہد جمع کرتی رہتی ہے!

وہ کتنی مہارت سے اپنا چھتہ بناتی ہے،
کتنی صفائی سے موم کی تہیں بچھاتی ہے،
اور اپنی بنائی ہوئی میٹھی غذا محفوظ کرنے کو محنت کرتی ہے؛
کاش میں بھی اچھے اور مفید کاموں میں یوں ہی مصروف رہوں!`,
          },
        ],
      },
    ],
  },
  {
    id: 'william-allingham',
    name: 'William Allingham',
    nameUrdu: 'ولیم ایلنگھم',
    dates: '1824 – 1889',
    location: 'Ballyshannon, Ireland',
    era: 'classical',
    roleOrSubtitle: 'Irish Lyricist of Seasons & Garden Birds',
    introduction: 'Gentle Irish poet cherished for musical seasonal songs celebrating friendly robins, autumn leaves, and warm home hearths.',
    introductionUrdu: 'آئرلینڈ کے شاعر جن کی خوشگوار نظمیں موسموں کی تبدیلی اور ننھے رابن پرندے کی دوستی کو بڑی محبت سے بیان کرتی ہیں۔',
    counts: { nazm: 1 },
    categories: [
      {
        id: 'wa-poems',
        key: 'poems',
        title: 'SEASONS & BIRDS',
        titleUrdu: 'موسموں اور پرندوں کی نظمیں',
        countLabel: '1 poem',
        count: 1,
        description: 'Gentle public-domain poem welcoming autumn and friendly garden birds.',
        tone: 'emerald',
        items: [
          {
            id: 'wa-p-1',
            title: 'Robin Redbreast (Opening)',
            titleUrdu: 'ننھا رابن اور خزاں کا پیغام',
            category: 'Poetry',
            subcategory: 'Nature',
            author: 'William Allingham',
            poetName: 'ولیم ایلنگھم',
            description: 'Warm seasonal song bidding summer farewell while welcoming a cheerful little robin.',
            tags: ['Kids & Fun', 'Animals & Birds', 'Nature & Seasons', 'Friendship & Peace'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBody: `Good-bye, good-bye to Summer!
For Summer's nearly done;
The garden smiling faintly,
Cool breezes in the sun;
Our Thrushes now are silent,
Our Swallows flown away—
But Robin's here in coat of brown,
And scarlet breast-knot gay.
Robin, Robin Redbreast,
O Robin dear!
Robin sings so sweetly
In the falling of the year.`,
            contentBodyUrdu: `الوداع، گرمی کے موسم کو الوداع!
کیونکہ اب گرمی ختم ہونے والی ہے؛
باغ دھیمے سے مسکرا رہا ہے،
اور دھوپ میں ٹھنڈی ہوائیں چل رہی ہیں؛
باقی پرندے خاموش ہو گئے اور ابابیل اڑ چلے—
مگر پیارا رابن اپنے بھورے کوٹ
اور سرخ سینے کے ساتھ ابھی یہیں موجود ہے!
اے پیارے رابن!
تم خزاں کے موسم میں بھی کتنے میٹھے گیت گاتے ہو!`,
          },
        ],
      },
    ],
  },
];

export const STORIES_PROFILES: DirectoryProfile[] = [
  {
    id: 'fables-tradition',
    name: 'Panchatantra & Aesop Fables',
    nameUrdu: 'پنچ تنتر و ایسپ کی سبق آموز کہانیاں',
    dates: 'Ancient Era – Present',
    location: 'World Heritage',
    era: 'classical',
    roleOrSubtitle: 'Universal Moral Story Traditions for All Ages',
    introduction: 'Timeless allegorical stories where animal kingdoms illuminate moral courage, critical thinking, true friendship, and empathy.',
    introductionUrdu: 'جانوروں کی زبانی کہی گئی وہ لافانی کہانیاں جو بچوں اور بڑوں کو حکمت اور دانائی سکھاتی ہیں۔',
    counts: { sher: 0, ghazal: 0, nazm: 0, ebook: 5, theme: 18 },
    categories: [
      {
        id: 'fables-animals',
        key: 'themes',
        title: 'ANIMAL ALLEGORIES & WISDOM',
        titleUrdu: 'جانوروں کے قصے اور دانائی',
        countLabel: '54 fables',
        count: 54,
        description: 'Clever hares, wise tortoises, and royal lions demonstrating that wit triumphs over brute strength.',
        tone: 'emerald',
        items: [
          {
            id: 'st-pancha-1',
            title: 'The Loyal Mongoose & The Serpent',
            titleUrdu: 'وفادار نیولا اور کالا ناگ',
            category: 'Stories',
            subcategory: 'Panchatantra',
            author: 'Panchatantra Tradition',
            description: 'The cautionary tale against hasty judgments made in anger.',
            tags: ['Wisdom', 'Patience'],
            gradient: 'from-emerald-700 to-stone-900',
            contentBodyUrdu: `ایک دیہات میں ایک وفادار نیولا رہتا تھا جو اپنے مالک کے بچے کی حفاظت کرتا تھا۔ ایک روز ناگ آیا تو اس نے بچے کی جان بچائی۔
سبق: کبھی بھی غصے اور جلد بازی میں حقیقت جانے بغیر کوئی قدم مت اٹھاؤ۔`,
            contentBody: `In a quiet village lived a devoted mongoose who saved an infant from a venomous snake.
Moral: Never make irreversible decisions in hasty anger without investigating the whole truth.`,
          },
        ],
      },
    ],
  },
];

export const KNOWLEDGE_PROFILES: DirectoryProfile[] = [
  {
    id: 'cosmos-science',
    name: 'Cosmos & Celestial Astronomy',
    nameUrdu: 'علمِ فلکیات اور کائنات کے اسرار',
    dates: 'Modern Astrophysics',
    location: 'Observable Universe',
    era: 'modern',
    roleOrSubtitle: 'Planets • Stars • Galaxies • Spacetime',
    introduction: 'An encyclopedic, beautifully organized journey from solar systems and planetary geology to black holes and the cosmic web.',
    introductionUrdu: 'نظامِ شمسی، ستاروں کے جنم، بلیک ہولز اور کائنات کے رازوں پر مشتمل سائنسی سفر۔',
    counts: { ebook: 3, theme: 22 },
    categories: [
      {
        id: 'astro-solar',
        key: 'themes',
        title: 'SOLAR SYSTEM & PLANETS',
        titleUrdu: 'نظامِ شمسی اور سیارچے',
        countLabel: '18 modules',
        count: 18,
        description: 'From scorching Mercury and ringed Saturn to Kuiper belt dwarf worlds.',
        tone: 'sky',
        items: [
          {
            id: 'as-1',
            title: 'Saturn: The Lord of Planetary Rings',
            titleUrdu: 'زحل — برفانی چھلوں کا بادشاہ',
            category: 'General Knowledge',
            subcategory: 'Astronomy',
            author: 'Science Team',
            description: 'How Saturn’s rings formed from crushed icy comets and moonlets.',
            tags: ['Saturn', 'Space'],
            gradient: 'from-sky-700 to-indigo-950',
            contentBodyUrdu: `زحل ہمارے نظامِ شمسی کا دوسرا سب سے بڑا سیارہ ہے جس کے گرد اربوں برفیلے ٹکڑوں پر مشتمل شاندار چھلے موجود ہیں۔`,
            contentBody: `Saturn is the second largest planet in the solar system, crowned with dazzling rings made of billions of icy fragments, rock, and dust.`,
          },
        ],
      },
    ],
  },
];

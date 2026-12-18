# Secondary Story Page Specification (Memory & Architecture)

## 1. Purpose & Separation
- **Primary Story Blog Post (`POST` on Office Blog `5550406854147347257`):**
  - Remains **100% unchanged** (`runDailyStoryNightPost` in `Master Controller.gs` / `PromotionEngine.gs`).
  - Publishes 1 language per day between **10:00 PM – 11:00 PM PKT** (`EN` → `UR` → `RMU` per story code).
- **Secondary Story Companion Page (`PAGE` on Office Blog `5550406854147347257`):**
  - Lives in standalone file **`apps-script/StorySecondaryPagePublisher.gs`**.
  - Publishes to **Blogger Pages** (`/blogs/5550406854147347257/pages`) **30 to 40 minutes after** the matching Primary Story Post publishes.
  - **Never** touches YouTube Shorts triggers (`runPrimary_Evening_7PM`, `runSecondary_Evening_7PM`, etc.) or Kids Mode blog (`3870971020533851761`) except the reciprocal footer link.

## 2. Content Rules (500–700 Words, Matching Story Language)
- Matches exact language edition of the Primary Story (`en` → English, `ur` → Urdu RTL, `rmu` → Roman Urdu).
- Total overview body length strictly targeted between **500 and 700 words** (~560–660 words ideal).
- Combined title theme: **Story Overview & Description** (distinct from Primary Post title so there is no duplicate-title SEO conflict).
- Covers **5 required questions** with dedicated headings and rich, story-grounded details:
  1. **What is this story about?** — Detailed introduction & setting/characters overview.
  2. **What happens in this story?** — Clear narrative walkthrough from start through the turning point and resolution.
  3. **What is the purpose of this story?** — Educational, emotional, and character-building purpose for readers.
  4. **Why was this blog created?** — Specifically explains **why THAT story's Primary Blog post was created** and **what lesson children learn from it** (not about the overall website).
  5. **What message does this story convey?** — Core moral takeaway and real-life application.

## 3. Media, Links & Layout Structure
- **Hero Cover Image:** Uses the exact same public Google Drive image (`publicImageUrl`) as the Primary Story Post, wrapped in a clickable link to the Primary Story Post URL.
- **Direct Links Card Above Footer:** Highlighted action card directly above `<footer>` containing **"Read Full Story on Primary Blog"** button + visible clickable link to the Primary Story Post URL.
- **Footer:** Identical footer to the Primary Story Post (`Official Ecosystem: Enter the World of Light & Laughter & Kids Mode`, reciprocal Kids Mode blog link, WhatsApp Channel link, YouTube `@EntertheWorldofLight` link, and Story ID / Language Edition metadata).
- **4 AM Auto-Audit Protection:** Root container includes `wol-story-post` (`class="wol-story-post wol-story-secondary-page"`) so `Master Controller.gs` skips overwriting it.

## 4. Integration Contract with Master Controller
- When `publishNextSequentialStory_()` finishes publishing a Primary Story Post:
  - It safely calls `if (typeof scheduleStorySecondaryPageAfterPrimary_ === "function") scheduleStorySecondaryPageAfterPrimary_(entry, story, lang);`.
- When `removeStoryAutoTriggers()` runs:
  - It also removes `"runDailyStorySecondaryNightPage"` (leaving YouTube triggers untouched).
- Manual immediate test/backfill function:
  - `runStorySecondaryPageManual()` detects either the queued Primary Story OR any already-published Primary Story in `STORY_BLOGGER_OFFICE_LEDGER_V1` (such as `CS-001 EN`) that does not yet have a Secondary Page, and publishes it immediately.

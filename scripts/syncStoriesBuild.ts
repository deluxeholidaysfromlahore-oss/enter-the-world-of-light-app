import { syncStoriesToBackend } from "../server/storyBackendSync.ts";

const snapshot = syncStoriesToBackend();
console.log(
  `[BuildStorySync] Synced ${snapshot.summary.totalStories} stories, ${snapshot.summary.totalWithImages} images, ${snapshot.summary.totalBloggerReady} Blogger-ready into public/storage/`
);

import React from 'react';
import { Heart, Bookmark, ChevronRight } from 'lucide-react';
import { KidsStoryItem } from '../../types/kids';
import { ALL_KIDS_STORIES } from '../../data/kidsStories';
import { kidsAudio } from '../../services/kidsAudio';
import { kidsStorage } from '../../services/kidsStorage';
import { KidsAudioButton } from './KidsAudioButton';

interface KidsStoriesGridSectionProps {
  lengthFilter: 'all' | '3min' | '5min' | '10min';
  themeGradient: string;
  storyFavorites: { [id: string]: boolean };
  storyBookmarks: { [id: string]: boolean };
  onToggleFavorite: (st: KidsStoryItem, e: React.MouseEvent) => void;
  onToggleBookmark: (st: KidsStoryItem, e: React.MouseEvent) => void;
  onOpenStory: (st: KidsStoryItem) => void;
}

export const KidsStoriesGridSection: React.FC<KidsStoriesGridSectionProps> = ({
  lengthFilter,
  themeGradient,
  storyFavorites,
  storyBookmarks,
  onToggleFavorite,
  onToggleBookmark,
  onOpenStory,
}) => {
  const filteredStories = ALL_KIDS_STORIES.filter((st) => {
    if (lengthFilter === 'all') return true;
    return st.lengthCategory === lengthFilter;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {filteredStories.map((st) => {
        const isFav = !!storyFavorites[st.id];
        const isSaved = !!storyBookmarks[st.id];

        return (
          <div
            key={st.id}
            className="bg-white rounded-3xl p-5 border-2 border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 bg-slate-50 text-slate-700 text-[10px] font-black rounded-xl border border-slate-200">
                  {st.category}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => onToggleFavorite(st, e)}
                    className={`p-1.5 rounded-xl border transition-colors ${
                      isFav
                        ? 'bg-rose-50 text-rose-600 border-rose-200'
                        : 'bg-slate-50 text-slate-400 hover:text-rose-500 border-slate-200'
                    }`}
                    title={isFav ? 'Remove Favorite' : 'Save to Favorites'}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
                  </button>

                  <button
                    onClick={(e) => onToggleBookmark(st, e)}
                    className={`p-1.5 rounded-xl border transition-colors ${
                      isSaved
                        ? 'bg-sky-100 text-sky-700 border-sky-300'
                        : 'bg-slate-50 text-slate-400 hover:text-sky-600 border-slate-200'
                    }`}
                    title={isSaved ? 'Remove Bookmark' : 'Save Story'}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-sky-600' : ''}`} />
                  </button>

                  <span className="text-xs font-bold text-amber-600 pl-1">
                    +{st.rewardStars}⭐
                  </span>
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                {st.title}
              </h3>

              <h4 className="text-sm font-bold text-slate-700 font-urdu text-right">
                {st.titleUrdu}
              </h4>

              <p className="text-xs text-slate-600 line-clamp-2">
                {st.description}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <KidsAudioButton
                textToSpeak={`${st.title}. ${st.description}`}
                lang="en"
                label="Preview"
                size="sm"
                className="bg-slate-50 text-slate-800 border-slate-200"
              />

              <button
                onClick={() => {
                  kidsAudio.playPopSound();
                  kidsStorage.addRecentlyViewed({
                    contentId: st.id,
                    title: st.title,
                    titleUrdu: st.titleUrdu,
                    category: 'Stories',
                    type: 'story',
                    emoji: '✨',
                  });
                  kidsStorage.updateContinueLearning({
                    contentId: st.id,
                    title: st.title,
                    titleUrdu: st.titleUrdu,
                    category: 'Stories',
                    section: 'stories',
                    progressPercent: 50,
                    emoji: '✨',
                  });
                  onOpenStory(st);
                }}
                className={`px-4 py-2 bg-gradient-to-r ${themeGradient} hover:opacity-90 active:scale-95 text-white font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1`}
              >
                <span>Read & Listen</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

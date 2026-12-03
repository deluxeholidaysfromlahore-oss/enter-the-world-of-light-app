import React, { useEffect } from 'react';
import { ScreenType } from '../../types';
import { applyClientHeadSEO } from '../../services/seoService';

interface SEOHeadProps {
  currentScreen: ScreenType;
  isKidsMode?: boolean;
  storyCode?: string | null;
  categoryCode?: string | null;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  currentScreen,
  isKidsMode,
  storyCode,
  categoryCode,
}) => {
  useEffect(() => {
    const slug = isKidsMode ? 'kids' : currentScreen;
    applyClientHeadSEO(slug, { storyCode, categoryCode });
  }, [currentScreen, isKidsMode, storyCode, categoryCode]);

  return null; // Side-effect only component (manages document.head)
};

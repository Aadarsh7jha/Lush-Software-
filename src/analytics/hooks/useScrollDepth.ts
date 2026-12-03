/**
 * @file hooks/useScrollDepth.ts
 * @description Tracks scroll depth milestones (25%, 50%, 75%, 90%).
 *
 * Architecture:
 * - Uses a passive scroll event listener for minimal performance impact.
 * - Tracks each milestone ONCE per page using a Set (no duplicate events).
 * - Resets milestone tracking on page navigation.
 * - Cleans up properly on unmount to prevent memory leaks.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackScrollDepth } from '../events';
import { ANALYTICS_CONFIG } from '../config';
import { updateScrollDepth } from '../session/sessionScore';

export function useScrollDepth(): void {
  const location = useLocation();
  // Track which milestones have already been fired for the current page
  const firedMilestones = useRef<Set<number>>(new Set());

  // Reset milestones on route change
  useEffect(() => {
    firedMilestones.current = new Set();
  }, [location.pathname]);

  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.scrollDepth) return;

    const milestones = [...ANALYTICS_CONFIG.scrollDepthMilestones];

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const scrollableHeight = scrollHeight - clientHeight;

      if (scrollableHeight <= 0) return;

      const scrollPercent = Math.round((scrollTop / scrollableHeight) * 100);

      for (const milestone of milestones) {
        if (
          scrollPercent >= milestone &&
          !firedMilestones.current.has(milestone)
        ) {
          firedMilestones.current.add(milestone);
          updateScrollDepth(milestone); // feed session quality scorer
          trackScrollDepth({
            depth_percent: milestone,
            page_path: window.location.pathname,
          });
        }
      }
    };

    // Passive listener = no scroll jank
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);
}

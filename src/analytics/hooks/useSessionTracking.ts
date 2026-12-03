/**
 * @file hooks/useSessionTracking.ts
 * @description Session duration and user engagement time tracking.
 *
 * Architecture:
 * - Records session start time on mount.
 * - Uses the Page Visibility API to detect when user backgrounds the tab.
 * - Fires trackEngagement() with the time spent when user leaves.
 * - Uses beforeunload as a final fallback flush.
 * - Resets timer when user returns to the tab.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEngagement } from '../events';
import { ANALYTICS_CONFIG } from '../config';

export function useSessionTracking(): void {
  const location = useLocation();
  // Timestamp when the user arrived on the current page
  const pageStartTime = useRef<number | null>(null);
  // Accumulated engagement time across visibility hide/show cycles
  const accumulatedMs = useRef<number>(0);
  // Whether we've already sent the final event for this page
  const hasFired = useRef<boolean>(false);

  // Reset tracking state on route change
  useEffect(() => {
    if (pageStartTime.current === null) {
      pageStartTime.current = Date.now();
    } else {
      pageStartTime.current = Date.now();
      accumulatedMs.current = 0;
      hasFired.current = false;
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.sessionTracking) return;

    const getCurrentDuration = (): number =>
      accumulatedMs.current + (Date.now() - (pageStartTime.current ?? Date.now()));

    const flushEngagement = () => {
      const duration = getCurrentDuration();
      // Only fire if the user spent a meaningful amount of time
      if (duration < ANALYTICS_CONFIG.minEngagementMs) return;
      if (hasFired.current) return;

      hasFired.current = true;
      trackEngagement({
        engagement_time_msec: duration,
        page_path: window.location.pathname,
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        // User backgrounded the tab — flush accumulated time
        accumulatedMs.current += Date.now() - (pageStartTime.current ?? Date.now());
        flushEngagement();
        hasFired.current = false; // Allow re-firing when user returns
      } else {
        // User came back — reset start time
        pageStartTime.current = Date.now();
      }
    };

    const handleBeforeUnload = () => flushEngagement();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [location.pathname]);
}

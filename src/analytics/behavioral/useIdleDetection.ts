/**
 * @file behavioral/useIdleDetection.ts
 * @description Detects user idle periods and session quality signals.
 *
 * An "idle" session is one where the user has stopped interacting
 * for IDLE_THRESHOLD_MS (default: 30 seconds).
 *
 * Why this matters:
 * - Distinguishes between active reading and passive/abandoned sessions
 * - Idle sessions lower the Session Quality Score
 * - Identifies pages where users stop engaging (content clarity issue)
 *
 * Tracked events:
 * - mousemove, click, scroll, keydown, touchstart = "active"
 * - 30s of nothing = "idle" → fires 'user_idle' event
 *
 * Resets: When any of the above activity events fires.
 * Fires once per idle period (de-duplicated).
 */

import { useEffect } from 'react';
import { trackIdle } from '../events';
import { ANALYTICS_CONFIG } from '../config';

const IDLE_THRESHOLD_MS = 30_000; // 30 seconds
const ACTIVITY_EVENTS = ['mousemove', 'click', 'scroll', 'keydown', 'touchstart'] as const;

export function useIdleDetection(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.idleDetection) return;

    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let idleStartTime: number | null = null;
    let isIdle = false;

    const resetIdleTimer = (): void => {
      if (idleTimer) clearTimeout(idleTimer);

      // If returning from idle — fire the idle event with duration
      if (isIdle && idleStartTime !== null) {
        const idleDuration = Date.now() - idleStartTime;
        trackIdle({
          idle_duration_ms: idleDuration,
          page_path: window.location.pathname,
        });
        isIdle = false;
        idleStartTime = null;
      }

      idleTimer = setTimeout(() => {
        isIdle = true;
        idleStartTime = Date.now();
      }, IDLE_THRESHOLD_MS);
    };

    // Register all activity listeners
    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, resetIdleTimer, { passive: true });
    }

    // Start the idle timer immediately
    resetIdleTimer();

    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, resetIdleTimer);
      }
    };
  }, []);
}

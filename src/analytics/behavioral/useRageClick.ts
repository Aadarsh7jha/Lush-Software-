/**
 * @file behavioral/useRageClick.ts
 * @description Detects and tracks rage clicks — rapid repeated clicks
 * on a non-responding element.
 *
 * Detection logic (based on FullStory & Amplitude standards):
 * - 3+ clicks within 2000ms
 * - All clicks within 32px radius of the first click
 * - Applied via global click delegation (zero per-element overhead)
 *
 * Each unique rage click burst is reported exactly once.
 */

import { useEffect } from 'react';
import { trackRageClick } from '../events';
import { ANALYTICS_CONFIG } from '../config';
import { incrementInteraction } from '../session/sessionScore';

// ─────────────────────────────────────────────────────────────────────────────
// Detection Parameters
// ─────────────────────────────────────────────────────────────────────────────

const RAGE_CLICK_THRESHOLD = 3;     // clicks
const RAGE_CLICK_WINDOW_MS = 2000;  // ms
const RAGE_CLICK_RADIUS_PX = 32;    // max pixel distance from first click

interface ClickRecord {
  x: number;
  y: number;
  time: number;
  target: Element;
}

export function useRageClick(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.rageClickDetection) return;

    const clickBuffer: ClickRecord[] = [];
    let lastReportedAt = 0;

    const handleClick = (e: MouseEvent): void => {
      const now = Date.now();
      const { clientX: x, clientY: y } = e;
      const target = e.target as Element;

      // Remove clicks outside the time window
      const windowStart = now - RAGE_CLICK_WINDOW_MS;
      while (clickBuffer.length > 0 && clickBuffer[0].time < windowStart) {
        clickBuffer.shift();
      }

      // Only group clicks near the same coordinates as the first click in the buffer
      if (clickBuffer.length > 0) {
        const first = clickBuffer[0];
        const dx = x - first.x;
        const dy = y - first.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > RAGE_CLICK_RADIUS_PX) {
          // Moved too far — start a new cluster
          clickBuffer.length = 0;
        }
      }

      clickBuffer.push({ x, y, time: now, target });

      if (
        clickBuffer.length >= RAGE_CLICK_THRESHOLD &&
        now - lastReportedAt > RAGE_CLICK_WINDOW_MS * 2 // de-dupe burst reports
      ) {
        lastReportedAt = now;
        incrementInteraction();

        const el = target;
        const tag = el.tagName?.toLowerCase() ?? 'unknown';
        const text = (el.textContent ?? '').trim().slice(0, 50);

        trackRageClick({
          element_tag: tag,
          element_text: text || undefined,
          click_count: clickBuffer.length,
          click_x: Math.round(x),
          click_y: Math.round(y),
          page_path: window.location.pathname,
        });

        // Clear buffer after reporting to avoid continuous firing
        clickBuffer.length = 0;
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);
}

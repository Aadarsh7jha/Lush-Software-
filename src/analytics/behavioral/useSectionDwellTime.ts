/**
 * @file behavioral/useSectionDwellTime.ts
 * @description Tracks time spent in specific page sections using IntersectionObserver.
 *
 * This is one of the most powerful content analytics signals:
 * - A long dwell time on a section = high content interest
 * - A short dwell time = content isn't resonating
 * - Combined with scroll depth = full content journey map
 *
 * Setup:
 * Add a data-section attribute to any section you want to track:
 *   <section data-section="services">...</section>
 *   <section data-section="pricing">...</section>
 *
 * The hook automatically finds and instruments all matching elements.
 *
 * Performance:
 * - Uses IntersectionObserver (browser-native, no scroll listener)
 * - Zero repaints or layout thrashing
 * - Cleanup on route change resets all timers
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackSectionDwell } from '../events';
import { ANALYTICS_CONFIG } from '../config';

// Minimum time a section must be visible to start counting (avoids false positives)
const VISIBILITY_THRESHOLD = 0.3; // 30% of section visible

// Data attribute used to tag sections
const SECTION_ATTR = 'data-section';

export function useSectionDwellTime(): void {
  const location = useLocation();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.sectionDwellTracking) return;

    // Per-section timer state
    const sectionEnterTimes = new Map<Element, number>();
    const firedSections = new Set<string>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sectionId = entry.target.getAttribute(SECTION_ATTR);
          if (!sectionId) continue;

          if (entry.isIntersecting) {
            // Section entered the viewport — start timer
            sectionEnterTimes.set(entry.target, Date.now());
          } else {
            // Section left the viewport — calculate dwell time
            const enterTime = sectionEnterTimes.get(entry.target);
            if (enterTime === undefined) continue;

            sectionEnterTimes.delete(entry.target);
            const dwellMs = Date.now() - enterTime;

            // Only track each section once per page visit
            if (!firedSections.has(sectionId)) {
              firedSections.add(sectionId);
              const sectionName = entry.target.getAttribute('data-section-name') ?? undefined;

              trackSectionDwell({
                section_id: sectionId,
                section_name: sectionName,
                dwell_time_ms: dwellMs,
                page_path: window.location.pathname,
              });
            }
          }
        }
      },
      { threshold: VISIBILITY_THRESHOLD }
    );

    // Find and observe all tagged sections
    const sections = document.querySelectorAll(`[${SECTION_ATTR}]`);
    sections.forEach(section => observerRef.current?.observe(section));

    // Flush on page hide (catch sections still in view)
    const flushVisibleSections = (): void => {
      for (const [element, enterTime] of sectionEnterTimes) {
        const sectionId = element.getAttribute(SECTION_ATTR);
        if (!sectionId || firedSections.has(sectionId)) continue;

        firedSections.add(sectionId);
        const sectionName = element.getAttribute('data-section-name') ?? undefined;

        trackSectionDwell({
          section_id: sectionId,
          section_name: sectionName,
          dwell_time_ms: Date.now() - enterTime,
          page_path: window.location.pathname,
        });
      }
    };

    const handleVisibility = (): void => {
      if (document.visibilityState === 'hidden') flushVisibleSections();
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      document.removeEventListener('visibilitychange', handleVisibility);
      flushVisibleSections();
    };
  }, [location.pathname]); // Re-run on route change — new page, new sections
}

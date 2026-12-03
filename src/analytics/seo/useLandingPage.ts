/**
 * @file seo/useLandingPage.ts
 * @description Tracks SEO landing page performance metrics.
 *
 * A "landing page" is the first page a user visits in a session.
 * For SEO, this is critical: it's the page Google ranked and the user clicked.
 *
 * This hook measures:
 * - Which page users land on first (the SEO-performing page)
 * - How long until they first interact (engagement speed signal)
 * - How long they spend on the landing page (quality signal)
 * - Whether they navigate deeper or bounce (bounce rate signal)
 *
 * Events fired:
 * - 'landing_page_view' — once per session on first page load
 * - 'landing_page_exit' — on page leave with engagement metrics
 *
 * Data stored in sessionStorage to survive SPA re-renders.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEvent } from '../events';
import { analyticsLog } from '../core';

const LANDING_PAGE_KEY = 'et_landing_page';
const LANDING_PAGE_SET_KEY = 'et_landing_set';

// ─────────────────────────────────────────────────────────────────────────────
// Landing Page Store
// ─────────────────────────────────────────────────────────────────────────────

function storeLandingPage(path: string): void {
  try {
    sessionStorage.setItem(LANDING_PAGE_KEY, path);
    sessionStorage.setItem(LANDING_PAGE_SET_KEY, String(Date.now()));
  } catch { /* ignore */ }
}

export function getLandingPage(): string | null {
  return sessionStorage.getItem(LANDING_PAGE_KEY);
}

function getLandingPageTimestamp(): number {
  const ts = sessionStorage.getItem(LANDING_PAGE_SET_KEY);
  return ts ? parseInt(ts, 10) : Date.now();
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useLandingPage(): void {
  const location = useLocation();
  const isFirstRender = useRef(true);
  const firstInteractionRef = useRef<number | null>(null);

  // ── Track landing page on first load ──────────────────────────────────────
  useEffect(() => {
    if (!isFirstRender.current) return;
    isFirstRender.current = false;

    // Only set landing page once per session
    if (sessionStorage.getItem(LANDING_PAGE_SET_KEY)) return;

    const path = location.pathname;
    storeLandingPage(path);

    analyticsLog.info(`Landing page recorded: ${path}`);

    trackEvent('landing_page_view', {
      landing_page: path,
      referrer: document.referrer || 'direct',
      page_title: document.title,
    });

    // ── First interaction timer ──────────────────────────────────────────────
    const interactionEvents = ['click', 'scroll', 'keydown', 'touchstart'];

    const handleFirstInteraction = () => {
      if (firstInteractionRef.current !== null) return;

      const ttfi = Date.now() - getLandingPageTimestamp();
      firstInteractionRef.current = ttfi;

      trackEvent('landing_page_first_interaction', {
        landing_page: path,
        time_to_first_interaction_ms: ttfi,
      });

      analyticsLog.info(`First interaction on landing page: ${ttfi}ms`);

      // Clean up after first interaction captured
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, handleFirstInteraction);
      }
    };

    for (const evt of interactionEvents) {
      window.addEventListener(evt, handleFirstInteraction, { passive: true, once: false });
    }

    // ── Exit tracking ────────────────────────────────────────────────────────
    const handleExit = () => {
      const timeOnPage = Date.now() - getLandingPageTimestamp();
      const didNavigateDeeper = location.pathname !== path; // re-read at exit time

      trackEvent('landing_page_exit', {
        landing_page: path,
        time_on_landing_page_ms: timeOnPage,
        first_interaction_ms: firstInteractionRef.current ?? null,
        did_navigate_deeper: didNavigateDeeper,
        // If time is <5s = likely bounce, >30s = engaged
        engagement_tier:
          timeOnPage < 5000 ? 'bounce'
          : timeOnPage < 30000 ? 'browsing'
          : 'engaged',
      });
    };

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') handleExit();
    });
    window.addEventListener('beforeunload', handleExit);

    return () => {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, handleFirstInteraction);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Intentionally empty — only runs on first mount
}

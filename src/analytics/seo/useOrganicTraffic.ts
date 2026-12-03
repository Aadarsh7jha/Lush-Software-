/**
 * @file seo/useOrganicTraffic.ts
 * @description Detects and tracks organic search traffic sessions.
 *
 * Why this matters for SEO:
 * - Lets you segment organic visitors in GA4 reports separately from direct/paid
 * - Measures how SEO traffic behaves vs other channels
 * - Identifies returning organic visitors (SEO loyalty signal)
 * - Tracks which landing pages organic users arrive on
 *
 * Detection logic (based on GA4 attribution model):
 * 1. Check `document.referrer` for known search engines
 * 2. Check UTM params: utm_source=google/bing + utm_medium=organic
 * 3. Persist detection to sessionStorage so it survives SPA navigation
 *
 * Events fired:
 * - 'organic_session_start' — once per session if organic traffic detected
 * - 'organic_return_visit' — if user has visited organically before
 */

import { useEffect } from 'react';
import { trackEvent } from '../events';
import { analyticsLog } from '../core';
import { ANALYTICS_CONFIG } from '../config';

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const ORGANIC_SESSION_KEY = 'et_organic_session';
const ORGANIC_HISTORY_KEY = 'et_organic_history';

/** Known search engine referrers (covers 99%+ of organic traffic) */
const SEARCH_ENGINE_PATTERNS = [
  /google\./i,
  /bing\./i,
  /yahoo\./i,
  /duckduckgo\./i,
  /baidu\./i,
  /yandex\./i,
  /ecosia\./i,
  /brave\./i,
  /ask\./i,
];

const ORGANIC_UTM_MEDIUMS = ['organic', 'seo'];

// ─────────────────────────────────────────────────────────────────────────────
// Detection Helpers
// ─────────────────────────────────────────────────────────────────────────────

function detectSearchEngineReferrer(): string | null {
  const referrer = document.referrer;
  if (!referrer) return null;

  try {
    const url = new URL(referrer);
    const matched = SEARCH_ENGINE_PATTERNS.find(pattern => pattern.test(url.hostname));
    if (!matched) return null;

    // Extract search engine name from hostname
    const host = url.hostname.replace(/^www\./, '');
    return host.split('.')[0]; // e.g. "google", "bing", "duckduckgo"
  } catch {
    return null;
  }
}

function detectUTMOrganic(): { source: string; medium: string } | null {
  const params = new URLSearchParams(window.location.search);
  const medium = params.get('utm_medium') ?? '';
  const source = params.get('utm_source') ?? '';

  if (ORGANIC_UTM_MEDIUMS.includes(medium.toLowerCase())) {
    return { source: source || 'unknown', medium };
  }
  return null;
}

function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  const ua = navigator.userAgent;
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) return 'mobile';
  return 'desktop';
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useOrganicTraffic(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.pageTracking) return;

    // Only run once per session
    if (sessionStorage.getItem(ORGANIC_SESSION_KEY)) return;

    const referrerSource = detectSearchEngineReferrer();
    const utmOrganic = detectUTMOrganic();

    const isOrganic = referrerSource !== null || utmOrganic !== null;
    if (!isOrganic) return;

    // Mark this session as organic
    sessionStorage.setItem(ORGANIC_SESSION_KEY, '1');

    const source = referrerSource ?? utmOrganic?.source ?? 'organic_search';
    const medium = utmOrganic?.medium ?? 'organic';
    const landingPage = window.location.pathname;
    const device = getDeviceType();

    // Check if this user has had a previous organic session
    const previousOrganic = localStorage.getItem(ORGANIC_HISTORY_KEY);
    const isReturn = previousOrganic !== null;

    // Record this organic visit in localStorage for future sessions
    const historyCount = parseInt(previousOrganic ?? '0', 10) + 1;
    localStorage.setItem(ORGANIC_HISTORY_KEY, String(historyCount));

    analyticsLog.info(`Organic traffic detected: source=${source}, device=${device}, landing=${landingPage}`);

    // Fire the primary organic session event
    trackEvent('organic_session_start', {
      traffic_source: source,
      traffic_medium: medium,
      landing_page: landingPage,
      device_type: device,
      is_return_visitor: isReturn,
      organic_visit_count: historyCount,
    });

    // Fire a separate return visitor event for segmentation in GA4
    if (isReturn) {
      trackEvent('organic_return_visit', {
        traffic_source: source,
        landing_page: landingPage,
        visit_number: historyCount,
      });
    }
  }, []);
}

/** Returns true if the current session was detected as organic search. */
export function isOrganicSession(): boolean {
  return sessionStorage.getItem(ORGANIC_SESSION_KEY) === '1';
}

/**
 * @file session/userJourney.ts
 * @description Tracks the user's complete navigation path across the session.
 *
 * The journey array is maintained in sessionStorage so it survives
 * page reloads within the same browser tab (session scope).
 * It is reset when the tab is closed.
 */

import { trackUserJourney } from '../events';
import { analyticsLog } from '../core';

const JOURNEY_KEY = 'et_user_journey';

// ─────────────────────────────────────────────────────────────────────────────
// Journey Store
// ─────────────────────────────────────────────────────────────────────────────

function readJourney(): string[] {
  try {
    const raw = sessionStorage.getItem(JOURNEY_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeJourney(journey: string[]): void {
  try {
    // Cap at 50 pages to prevent unbounded growth
    const capped = journey.slice(-50);
    sessionStorage.setItem(JOURNEY_KEY, JSON.stringify(capped));
  } catch {
    // ignore
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Record a page visit and track the journey event.
 * Call this on every route change.
 *
 * @param currentPath - The current route path (e.g. "/contact")
 */
export function recordJourneyStep(currentPath: string): void {
  const journey = readJourney();
  const previousPath = journey.length > 0 ? journey[journey.length - 1] : null;

  // Don't re-record the same path twice in a row (handles StrictMode double-effect)
  if (previousPath === currentPath) return;

  journey.push(currentPath);
  writeJourney(journey);

  analyticsLog.info(`Journey step recorded: ${journey.join(' → ')}`);

  trackUserJourney({
    journey,
    step_count: journey.length,
    previous_path: previousPath,
    current_path: currentPath,
  });
}

/** Get the current journey for use in session quality scoring. */
export function getJourneyLength(): number {
  return readJourney().length;
}

/** Get the current path array (read-only). */
export function getJourney(): string[] {
  return readJourney();
}

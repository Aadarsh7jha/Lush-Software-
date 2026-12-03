/**
 * @file session/sessionScore.ts
 * @description Session Quality Score calculator.
 *
 * Produces a composite 0–100 score from four dimensions:
 * - Scroll depth (max scroll percentage reached)
 * - Engagement time (time on page)
 * - Interaction count (CTA clicks, form interactions)
 * - Pages visited count
 *
 * Scores are accumulated in memory and reported on page exit.
 * This is the same scoring model used by enterprise analytics platforms
 * like Amplitude's "engagement score" feature.
 */

import { trackSessionQuality } from '../events';
import { analyticsLog } from '../core';
import { getJourneyLength } from './userJourney';

// ─────────────────────────────────────────────────────────────────────────────
// In-memory session state
// ─────────────────────────────────────────────────────────────────────────────

interface SessionState {
  /** Max scroll depth reached this session (0–100) */
  maxScrollDepth: number;
  /** Total engagement time in ms */
  totalEngagementMs: number;
  /** Count of meaningful interactions (CTA clicks, form starts, etc.) */
  interactionCount: number;
  /** Session start time */
  startTime: number;
}

const sessionState: SessionState = {
  maxScrollDepth: 0,
  totalEngagementMs: 0,
  interactionCount: 0,
  startTime: Date.now(),
};

// ─────────────────────────────────────────────────────────────────────────────
// State Mutators (called by behavioral hooks)
// ─────────────────────────────────────────────────────────────────────────────

/** Update the max scroll depth seen this session. */
export function updateScrollDepth(depth: number): void {
  if (depth > sessionState.maxScrollDepth) {
    sessionState.maxScrollDepth = depth;
  }
}

/** Add engagement time (called on visibility change). */
export function addEngagementTime(ms: number): void {
  sessionState.totalEngagementMs += ms;
}

/** Increment the interaction count (CTA click, form start, etc.). */
export function incrementInteraction(): void {
  sessionState.interactionCount += 1;
}

// ─────────────────────────────────────────────────────────────────────────────
// Score Calculator
// ─────────────────────────────────────────────────────────────────────────────

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Calculates the Session Quality Score (0–100).
 * Weights:
 *   - Scroll depth: 30% (scrolled to bottom = full score)
 *   - Engagement time: 30% (>3 minutes = full score)
 *   - Interactions: 20% (>5 interactions = full score)
 *   - Pages visited: 20% (>4 pages = full score)
 */
function calculateScore(): {
  quality_score: number;
  scroll_score: number;
  engagement_score: number;
  interaction_score: number;
  pages_score: number;
} {
  const pagesVisited = getJourneyLength();

  // Scroll: 100% scroll = 100 score
  const scroll_score = clamp(sessionState.maxScrollDepth);

  // Engagement: 3 minutes (180,000ms) = 100 score
  const engagement_score = clamp(
    Math.round((sessionState.totalEngagementMs / 180000) * 100)
  );

  // Interactions: 5+ = 100 score
  const interaction_score = clamp(
    Math.round((sessionState.interactionCount / 5) * 100)
  );

  // Pages: 4+ = 100 score
  const pages_score = clamp(Math.round((pagesVisited / 4) * 100));

  const quality_score = clamp(
    Math.round(
      scroll_score * 0.3 +
      engagement_score * 0.3 +
      interaction_score * 0.2 +
      pages_score * 0.2
    )
  );

  return { quality_score, scroll_score, engagement_score, interaction_score, pages_score };
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Calculate and fire the session quality event.
 * Call this on page exit (beforeunload / visibility hidden).
 */
export function reportSessionQuality(): void {
  const scores = calculateScore();
  const sessionDurationMs = Date.now() - sessionState.startTime;

  analyticsLog.info(`Session Quality Score: ${scores.quality_score}/100`, scores);

  trackSessionQuality({
    ...scores,
    pages_visited: getJourneyLength(),
    session_duration_ms: sessionDurationMs,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });
}

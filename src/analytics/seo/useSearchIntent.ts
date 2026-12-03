/**
 * @file seo/useSearchIntent.ts
 * @description Classifies incoming traffic by search intent.
 *
 * Search intent is the #1 Google ranking factor in 2025.
 * Understanding WHY a user arrived (not just WHERE from) lets you:
 * - Optimize pages for the intent that drives them
 * - Segment GA4 audiences by intent type
 * - Map intent → conversion rate (which intent converts best?)
 *
 * Intent Classification Model:
 *
 * | Intent Type    | Signals                                    | Example Keywords        |
 * |---------------|---------------------------------------------|------------------------|
 * | branded       | utm_source contains brand name or domain    | "Lush Software Development"         |
 * | transactional | utm_term has buy/hire/price/cost/quote/get  | "hire web designer"    |
 * | informational | utm_term has how/what/why/guide/tips/learn  | "how to build website" |
 * | navigational  | Direct or referrer = known page             | "Lush Software Development portfolio"|
 * | commercial    | utm_term has best/top/review/vs/compare     | "best agency 2025"     |
 * | unknown       | No signals available                        | —                      |
 *
 * Events fired:
 * - 'search_intent_detected' — once per session when intent is classified
 */

import { useEffect } from 'react';
import { trackEvent } from '../events';
import { analyticsLog } from '../core';

export type SearchIntent =
  | 'branded'
  | 'transactional'
  | 'informational'
  | 'navigational'
  | 'commercial'
  | 'unknown';

const INTENT_SESSION_KEY = 'et_search_intent';

// ─────────────────────────────────────────────────────────────────────────────
// Intent Keyword Patterns
// ─────────────────────────────────────────────────────────────────────────────

const BRAND_SIGNALS = ['Lush Software Development', 'lush software development', 'lush'];

const TRANSACTIONAL_PATTERNS = [
  /\b(buy|hire|get|order|quote|price|cost|pricing|package|deal|book|schedule|sign up)\b/i,
];

const INFORMATIONAL_PATTERNS = [
  /\b(how|what|why|when|where|guide|tips|learn|tutorial|examples|ideas|blog)\b/i,
];

const COMMERCIAL_PATTERNS = [
  /\b(best|top|review|reviews|vs|versus|compare|comparison|alternative|alternatives)\b/i,
];

// ─────────────────────────────────────────────────────────────────────────────
// Classifier
// ─────────────────────────────────────────────────────────────────────────────

function classifyIntent(keyword: string, source: string): SearchIntent {
  const kw = keyword.toLowerCase();
  const src = source.toLowerCase();

  // Branded: keyword contains brand OR source is brand-owned
  if (BRAND_SIGNALS.some(b => kw.includes(b) || src.includes(b))) {
    return 'branded';
  }

  // Navigational: direct visit or coming from own domain
  if (!document.referrer || document.referrer.includes('eternovatech.com')) {
    return 'navigational';
  }

  // Transactional: high-purchase-intent keywords
  if (TRANSACTIONAL_PATTERNS.some(p => p.test(kw))) return 'transactional';

  // Commercial: comparison/evaluation keywords
  if (COMMERCIAL_PATTERNS.some(p => p.test(kw))) return 'commercial';

  // Informational: research/learning keywords
  if (INFORMATIONAL_PATTERNS.some(p => p.test(kw))) return 'informational';

  return 'unknown';
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useSearchIntent(): void {
  useEffect(() => {
    // Only classify once per session
    if (sessionStorage.getItem(INTENT_SESSION_KEY)) return;

    const params = new URLSearchParams(window.location.search);
    const keyword = params.get('utm_term') ?? params.get('q') ?? '';
    const source = params.get('utm_source') ?? document.referrer ?? '';

    const intent = classifyIntent(keyword, source);

    // Store in session for other hooks to use
    sessionStorage.setItem(INTENT_SESSION_KEY, intent);

    analyticsLog.info(`Search intent classified: ${intent}`, { keyword, source });

    trackEvent('search_intent_detected', {
      intent_type: intent,
      keyword: keyword.slice(0, 100) || undefined, // Privacy: cap at 100 chars
      traffic_source: source.slice(0, 100) || 'direct',
      landing_page: window.location.pathname,
    });
  }, []);
}

/** Get the classified intent for the current session (for use in other hooks). */
export function getSessionIntent(): SearchIntent {
  return (sessionStorage.getItem(INTENT_SESSION_KEY) as SearchIntent) ?? 'unknown';
}

/**
 * @file web-vitals.ts
 * @description Core Web Vitals reporting to GA4.
 *
 * Measures: CLS, INP, FCP, LCP, TTFB
 * Reports each metric as a GA4 custom event with rating and value.
 *
 * Reference: https://web.dev/articles/vitals
 */

import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';
import type { Metric } from 'web-vitals';
import { trackWebVital } from './events';
import { analyticsLog } from './core';
import { ANALYTICS_CONFIG } from './config';

// ─────────────────────────────────────────────────────────────────────────────
// Metric Rating Thresholds (Google's recommended values)
// ─────────────────────────────────────────────────────────────────────────────

function getRating(metric: Metric): string {
  return metric.rating;
}

// ─────────────────────────────────────────────────────────────────────────────
// Report Handler
// ─────────────────────────────────────────────────────────────────────────────

function reportMetric(metric: Metric): void {
  const payload = {
    metric_name: metric.name,
    metric_value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    metric_rating: getRating(metric),
    metric_id: metric.id,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  };

  analyticsLog.info(`Web Vital: ${metric.name} = ${payload.metric_value} (${payload.metric_rating})`, payload);
  trackWebVital(payload);
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Registers all Web Vitals observers.
 * Call once on app mount (handled by AnalyticsProvider).
 * Each metric is observed once per page load.
 */
export function initWebVitals(): void {
  if (!ANALYTICS_CONFIG.features.webVitals) return;

  try {
    onCLS(reportMetric);
    onINP(reportMetric);
    onFCP(reportMetric);
    onLCP(reportMetric);
    onTTFB(reportMetric);
    analyticsLog.info('Web Vitals observers registered (CLS, INP, FCP, LCP, TTFB)');
  } catch (err) {
    analyticsLog.error('Failed to register Web Vitals observers', err);
  }
}

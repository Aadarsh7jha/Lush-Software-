/**
 * @file config.ts
 * @description Centralized analytics configuration.
 * All environment variables are resolved here — the rest of the analytics
 * system imports from this file, never from import.meta.env directly.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Environment Detection
// ─────────────────────────────────────────────────────────────────────────────

const IS_DEV = import.meta.env.DEV;
const IS_PROD = import.meta.env.PROD;

// ─────────────────────────────────────────────────────────────────────────────
// GA4 Analytics Configuration Object
// ─────────────────────────────────────────────────────────────────────────────

export const ANALYTICS_CONFIG = {
  /**
   * GA4 Measurement ID (e.g. "G-XXXXXXXXXX").
   * Pulled from VITE_GA_MEASUREMENT_ID env variable.
   * Falls back to empty string to prevent runtime crashes if not set.
   */
  measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID as string ?? '',

  /**
   * Master switch. Set VITE_ANALYTICS_ENABLED=true in production .env.
   * Keeps local development clean and free from polluting real GA data.
   */
  enabled: import.meta.env.VITE_ANALYTICS_ENABLED === 'true',

  /**
   * Debug mode: logs all analytics calls to the console.
   * Automatically forced off in production builds.
   */
  debug: IS_DEV && import.meta.env.VITE_ANALYTICS_DEBUG === 'true',

  /**
   * GA4 test mode: events are validated but NOT sent to GA servers.
   * If true, the gtag.js script is NOT loaded to prevent polluting production data.
   * Set VITE_GA_TEST_MODE=false in your .env to enable real tracking in dev.
   */
  testMode: import.meta.env.VITE_GA_TEST_MODE === 'false' ? false : IS_DEV,

  /**
   * Disable automatic page view tracking on GA4 init — we handle this
   * manually in usePageTracking for full SPA route-change coverage.
   */
  sendPageViewOnInit: false,

  /**
   * Cookie domain — set to 'auto' for GA4 to detect automatically.
   * Override with your domain in production if needed.
   */
  cookieDomain: 'auto' as string,

  /**
   * Cookie expiry in seconds. Default: 2 years (63072000).
   */
  cookieExpires: 63072000,

  /** Scroll depth milestones to track (percentage). */
  scrollDepthMilestones: [25, 50, 75, 90] as const,

  /** Minimum engagement time (ms) before firing an engagement event. */
  minEngagementMs: 5000,

  /** Flags for feature toggling specific tracking capabilities. */
  features: {
    // Existing
    pageTracking: true,
    scrollDepth: true,
    sessionTracking: true,
    webVitals: true,
    consentMode: true,
    errorTracking: true,
    // Behavioral Intelligence (new)
    rageClickDetection: true,
    deadClickDetection: true,
    outboundLinkTracking: true,
    copyTracking: true,
    idleDetection: true,
    formAbandonTracking: true,
    sectionDwellTracking: true,
    sessionQualityScoring: true,
    userJourneyTracking: true,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Validation (warns in dev if misconfigured)
// ─────────────────────────────────────────────────────────────────────────────

if (IS_PROD && !ANALYTICS_CONFIG.measurementId) {
  console.warn(
    '[Analytics] ⚠ VITE_GA_MEASUREMENT_ID is not set. ' +
    'Analytics will be disabled in production. ' +
    'Add it to your .env file.'
  );
}

export type AnalyticsConfig = typeof ANALYTICS_CONFIG;

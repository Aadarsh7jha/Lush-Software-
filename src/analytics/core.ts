/**
 * @file core.ts
 * @description GA4 initialization, debug logging, and lifecycle management.
 *
 * Key behaviors:
 * - Singleton initialization — safe to call multiple times (no double-init).
 * - Uses react-ga4's testMode in development so events aren't sent to GA.
 * - Debug logger only fires in dev + when VITE_ANALYTICS_DEBUG=true.
 * - Validates measurement ID before attempting initialization.
 */

import ReactGA from 'react-ga4';
import { ANALYTICS_CONFIG } from './config';

// ─────────────────────────────────────────────────────────────────────────────
// Singleton Guard
// ─────────────────────────────────────────────────────────────────────────────

let _initialized = false;

// ─────────────────────────────────────────────────────────────────────────────
// Debug Logger
// ─────────────────────────────────────────────────────────────────────────────

const PREFIX = '%c[Analytics]';
const STYLE_INFO = 'color:#0776FC;font-weight:bold;';
const STYLE_WARN = 'color:#f59e0b;font-weight:bold;';
const STYLE_ERROR = 'color:#ef4444;font-weight:bold;';

export const analyticsLog = {
  info: (message: string, data?: unknown) => {
    if (!ANALYTICS_CONFIG.debug) return;
    if (data !== undefined) {
      console.log(PREFIX, STYLE_INFO, `ℹ ${message}`, data);
    } else {
      console.log(PREFIX, STYLE_INFO, `ℹ ${message}`);
    }
  },
  warn: (message: string, data?: unknown) => {
    if (!ANALYTICS_CONFIG.debug) return;
    if (data !== undefined) {
      console.warn(PREFIX, STYLE_WARN, `⚠ ${message}`, data);
    } else {
      console.warn(PREFIX, STYLE_WARN, `⚠ ${message}`);
    }
  },
  error: (message: string, data?: unknown) => {
    // Errors always log, even in production (but not to GA)
    if (data !== undefined) {
      console.error(PREFIX, STYLE_ERROR, `✖ ${message}`, data);
    } else {
      console.error(PREFIX, STYLE_ERROR, `✖ ${message}`);
    }
  },
  event: (eventName: string, payload?: unknown) => {
    if (!ANALYTICS_CONFIG.debug) return;
    console.log(
      PREFIX,
      STYLE_INFO,
      `→ Event: ${eventName}`,
      payload ?? {}
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Initialize GA4. Safe to call multiple times — only initializes once.
 *
 * @returns true if initialization succeeded, false otherwise.
 */
export function initAnalytics(): boolean {
  // Guard: already initialized
  if (_initialized) {
    analyticsLog.warn('initAnalytics() called more than once — skipping.');
    return true;
  }

  // Guard: analytics disabled via env flag
  if (!ANALYTICS_CONFIG.enabled) {
    analyticsLog.warn(
      'Analytics is disabled (VITE_ANALYTICS_ENABLED != "true"). ' +
      'Events will be logged to console only in debug mode.'
    );
    _initialized = true; // Mark as initialized to suppress repeated warnings
    return false;
  }

  // Guard: missing measurement ID
  if (!ANALYTICS_CONFIG.measurementId || !ANALYTICS_CONFIG.measurementId.startsWith('G-')) {
    analyticsLog.error(
      'Invalid or missing VITE_GA_MEASUREMENT_ID. ' +
      'Analytics will not function. Expected format: G-XXXXXXXXXX'
    );
    return false;
  }

  try {
    ReactGA.initialize(ANALYTICS_CONFIG.measurementId, {
      testMode: ANALYTICS_CONFIG.testMode,
      gaOptions: {
        cookieDomain: ANALYTICS_CONFIG.cookieDomain,
        cookieExpires: ANALYTICS_CONFIG.cookieExpires,
        anonymizeIp: true,
      },
      gtagOptions: {
        // Disable auto page_view — we track manually for full SPA control
        send_page_view: ANALYTICS_CONFIG.sendPageViewOnInit,
        // Enable debug view in GA4 DebugView when in test mode
        debug_mode: ANALYTICS_CONFIG.testMode,
      },
    });

    _initialized = true;
    analyticsLog.info(
      `Initialized with ID: ${ANALYTICS_CONFIG.measurementId}` +
      (ANALYTICS_CONFIG.testMode ? ' [TEST MODE — no real data sent]' : '')
    );
    return true;
  } catch (err) {
    analyticsLog.error('Failed to initialize GA4', err);
    return false;
  }
}

/**
 * Returns true if GA4 has been successfully initialized and is enabled.
 */
export function isAnalyticsReady(): boolean {
  return _initialized && ANALYTICS_CONFIG.enabled;
}

/**
 * Returns the underlying ReactGA instance for advanced use cases.
 * Prefer using the typed event helpers in events.ts instead.
 */
export function getGA(): typeof ReactGA {
  return ReactGA;
}

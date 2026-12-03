/**
 * @file consent.ts
 * @description Google Consent Mode v2 implementation.
 *
 * Architecture:
 * - Default state is "denied" for all non-essential storage.
 * - User consent is persisted in localStorage.
 * - On app load, saved consent is restored before GA4 initializes.
 * - `gtag('consent', 'update', ...)` is called when user changes preference.
 *
 * Reference: https://developers.google.com/tag-platform/security/guides/consent
 */

import type { ConsentSettings, ConsentState } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const CONSENT_STORAGE_KEY = 'et_analytics_consent';
const CONSENT_VERSION = 'v1'; // Bump this to force re-consent after policy changes

// ─────────────────────────────────────────────────────────────────────────────
// Internal: gtag() consent bridge
// gtag is injected by react-ga4 — we call it directly here for consent ops.
// ─────────────────────────────────────────────────────────────────────────────

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Safely calls gtag. If gtag is not yet defined (script not loaded),
 * it stubs it and pushes to dataLayer so the signals are processed 
 * as soon as the GA4 library initializes
 */
function callGtag(...args: unknown[]): void {
  if (typeof window === 'undefined') return;

  // Initialize dataLayer if it doesn't exist
  window.dataLayer = window.dataLayer || [];

  // Initialize gtag stub if it doesn't exist
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }

  window.gtag(...args);
}

// ─────────────────────────────────────────────────────────────────────────────
// Default Consent State (GDPR-safe: all denied by default)
// ─────────────────────────────────────────────────────────────────────────────

const DENIED_STATE: ConsentSettings = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted', // Always grant for security-critical features
};

const GRANTED_STATE: ConsentSettings = {
  analytics_storage: 'granted',
  ad_storage: 'denied',        // Only grant ad tracking if you run paid ads
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  personalization_storage: 'granted',
  security_storage: 'granted',
};

// ─────────────────────────────────────────────────────────────────────────────
// Stored Consent Shape
// ─────────────────────────────────────────────────────────────────────────────

interface StoredConsent {
  version: string;
  /** ISO timestamp when consent was given */
  timestamp: string;
  state: ConsentState;
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Call ONCE before GA4 initializes to set the default consent state.
 * This must be called as early as possible in the app lifecycle.
 */
export function setDefaultConsent(): void {
  callGtag('consent', 'default', DENIED_STATE);
}

/**
 * Returns the previously saved consent state from localStorage.
 * Returns null if the user has not yet made a choice, or if version changed.
 */
export function getSavedConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    // Invalidate if consent version changed (e.g. policy update)
    if (parsed.version !== CONSENT_VERSION) {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Returns true if the user has already made a consent decision.
 */
export function hasUserConsented(): boolean {
  return getSavedConsent() !== null;
}

/**
 * Returns true if the user has actively granted analytics consent.
 */
export function isAnalyticsConsented(): boolean {
  const saved = getSavedConsent();
  return saved?.state === 'granted';
}

/**
 * Restores and applies saved consent settings on app initialization.
 * Call after setDefaultConsent() but before GA4 init.
 */
export function restoreSavedConsent(): void {
  const saved = getSavedConsent();
  if (!saved) return;

  const settings = saved.state === 'granted' ? GRANTED_STATE : DENIED_STATE;
  callGtag('consent', 'update', settings);
}

/**
 * User granted consent. Updates gtag and persists choice.
 */
export function grantConsent(): void {
  callGtag('consent', 'update', GRANTED_STATE);
  const stored: StoredConsent = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    state: 'granted',
  };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
}

/**
 * User denied consent. Updates gtag and persists choice.
 */
export function denyConsent(): void {
  callGtag('consent', 'update', DENIED_STATE);
  const stored: StoredConsent = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    state: 'denied',
  };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
}

/**
 * Resets consent to "not-yet-decided" state.
 * Useful for "change preferences" functionality.
 */
export function resetConsent(): void {
  localStorage.removeItem(CONSENT_STORAGE_KEY);
  callGtag('consent', 'update', DENIED_STATE);
}

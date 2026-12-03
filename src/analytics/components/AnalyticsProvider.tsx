/**
 * @file components/AnalyticsProvider.tsx
 * @description Root analytics provider. Wraps the app to initialize GA4,
 * restore consent, register Web Vitals, global error handlers, event queue,
 * and activate all tracking + behavioral intelligence hooks.
 *
 * Initialization order (critical for correctness):
 * 1. Consent Mode v2 defaults (must be BEFORE GA4 init)
 * 2. Restore saved consent from localStorage
 * 3. Initialize GA4 (singleton)
 * 4. Initialize Web Vitals (after GA4)
 * 5. Initialize global error handlers
 * 6. Initialize event retry queue (online listener)
 * 7. Register session quality reporting (on page exit)
 * 8. All behavioral tracking hooks (via useAnalytics)
 *
 * Place this INSIDE <BrowserRouter> since the analytics hooks use useLocation.
 */

import { useEffect, type ReactNode } from 'react';
import { initAnalytics, analyticsLog } from '../core';
import { setDefaultConsent, restoreSavedConsent } from '../consent';
import { initWebVitals } from '../web-vitals';
import { useAnalytics } from '../hooks/useAnalytics';
import { ANALYTICS_CONFIG } from '../config';
import { initGlobalErrorHandlers } from '../errors/globalErrorHandlers';
import { initEventQueue } from '../queue/EventQueue';
import { reportSessionQuality } from '../session/sessionScore';

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  useEffect(() => {
    // ── Step 1: Set Consent Mode v2 DEFAULTS ────────────────────────────────
    if (ANALYTICS_CONFIG.features.consentMode) {
      setDefaultConsent();
      analyticsLog.info('Consent Mode v2 defaults applied.');
    }

    // ── Step 2: Restore previously saved consent ─────────────────────────────
    restoreSavedConsent();

    // ── Step 3: Initialize GA4 ───────────────────────────────────────────────
    const success = initAnalytics();

    if (success) {
      // ── Step 4: Register Web Vitals ────────────────────────────────────────
      initWebVitals();

      // ── Step 5: Register global JS error handlers ─────────────────────────
      if (ANALYTICS_CONFIG.features.errorTracking) {
        initGlobalErrorHandlers();
      }
    }

    // ── Step 6: Initialize event retry queue ─────────────────────────────────
    const cleanupQueue = initEventQueue();

    // ── Step 7: Report session quality on page exit ──────────────────────────
    if (ANALYTICS_CONFIG.features.sessionQualityScoring) {
      const handleExit = () => reportSessionQuality();
      window.addEventListener('beforeunload', handleExit);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') reportSessionQuality();
      });
    }

    analyticsLog.info('✓ Lush Software Development Analytics Engine initialized.');

    return () => {
      cleanupQueue();
    };
  }, []); // Run once on mount only

  // ── Step 8: All behavioral tracking hooks (route-aware) ───────────────────
  useAnalytics();

  return <>{children}</>;
}

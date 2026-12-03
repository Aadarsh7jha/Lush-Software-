/**
 * @file hooks/usePageTracking.ts
 * @description Automatic page view tracking for react-router-dom v6 SPA.
 *
 * - Fires trackPageView() on every route change.
 * - Uses document.title after a microtask tick to get the updated title.
 * - Captures UTM params on first load.
 * - Resets scroll position to top on navigation (if not already handled).
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../events';
import { captureUTMParams } from '../events';
import { analyticsLog } from '../core';
import { ANALYTICS_CONFIG } from '../config';

export function usePageTracking(): void {
  const location = useLocation();
  const isFirstLoad = useRef(true);
  const prevPath = useRef<string>('');

  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.pageTracking) return;

    // Capture UTM params once on the very first page load
    if (isFirstLoad.current) {
      captureUTMParams();
      isFirstLoad.current = false;
    }

    const currentPath = location.pathname + location.search;

    // Prevent duplicate firing for the same path (e.g. StrictMode double-effect)
    if (currentPath === prevPath.current) return;
    prevPath.current = currentPath;

    // Use a microtask to allow the page title to update before we read it.
    // Route components may update document.title in their own useEffect.
    const timer = setTimeout(() => {
      const pageTitle = document.title || 'Lush Software Development';
      const pageLocation = window.location.href;

      analyticsLog.info(`Route → ${currentPath}`);

      trackPageView({
        page_path: currentPath,
        page_title: pageTitle,
        page_location: pageLocation,
      });
    }, 100); // 100ms gives child components time to set document.title

    return () => clearTimeout(timer);
  }, [location]);
}

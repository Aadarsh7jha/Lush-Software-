/**
 * @file behavioral/useCopyTracking.ts
 * @description Tracks text selection and copy events.
 *
 * Why this matters:
 * - Users copy content that is valuable to them (addresses, pricing, quotes)
 * - Copy events indicate high intent and content resonance
 * - More reliable than hover tracking as it signals genuine interest
 *
 * Privacy:
 * - Only captures the FIRST 100 characters of selected text
 * - The actual clipboard content is never accessed
 * - Character count is captured (not the full text)
 *
 * Events fired:
 * - 'text_copy' — user pressed Ctrl+C / Cmd+C after selecting text
 */

import { useEffect } from 'react';
import { trackCopyEvent } from '../events';
import { ANALYTICS_CONFIG } from '../config';

// Debounce: avoid rapid-fire events if user copies multiple times
const COPY_DEBOUNCE_MS = 2000;

export function useCopyTracking(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.copyTracking) return;

    let lastCopyAt = 0;

    const handleCopy = (): void => {
      const now = Date.now();
      if (now - lastCopyAt < COPY_DEBOUNCE_MS) return;
      lastCopyAt = now;

      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) return;

      const fullText = selection.toString();
      if (!fullText || fullText.trim().length < 3) return; // Skip accidental selections

      // Privacy-safe truncation to 100 chars
      const text_preview = fullText.trim().slice(0, 100);

      trackCopyEvent({
        text_preview,
        text_length: fullText.length,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener('copy', handleCopy, { passive: true });
    return () => document.removeEventListener('copy', handleCopy);
  }, []);
}

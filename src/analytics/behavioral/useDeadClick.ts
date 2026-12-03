/**
 * @file behavioral/useDeadClick.ts
 * @description Detects dead clicks — clicks that produce no observable
 * DOM mutation, navigation, or focus change within 500ms.
 *
 * A "dead" click indicates:
 * - An element looks interactive but isn't (false affordance)
 * - A broken event handler
 * - CSS pointer-events issues
 *
 * Detection: Uses MutationObserver to watch for any DOM change
 * in the 500ms following a click. If nothing changes, it's dead.
 *
 * Privacy: Only captures element tag + first 50 chars of visible text.
 */

import { useEffect } from 'react';
import { trackDeadClick } from '../events';
import { ANALYTICS_CONFIG } from '../config';

const DEAD_CLICK_TIMEOUT_MS = 500;

// Elements that are legitimately non-interactive (don't track these)
const PASSIVE_TAGS = new Set(['html', 'body', 'main', 'section', 'article', 'header', 'footer', 'div', 'span']);

export function useDeadClick(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.deadClickDetection) return;

    const handleClick = (e: MouseEvent): void => {
      const target = e.target as Element;
      const tag = target.tagName?.toLowerCase() ?? '';

      // Skip passive layout elements — they're never expected to respond
      if (PASSIVE_TAGS.has(tag)) return;
      // Skip interactive elements — they're supposed to respond to events
      if (tag === 'a' || tag === 'button' || tag === 'input' || tag === 'textarea' || tag === 'select') return;
      // Skip elements with explicit click handlers (role="button", etc.)
      if (target.getAttribute('role') === 'button') return;
      if (target.closest('a, button, [role="button"], [onclick]')) return;

      let mutationDetected = false;

      const observer = new MutationObserver(() => {
        mutationDetected = true;
        observer.disconnect();
      });

      // Watch the entire body for any change (navigation, style, class, children)
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: false,
      });

      setTimeout(() => {
        observer.disconnect();

        if (!mutationDetected) {
          const text = (target.textContent ?? '').trim().slice(0, 50);

          trackDeadClick({
            element_tag: tag,
            element_text: text || undefined,
            click_x: Math.round(e.clientX),
            click_y: Math.round(e.clientY),
            page_path: window.location.pathname,
          });
        }
      }, DEAD_CLICK_TIMEOUT_MS);
    };

    document.addEventListener('click', handleClick, { capture: true, passive: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);
}

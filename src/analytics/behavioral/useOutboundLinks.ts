/**
 * @file behavioral/useOutboundLinks.ts
 * @description Tracks clicks on external (outbound) links.
 *
 * Uses global click delegation on the document — zero per-element overhead.
 * Detects links by checking if href starts with http/https and does NOT
 * belong to the current domain.
 *
 * Signals:
 * - Where users leave the site (competitor comparison, social proof)
 * - Which external resources they find valuable (LinkedIn, Dribbble, etc.)
 * - Navigation intent signals for funnel analysis
 */

import { useEffect } from 'react';
import { trackOutboundLink } from '../events';
import { ANALYTICS_CONFIG } from '../config';

function getClosestAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (!target) return null;
  return (target as Element).closest('a');
}

function isOutbound(href: string): boolean {
  try {
    const url = new URL(href, window.location.origin);
    return url.hostname !== window.location.hostname && (
      url.protocol === 'http:' || url.protocol === 'https:'
    );
  } catch {
    return false;
  }
}

function getLinkLocation(anchor: HTMLAnchorElement): string {
  // Try to classify where on the page the link is
  if (anchor.closest('header, nav')) return 'navbar';
  if (anchor.closest('footer')) return 'footer';
  if (anchor.closest('[data-section]')) {
    return anchor.closest('[data-section]')?.getAttribute('data-section') ?? 'body';
  }
  return 'body';
}

export function useOutboundLinks(): void {
  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.outboundLinkTracking) return;

    const handleClick = (e: MouseEvent): void => {
      const anchor = getClosestAnchor(e.target);
      if (!anchor) return;

      const href = anchor.href;
      if (!href || !isOutbound(href)) return;

      const linkText = anchor.textContent?.trim().slice(0, 100) ?? '';
      const location = getLinkLocation(anchor);

      trackOutboundLink({
        link_url: href,
        link_text: linkText || undefined,
        link_location: location,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener('click', handleClick, { capture: true, passive: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);
}

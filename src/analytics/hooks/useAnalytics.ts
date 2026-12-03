/**
 * @file hooks/useAnalytics.ts
 * @description Master analytics hook that composes ALL tracking hooks.
 *
 * Architecture:
 * - Called exactly ONCE inside AnalyticsProvider.
 * - Hooks are executed in dependency order (session hooks first).
 * - Each hook manages its own setup/teardown lifecycle.
 * - No shared mutable state between hooks (each is self-contained).
 * - Adding a new behavior = add one import + one function call here.
 */

// ── Existing tracking hooks ────────────────────────────────────────────────
import { usePageTracking } from './usePageTracking';
import { useScrollDepth } from './useScrollDepth';
import { useSessionTracking } from './useSessionTracking';

// ── Behavioral Intelligence hooks ──────────────────────────────────────────
import { useRageClick } from '../behavioral/useRageClick';
import { useDeadClick } from '../behavioral/useDeadClick';
import { useOutboundLinks } from '../behavioral/useOutboundLinks';
import { useCopyTracking } from '../behavioral/useCopyTracking';
import { useIdleDetection } from '../behavioral/useIdleDetection';
import { useFormAbandonment } from '../behavioral/useFormAbandonment';
import { useSectionDwellTime } from '../behavioral/useSectionDwellTime';

// ── SEO Intelligence hooks ─────────────────────────────────────────────────
import { useOrganicTraffic } from '../seo/useOrganicTraffic';
import { useLandingPage } from '../seo/useLandingPage';
import { useSearchIntent } from '../seo/useSearchIntent';

/**
 * Composes all analytics tracking hooks.
 * Must be called inside a component that is a child of <BrowserRouter>.
 *
 * Execution order:
 * 1. Core: page, scroll, session
 * 2. SEO: organic traffic, landing page, search intent
 * 3. Behavioral: rage/dead clicks, links, copy, idle, forms, sections
 */
export function useAnalytics(): void {
  // ── Core tracking (must run first for session context) ───────────────────
  usePageTracking();
  useScrollDepth();
  useSessionTracking();

  // ── SEO Intelligence (run before behavioral for source attribution) ──────
  useOrganicTraffic();
  useLandingPage();
  useSearchIntent();

  // ── Behavioral Intelligence ───────────────────────────────────────────────
  useRageClick();
  useDeadClick();
  useOutboundLinks();
  useCopyTracking();
  useIdleDetection();
  useFormAbandonment();
  useSectionDwellTime();
}


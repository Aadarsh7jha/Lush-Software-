/**
 * @file analytics/index.ts
 * @description Public barrel export for the complete analytics module.
 *
 * Import everything analytics-related from this single entry point.
 * Never import directly from internal files in application code.
 *
 * @example
 * import { trackCTAClick, trackFormSubmit, AnalyticsProvider, ErrorBoundary } from '@/analytics';
 */

// ── Components ──────────────────────────────────────────────────────────────
export { AnalyticsProvider } from './components/AnalyticsProvider';
export { ConsentBanner } from './components/ConsentBanner';

// ── Error Infrastructure ─────────────────────────────────────────────────────
export { ErrorBoundary } from './errors/ErrorBoundary';

// ── Hooks ─────────────────────────────────────────────────────────────────────
export { useAnalytics } from './hooks/useAnalytics';
export { usePageTracking } from './hooks/usePageTracking';
export { useScrollDepth } from './hooks/useScrollDepth';
export { useSessionTracking } from './hooks/useSessionTracking';
// Behavioral Intelligence hooks
export { useRageClick } from './behavioral/useRageClick';
export { useDeadClick } from './behavioral/useDeadClick';
export { useOutboundLinks } from './behavioral/useOutboundLinks';
export { useCopyTracking } from './behavioral/useCopyTracking';
export { useIdleDetection } from './behavioral/useIdleDetection';
export { useFormAbandonment } from './behavioral/useFormAbandonment';
export { useSectionDwellTime } from './behavioral/useSectionDwellTime';
// SEO Intelligence hooks
export { useOrganicTraffic, isOrganicSession } from './seo/useOrganicTraffic';
export { useLandingPage, getLandingPage } from './seo/useLandingPage';
export { useSearchIntent, getSessionIntent } from './seo/useSearchIntent';
export type { SearchIntent } from './seo/useSearchIntent';
// Debug Panel
export { SEODebugPanel } from './components/SEODebugPanel';

// ── Event Trackers ───────────────────────────────────────────────────────────
export {
  trackEvent,
  trackPageView,
  trackScrollDepth,
  trackEngagement,
  trackCTAClick,
  trackButtonClick,
  trackVideoPlay,
  trackFormStart,
  trackFormSubmit,
  trackFormError,
  trackContactFormConversion,
  trackLeadGenerated,
  trackFunnelStep,
  trackServiceInterest,
  trackError,
  trackWebVital,
  trackPerformanceMetric,
  captureUTMParams,
  // Behavioral Intelligence
  trackRageClick,
  trackDeadClick,
  trackOutboundLink,
  trackCopyEvent,
  trackIdle,
  trackFormAbandonment,
  trackSectionDwell,
  trackSessionQuality,
  trackUserJourney,
} from './events';

// ── Consent ──────────────────────────────────────────────────────────────────
export {
  grantConsent,
  denyConsent,
  resetConsent,
  hasUserConsented,
  isAnalyticsConsented,
  getSavedConsent,
} from './consent';

// ── Session Intelligence ──────────────────────────────────────────────────────
export {
  reportSessionQuality,
  updateScrollDepth,
  addEngagementTime,
  incrementInteraction,
} from './session/sessionScore';
export { recordJourneyStep, getJourney, getJourneyLength } from './session/userJourney';

// ── Event Queue ───────────────────────────────────────────────────────────────
export { enqueueEvent, flushEventQueue } from './queue/EventQueue';

// ── Core ─────────────────────────────────────────────────────────────────────
export { isAnalyticsReady, analyticsLog } from './core';

// ── Config (read-only) ───────────────────────────────────────────────────────
export { ANALYTICS_CONFIG } from './config';

// ── Types ─────────────────────────────────────────────────────────────────────
export type {
  GA4EventName,
  AnyEventPayload,
  ConsentSettings,
  ConsentState,
  PageViewPayload,
  ScrollDepthPayload,
  CtaClickPayload,
  FormStartPayload,
  FormSubmitPayload,
  FormErrorPayload,
  FormAbandonPayload,
  LeadGeneratedPayload,
  FunnelStepPayload,
  ServiceInterestPayload,
  UserEngagementPayload,
  AppErrorPayload,
  WebVitalPayload,
  PerformanceMetricPayload,
  UTMPayload,
  RageClickPayload,
  DeadClickPayload,
  OutboundLinkPayload,
  CopyEventPayload,
  IdlePayload,
  SectionDwellPayload,
  SessionQualityPayload,
  UserJourneyPayload,
} from './types';

/**
 * @file events.ts
 * @description Centralized, typed event tracking functions.
 *
 * All analytics tracking calls in the app should go through this file.
 * Each function is strongly typed, validated, and logged in debug mode.
 *
 * Architecture pattern: every public function:
 *   1. Guards against analytics being disabled/uninitialized.
 *   2. Logs the event via analyticsLog (dev only).
 *   3. Sends the event via ReactGA.
 */

import ReactGA from 'react-ga4';
import { analyticsLog, isAnalyticsReady } from './core';
import type {
  AppErrorPayload,
  CtaClickPayload,
  FunnelStepPayload,
  FormErrorPayload,
  FormStartPayload,
  FormSubmitPayload,
  FormAbandonPayload,
  LeadGeneratedPayload,
  PageViewPayload,
  PerformanceMetricPayload,
  ScrollDepthPayload,
  ServiceInterestPayload,
  UserEngagementPayload,
  UTMPayload,
  WebVitalPayload,
  RageClickPayload,
  DeadClickPayload,
  OutboundLinkPayload,
  CopyEventPayload,
  IdlePayload,
  SectionDwellPayload,
  SessionQualityPayload,
  UserJourneyPayload,
  GA4EventName,
  AnyEventPayload,
} from './types';


// ─────────────────────────────────────────────────────────────────────────────
// Core: Generic typed event sender
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The lowest-level event function. All specific trackers call this.
 * Can be used for any custom event not covered by the specific helpers.
 */
export function trackEvent(
  eventName: GA4EventName | string,
  payload?: AnyEventPayload
): void {
  analyticsLog.event(eventName, payload);

  if (!isAnalyticsReady()) return;

  try {
    if (payload) {
      ReactGA.event(eventName as string, payload as Record<string, unknown>);
    } else {
      ReactGA.event(eventName as string);
    }
  } catch (err) {
    analyticsLog.error(`Failed to send event "${eventName}"`, err);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track a page view. Called automatically by usePageTracking on route change.
 * Can also be called manually for modals, overlays, or virtual page views.
 */
export function trackPageView(payload: PageViewPayload): void {
  analyticsLog.info(`Page View: ${payload.page_path} — "${payload.page_title}"`);

  if (!isAnalyticsReady()) return;

  try {
    ReactGA.send({
      hitType: 'pageview',
      page: payload.page_path,
      title: payload.page_title,
      ...(payload.page_location ? { location: payload.page_location } : {}),
    });
  } catch (err) {
    analyticsLog.error('Failed to send pageview', err);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Engagement Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track scroll depth milestone (25%, 50%, 75%, 90%).
 */
export function trackScrollDepth(payload: ScrollDepthPayload): void {
  trackEvent('scroll_depth', payload);
}

/**
 * Track user engagement time (fired when user leaves/backgrounds the page).
 */
export function trackEngagement(payload: UserEngagementPayload): void {
  trackEvent('user_engagement', payload);
}

// ─────────────────────────────────────────────────────────────────────────────
// CTA / UI Interaction Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track any call-to-action click (buttons, links).
 *
 * @example
 * trackCTAClick({ cta_label: "Let's Talk", cta_location: "hero" })
 */
export function trackCTAClick(payload: CtaClickPayload): void {
  trackEvent('cta_click', payload);
}

/**
 * Track a generic button click when a specific CTA type doesn't apply.
 */
export function trackButtonClick(label: string, location: string): void {
  trackEvent('button_click', { label, location });
}

/**
 * Track a video play action.
 */
export function trackVideoPlay(videoTitle: string, location: string): void {
  trackEvent('video_play', { video_title: videoTitle, location });
}

// ─────────────────────────────────────────────────────────────────────────────
// Form Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track when a user starts filling out a form (first field focus).
 */
export function trackFormStart(payload: FormStartPayload): void {
  trackEvent('form_start', payload);
}

/**
 * Track a successful form submission.
 */
export function trackFormSubmit(payload: FormSubmitPayload): void {
  trackEvent('form_submit', payload);
}

/**
 * Track a form validation error (e.g. invalid email).
 */
export function trackFormError(payload: FormErrorPayload): void {
  trackEvent('form_error', payload);
}

/**
 * Track a contact form submission as a conversion event.
 * This is a high-value event — use this in addition to trackFormSubmit.
 */
export function trackContactFormConversion(
  services: string[],
  value?: number
): void {
  trackEvent('contact_form_submit', {
    event_category: 'conversion',
    services: services.join(', '),
    value: value ?? 0,
    currency: 'USD',
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Lead & Funnel Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track a lead generation event (high-value conversion).
 * Use after a successful form submit or inquiry.
 */
export function trackLeadGenerated(payload: LeadGeneratedPayload): void {
  trackEvent('lead_generated', {
    ...payload,
    currency: payload.currency ?? 'USD',
    value: payload.value ?? 0,
  });
}

/**
 * Track a step in a multi-step funnel.
 */
export function trackFunnelStep(payload: FunnelStepPayload): void {
  trackEvent('funnel_step', payload);
}

/**
 * Track user interest in a specific service.
 */
export function trackServiceInterest(payload: ServiceInterestPayload): void {
  trackEvent('service_interest', payload);
}

// ─────────────────────────────────────────────────────────────────────────────
// Error Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track an application error.
 *
 * @param message - Human-readable error message
 * @param isFatal - Whether the error crashed the app
 */
export function trackError(
  message: string,
  isFatal = false,
  stack?: string
): void {
  const payload: AppErrorPayload = {
    error_message: message.substring(0, 200), // GA4 has parameter length limits
    is_fatal: isFatal,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    ...(stack ? { error_stack: stack.substring(0, 500) } : {}),
  };
  trackEvent('app_error', payload);
}

// ─────────────────────────────────────────────────────────────────────────────
// Performance Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track a Web Vitals metric.
 */
export function trackWebVital(payload: WebVitalPayload): void {
  trackEvent('web_vital', payload);
}

/**
 * Track a generic performance metric.
 */
export function trackPerformanceMetric(payload: PerformanceMetricPayload): void {
  trackEvent('performance_metric', payload);
}

// ─────────────────────────────────────────────────────────────────────────────
// Marketing / UTM Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extract UTM parameters from the current URL and send them as an event.
 * Call this once on app load (handled by AnalyticsProvider).
 */
export function captureUTMParams(): void {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const utm: UTMPayload = {};

  const utmKeys = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
  ] as const;

  let hasUTM = false;
  for (const key of utmKeys) {
    const value = params.get(key);
    if (value) {
      utm[key] = value;
      hasUTM = true;
    }
  }

  if (hasUTM) {
    analyticsLog.info('UTM parameters detected', utm);
    trackEvent('utm_captured', utm);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Behavioral Intelligence Tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track a rage click — repeated rapid clicks on a non-responding element.
 * Threshold: 3+ clicks within 2s in the same region.
 * Indicates user frustration with unresponsive UI.
 */
export function trackRageClick(payload: RageClickPayload): void {
  trackEvent('rage_click', payload);
}

/**
 * Track a dead click — a click that produces no visible DOM response.
 * Indicates broken UI elements or confusing non-interactive content.
 */
export function trackDeadClick(payload: DeadClickPayload): void {
  trackEvent('dead_click', payload);
}

/**
 * Track clicks on external (outbound) links.
 * Measures where users are navigating away from the site.
 */
export function trackOutboundLink(payload: OutboundLinkPayload): void {
  trackEvent('outbound_link_click', payload);
}

/**
 * Track text copy events (Ctrl+C / context menu).
 * Note: Only the first 100 chars are captured for privacy safety.
 * Indicates high-value content that resonates with users.
 */
export function trackCopyEvent(payload: CopyEventPayload): void {
  trackEvent('text_copy', payload);
}

/**
 * Track user idle periods (30s+ of inactivity).
 * Distinguishes genuinely engaged sessions from passive/abandoned ones.
 */
export function trackIdle(payload: IdlePayload): void {
  trackEvent('user_idle', payload);
}

/**
 * Track form abandonment — the user started a form but left without submitting.
 * @param payload - Includes the last field touched and time spent.
 */
export function trackFormAbandonment(payload: FormAbandonPayload): void {
  trackEvent('form_abandon', payload);
}

/**
 * Track how long a user spends in a specific page section.
 * Uses IntersectionObserver for accurate, performant measurement.
 */
export function trackSectionDwell(payload: SectionDwellPayload): void {
  // Only track meaningful dwell times (>3 seconds)
  if (payload.dwell_time_ms < 3000) return;
  trackEvent('section_dwell', payload);
}

/**
 * Track the Session Quality Score on page exit.
 * Composite score: scroll depth + engagement time + interactions + pages visited.
 */
export function trackSessionQuality(payload: SessionQualityPayload): void {
  trackEvent('session_quality', payload);
}

/**
 * Track the user's navigation journey across pages.
 * Fired on each route change with the full path history.
 */
export function trackUserJourney(payload: UserJourneyPayload): void {
  trackEvent('user_journey', payload);
}

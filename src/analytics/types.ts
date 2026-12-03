/**
 * @file types.ts
 * @description TypeScript-safe event schemas for all GA4 analytics events.
 * Every tracked event must have a corresponding type here.
 * This is the single source of truth for the analytics event contract.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Consent Types
// ─────────────────────────────────────────────────────────────────────────────

export type ConsentState = 'granted' | 'denied';

export interface ConsentSettings {
  analytics_storage: ConsentState;
  ad_storage: ConsentState;
  ad_user_data: ConsentState;
  ad_personalization: ConsentState;
  functionality_storage: ConsentState;
  personalization_storage: ConsentState;
  security_storage: ConsentState;
}

// ─────────────────────────────────────────────────────────────────────────────
// GA4 Event Name Registry
// All custom event names used in this app — keeps naming consistent.
// ─────────────────────────────────────────────────────────────────────────────

export type GA4EventName =
  // Navigation
  | 'page_view'
  | 'route_change'
  // Engagement
  | 'scroll_depth'
  | 'session_start'
  | 'user_engagement'
  | 'time_on_page'
  // CTA / UI
  | 'cta_click'
  | 'button_click'
  | 'link_click'
  | 'video_play'
  // Forms
  | 'form_start'
  | 'form_submit'
  | 'form_error'
  | 'form_abandon'
  | 'contact_form_submit'
  // Lead / Funnel
  | 'lead_generated'
  | 'funnel_step'
  | 'service_interest'
  // Behavioral Intelligence
  | 'rage_click'
  | 'dead_click'
  | 'outbound_link_click'
  | 'text_copy'
  | 'user_idle'
  | 'section_dwell'
  | 'session_quality'
  | 'user_journey'
  // SEO Intelligence
  | 'organic_session_start'
  | 'organic_return_visit'
  | 'landing_page_view'
  | 'landing_page_first_interaction'
  | 'landing_page_exit'
  | 'search_intent_detected'
  // Errors & Performance
  | 'app_error'
  | 'app_crash'
  | 'unhandled_error'
  | 'web_vital'
  | 'performance_metric'
  // Marketing
  | 'utm_captured'
  | 'campaign_view'
  // Blog Analytics
  | 'blog_post_create'
  | 'blog_post_save'
  | 'blog_post_publish'
  | 'blog_post_delete'
  | 'blog_editor_session'
  | 'blog_seo_score'
  | 'blog_image_upload'
  | 'blog_slash_command'
  | 'blog_code_copy'
  | 'blog_tag_add'
  | 'blog_read_time';

// ─────────────────────────────────────────────────────────────────────────────
// Event Payload Schemas
// ─────────────────────────────────────────────────────────────────────────────

export interface PageViewPayload {
  /** e.g. "/contact" */
  page_path: string;
  /** e.g. "Contact Us — Get In Touch" */
  page_title: string;
  /** Full URL */
  page_location?: string;
}

export interface RouteChangePayload {
  from_path: string;
  to_path: string;
}

export interface ScrollDepthPayload {
  /** e.g. 25, 50, 75, 90 */
  depth_percent: number;
  page_path: string;
}

export interface CtaClickPayload {
  /** Human-readable label: "Let's Talk", "Get Started", etc. */
  cta_label: string;
  /** Where on the page: "hero", "navbar", "pricing", "footer" */
  cta_location: string;
  /** Optional destination path */
  destination?: string;
}

export interface FormStartPayload {
  form_name: string;
  page_path: string;
}

export interface FormSubmitPayload {
  form_name: string;
  /** Services selected by the user */
  services?: string[];
  /** Estimated lead value (optional) */
  value?: number;
}

export interface FormErrorPayload {
  form_name: string;
  /** The field that failed validation */
  field_name: string;
  error_type: string;
}

export interface LeadGeneratedPayload {
  /** Where the lead came from: "contact_form", "pricing_page", etc. */
  lead_source: string;
  services?: string[];
  /** Estimated deal value */
  value?: number;
  currency?: string;
}

export interface FunnelStepPayload {
  funnel_name: string;
  step_name: string;
  step_number: number;
  total_steps?: number;
}

export interface ServiceInterestPayload {
  service_name: string;
  interaction_type: 'view' | 'click' | 'inquiry';
}

export interface UserEngagementPayload {
  /** Time spent on page in milliseconds */
  engagement_time_msec: number;
  page_path: string;
}

export interface AppErrorPayload {
  error_message: string;
  error_stack?: string;
  /** Whether the error caused the app to crash */
  is_fatal: boolean;
  page_path: string;
}

export interface WebVitalPayload {
  /** Metric name: CLS, INP, FCP, LCP, TTFB */
  metric_name: string;
  /** Metric value in appropriate units */
  metric_value: number;
  /** "good" | "needs-improvement" | "poor" */
  metric_rating: string;
  metric_id: string;
  page_path: string;
}

export interface PerformanceMetricPayload {
  metric_name: string;
  metric_value: number;
  metric_unit: 'ms' | 'bytes' | 'score';
}

export interface UTMPayload {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Behavioral Intelligence Payloads (new)
// ─────────────────────────────────────────────────────────────────────────────

export interface RageClickPayload {
  /** CSS selector or element tag for identification */
  element_tag: string;
  element_text?: string;
  /** Number of rapid clicks detected */
  click_count: number;
  /** Approximate X coordinate on page */
  click_x: number;
  /** Approximate Y coordinate on page */
  click_y: number;
  page_path: string;
}

export interface DeadClickPayload {
  element_tag: string;
  element_text?: string;
  click_x: number;
  click_y: number;
  page_path: string;
}

export interface OutboundLinkPayload {
  /** The full destination URL */
  link_url: string;
  /** Visible text of the link */
  link_text?: string;
  /** Where on the page the link was clicked */
  link_location: string;
  page_path: string;
}

export interface CopyEventPayload {
  /** First 100 chars of selected text (privacy-safe truncation) */
  text_preview: string;
  /** Character count of the full selection */
  text_length: number;
  page_path: string;
}

export interface IdlePayload {
  /** How long the user was idle in ms */
  idle_duration_ms: number;
  page_path: string;
}

export interface FormAbandonPayload {
  form_name: string;
  /** The last field the user interacted with before leaving */
  last_field?: string;
  /** How long the user spent on the form in ms */
  time_on_form_ms: number;
  page_path: string;
}

export interface SectionDwellPayload {
  /** data-section attribute or section element id */
  section_id: string;
  section_name?: string;
  /** Time spent in the section in ms */
  dwell_time_ms: number;
  page_path: string;
}

export interface SessionQualityPayload {
  /** Composite quality score 0–100 */
  quality_score: number;
  /** Sub-scores for debugging */
  scroll_score: number;
  engagement_score: number;
  interaction_score: number;
  pages_score: number;
  /** Total pages visited in the session */
  pages_visited: number;
  /** Total session duration in ms */
  session_duration_ms: number;
  page_path: string;
}

export interface UserJourneyPayload {
  /** Ordered list of paths visited this session */
  journey: string[];
  /** Number of pages in the journey */
  step_count: number;
  /** Path that brought the user here */
  previous_path: string | null;
  current_path: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Union of all payloads — used by the generic trackEvent() function
// ─────────────────────────────────────────────────────────────────────────────

export type AnyEventPayload =
  | PageViewPayload
  | RouteChangePayload
  | ScrollDepthPayload
  | CtaClickPayload
  | FormStartPayload
  | FormSubmitPayload
  | FormErrorPayload
  | FormAbandonPayload
  | LeadGeneratedPayload
  | FunnelStepPayload
  | ServiceInterestPayload
  | UserEngagementPayload
  | AppErrorPayload
  | WebVitalPayload
  | PerformanceMetricPayload
  | UTMPayload
  | RageClickPayload
  | DeadClickPayload
  | OutboundLinkPayload
  | CopyEventPayload
  | IdlePayload
  | SectionDwellPayload
  | SessionQualityPayload
  | UserJourneyPayload
  | import('./blog').BlogPostCreatePayload
  | import('./blog').BlogPostSavePayload
  | import('./blog').BlogPostPublishPayload
  | import('./blog').BlogPostDeletePayload
  | import('./blog').BlogEditorSessionPayload
  | import('./blog').BlogSeoScorePayload
  | import('./blog').BlogImageUploadPayload
  | import('./blog').BlogSlashCommandPayload
  | import('./blog').BlogCodeCopyPayload
  | import('./blog').BlogTagAddPayload
  | import('./blog').BlogReadTimePayload
  | Record<string, unknown>;

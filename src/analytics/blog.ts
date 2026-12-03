/**
 * @file blog.ts
 * @description Blog-specific GA4 event tracking functions.
 *
 * All blog content events go through this module.
 * Events follow the GA4 recommended naming convention (snake_case).
 */

import { trackEvent } from './events';

// ─────────────────────────────────────────────────────────────────────────────
// Payload Types
// ─────────────────────────────────────────────────────────────────────────────

export interface BlogPostCreatePayload {
  post_title?: string;
}

export interface BlogPostSavePayload {
  post_id: string;
  post_title: string;
  post_status: 'draft' | 'published';
  word_count: number;
  save_type: 'auto' | 'manual';
}

export interface BlogPostPublishPayload {
  post_id: string;
  post_title: string;
  post_slug: string;
  word_count: number;
  read_time_min: number;
  tag_count: number;
  has_cover_image: boolean;
  seo_grade: 'A' | 'B' | 'C' | 'D';
  seo_score: number;
}

export interface BlogPostDeletePayload {
  post_id: string;
  post_title: string;
  post_status: 'draft' | 'published';
}

export interface BlogEditorSessionPayload {
  post_id?: string;
  post_title?: string;
  session_duration_sec: number;
  word_count_start: number;
  word_count_end: number;
  words_written: number;
}

export interface BlogSeoScorePayload {
  post_id?: string;
  post_slug?: string;
  seo_score: number;
  seo_grade: 'A' | 'B' | 'C' | 'D';
  has_focus_keyword: boolean;
  keyword_density?: number;
  missing_fields: string;
}

export interface BlogImageUploadPayload {
  post_id?: string;
  upload_source: 'file' | 'url';
  image_type?: string;
}

export interface BlogSlashCommandPayload {
  command_title: string;
  command_category: string;
  post_id?: string;
}

export interface BlogCodeCopyPayload {
  language?: string;
  code_length: number;
  post_id?: string;
}

export interface BlogTagAddPayload {
  tag_name: string;
  total_tags: number;
  post_id?: string;
}

export interface BlogReadTimePayload {
  post_id: string;
  read_time_min: number;
  word_count: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Event Trackers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Track when a new blog post is started (editor opened with no post).
 */
export function trackBlogPostCreate(payload: BlogPostCreatePayload = {}): void {
  trackEvent('blog_post_create', payload);
}

/**
 * Track a blog post save (auto-save or manual). High-frequency — debounced upstream.
 */
export function trackBlogPostSave(payload: BlogPostSavePayload): void {
  trackEvent('blog_post_save', payload);
}

/**
 * Track a blog post publish (status changed to "published").
 * High-value conversion event — includes full SEO snapshot.
 */
export function trackBlogPostPublish(payload: BlogPostPublishPayload): void {
  trackEvent('blog_post_publish', {
    ...payload,
    event_category: 'content',
  });
}

/**
 * Track a blog post deletion.
 */
export function trackBlogPostDelete(payload: BlogPostDeletePayload): void {
  trackEvent('blog_post_delete', payload);
}

/**
 * Track how long the editor was open and how many words were written.
 * Fire this when the editor is closed / navigated away from.
 */
export function trackBlogEditorSession(payload: BlogEditorSessionPayload): void {
  trackEvent('blog_editor_session', payload);
}

/**
 * Track the SEO score snapshot when a post is saved or published.
 * Lets you correlate content quality with traffic over time.
 */
export function trackBlogSeoScore(payload: BlogSeoScorePayload): void {
  trackEvent('blog_seo_score', payload);
}

/**
 * Track an image upload inside the editor.
 */
export function trackBlogImageUpload(payload: BlogImageUploadPayload): void {
  trackEvent('blog_image_upload', payload);
}

/**
 * Track which slash commands are used most often in the editor.
 */
export function trackBlogSlashCommand(payload: BlogSlashCommandPayload): void {
  trackEvent('blog_slash_command', payload);
}

/**
 * Track when a code block is copied.
 */
export function trackBlogCodeCopy(payload: BlogCodeCopyPayload): void {
  trackEvent('blog_code_copy', payload);
}

/**
 * Track when a tag is added to a post.
 */
export function trackBlogTagAdd(payload: BlogTagAddPayload): void {
  trackEvent('blog_tag_add', payload);
}

/**
 * Track the estimated read time of a published post.
 */
export function trackBlogReadTime(payload: BlogReadTimePayload): void {
  trackEvent('blog_read_time', payload);
}

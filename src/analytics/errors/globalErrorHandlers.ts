/**
 * @file errors/globalErrorHandlers.ts
 * @description Global JS error capture via window.onerror and unhandledrejection.
 *
 * Catches:
 * - Synchronous JS errors thrown outside React's tree
 * - Unhandled Promise rejections
 *
 * These are sent to GA4 via trackError() and are distinct from the
 * React ErrorBoundary (which catches render-phase errors).
 *
 * Call initGlobalErrorHandlers() once in AnalyticsProvider.
 */

import { trackError } from '../events';
import { analyticsLog } from '../core';

// ─────────────────────────────────────────────────────────────────────────────
// Filter: Skip noisy, non-actionable browser errors
// ─────────────────────────────────────────────────────────────────────────────

const IGNORED_MESSAGES = [
  'ResizeObserver loop limit exceeded',
  'ResizeObserver loop completed',
  'Non-Error promise rejection captured',
  'ChunkLoadError',
  'Loading chunk',
  'Network request failed',
  'Script error.', // Cross-origin script errors (no info available)
];

function shouldIgnore(message: string): boolean {
  return IGNORED_MESSAGES.some(ignored =>
    message.toLowerCase().includes(ignored.toLowerCase())
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Handlers
// ─────────────────────────────────────────────────────────────────────────────

function handleGlobalError(
  message: string | Event,
  source?: string,
  lineno?: number,
  colno?: number,
  error?: Error
): void {
  const msg = typeof message === 'string' ? message : 'Unknown script error';
  if (shouldIgnore(msg)) return;

  const location = source ? `${source}:${lineno}:${colno}` : 'unknown';
  analyticsLog.error(`Global JS Error [${location}]: ${msg}`, error);

  trackError(
    `${msg} (at ${location})`,
    false, // Non-fatal — app is still running
    error?.stack
  );
}

function handleUnhandledRejection(event: PromiseRejectionEvent): void {
  const reason = event.reason;
  const message =
    reason instanceof Error
      ? reason.message
      : typeof reason === 'string'
      ? reason
      : 'Unhandled Promise rejection';

  if (shouldIgnore(message)) return;

  analyticsLog.error('Unhandled Promise rejection:', reason);

  trackError(
    message,
    false,
    reason instanceof Error ? reason.stack : undefined
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Init / Cleanup
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Register global error handlers.
 * Returns a cleanup function for use in React useEffect.
 */
export function initGlobalErrorHandlers(): () => void {
  window.onerror = handleGlobalError;
  window.addEventListener('unhandledrejection', handleUnhandledRejection);

  analyticsLog.info('Global error handlers registered.');

  return () => {
    window.onerror = null;
    window.removeEventListener('unhandledrejection', handleUnhandledRejection);
  };
}

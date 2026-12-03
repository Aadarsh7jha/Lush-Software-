/**
 * @file queue/EventQueue.ts
 * @description Resilient analytics event queue with retry logic.
 *
 * Purpose: If GA4 fails to send an event (network offline, race condition,
 * init not complete yet), this queue stores it in sessionStorage and retries
 * automatically when the browser comes back online.
 *
 * Architecture:
 * - Lightweight singleton (no external dependencies).
 * - Uses sessionStorage (cleared on tab close — privacy safe).
 * - Listens to the browser's `online` event to flush queued events.
 * - Maximum queue size: 50 events (prevents unbounded storage growth).
 */

import { trackEvent } from '../events';
import { analyticsLog } from '../core';
import type { GA4EventName, AnyEventPayload } from '../types';

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const QUEUE_STORAGE_KEY = 'et_analytics_queue';
const MAX_QUEUE_SIZE = 50;

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface QueuedEvent {
  eventName: GA4EventName | string;
  payload?: AnyEventPayload;
  timestamp: number;
  retryCount: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Queue Operations
// ─────────────────────────────────────────────────────────────────────────────

function readQueue(): QueuedEvent[] {
  try {
    const raw = sessionStorage.getItem(QUEUE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QueuedEvent[]) : [];
  } catch {
    return [];
  }
}

function writeQueue(events: QueuedEvent[]): void {
  try {
    sessionStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(events));
  } catch {
    // sessionStorage full or blocked — silently fail
  }
}

function clearQueue(): void {
  try {
    sessionStorage.removeItem(QUEUE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Add a failed event to the retry queue.
 * If the queue is full (50 events), the oldest event is dropped.
 */
export function enqueueEvent(
  eventName: GA4EventName | string,
  payload?: AnyEventPayload
): void {
  const queue = readQueue();

  if (queue.length >= MAX_QUEUE_SIZE) {
    // Drop oldest event to make room
    queue.shift();
    analyticsLog.warn(`Event queue full — oldest event dropped.`);
  }

  queue.push({ eventName, payload, timestamp: Date.now(), retryCount: 0 });
  writeQueue(queue);
  analyticsLog.info(`Event queued for retry: ${eventName}`);
}

/**
 * Flush all queued events by re-sending them.
 * Called automatically when the browser comes back online.
 */
export function flushEventQueue(): void {
  const queue = readQueue();
  if (queue.length === 0) return;

  analyticsLog.info(`Flushing ${queue.length} queued events...`);
  clearQueue();

  for (const event of queue) {
    // Skip events older than 30 minutes — no longer meaningful
    if (Date.now() - event.timestamp > 30 * 60 * 1000) {
      analyticsLog.warn(`Dropping stale queued event: ${event.eventName}`);
      continue;
    }
    trackEvent(event.eventName, event.payload);
  }
}

/**
 * Initialize the online event listener for queue flushing.
 * Call once from AnalyticsProvider on mount.
 */
export function initEventQueue(): () => void {
  const handleOnline = () => {
    analyticsLog.info('Browser back online — flushing event queue.');
    flushEventQueue();
  };

  window.addEventListener('online', handleOnline);
  return () => window.removeEventListener('online', handleOnline);
}

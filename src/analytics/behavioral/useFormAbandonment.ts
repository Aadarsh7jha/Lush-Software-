/**
 * @file behavioral/useFormAbandonment.ts
 * @description Tracks form abandonment — when a user starts filling a form
 * but navigates away without submitting.
 *
 * Industry fact: 68% of users who start a web form don't complete it.
 * Tracking the last field touched pinpoints exactly where users drop off.
 *
 * Detection:
 * - Listens to focus/input events on form fields to mark form as "started"
 * - Tracks which field was last interacted with
 * - On beforeunload / visibilitychange (hidden) — fires if form was started
 *   but not submitted
 *
 * Usage:
 * Forms must have a data-form-name attribute for identification:
 *   <form data-form-name="contact">
 *
 * Automatic detection without any per-form configuration.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackFormAbandonment } from '../events';
import { ANALYTICS_CONFIG } from '../config';

interface FormState {
  formName: string;
  lastField: string;
  startTime: number;
  submitted: boolean;
}

// Global store — survives re-renders
const activeFormStates = new Map<HTMLFormElement, FormState>();

export function useFormAbandonment(): void {
  const location = useLocation();
  const isMonitoringRef = useRef(false);

  useEffect(() => {
    if (!ANALYTICS_CONFIG.features.formAbandonTracking) return;
    if (isMonitoringRef.current) return;
    isMonitoringRef.current = true;

    // ── Detect form field interactions ──────────────────────────────────────
    const handleFocusin = (e: FocusEvent): void => {
      const field = e.target as HTMLElement;
      const form = field.closest('form');
      if (!form) return;

      const formName = form.getAttribute('data-form-name') ??
        form.getAttribute('id') ??
        form.getAttribute('aria-label') ??
        'unnamed';

      const fieldName = (field as HTMLInputElement).name ||
        field.getAttribute('aria-label') ||
        field.tagName.toLowerCase();

      if (!activeFormStates.has(form)) {
        activeFormStates.set(form, {
          formName,
          lastField: fieldName,
          startTime: Date.now(),
          submitted: false,
        });
      } else {
        const state = activeFormStates.get(form)!;
        state.lastField = fieldName;
      }
    };

    // ── Detect submissions (form is not abandoned) ──────────────────────────
    const handleSubmit = (e: Event): void => {
      const form = e.target as HTMLFormElement;
      const state = activeFormStates.get(form);
      if (state) state.submitted = true;
    };

    // ── Flush abandonment on page exit ─────────────────────────────────────
    const flushAbandonedForms = (): void => {
      for (const [, state] of activeFormStates) {
        if (!state.submitted) {
          trackFormAbandonment({
            form_name: state.formName,
            last_field: state.lastField || undefined,
            time_on_form_ms: Date.now() - state.startTime,
            page_path: window.location.pathname,
          });
        }
      }
    };

    const handleVisibilityChange = (): void => {
      if (document.visibilityState === 'hidden') {
        flushAbandonedForms();
      }
    };

    document.addEventListener('focusin', handleFocusin, { passive: true });
    document.addEventListener('submit', handleSubmit, { capture: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', flushAbandonedForms);

    return () => {
      document.removeEventListener('focusin', handleFocusin);
      document.removeEventListener('submit', handleSubmit, { capture: true });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', flushAbandonedForms);
      isMonitoringRef.current = false;
    };
  }, []);

  // ── Reset form states on route change ────────────────────────────────────
  useEffect(() => {
    activeFormStates.clear();
  }, [location.pathname]);
}

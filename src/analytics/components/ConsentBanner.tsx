/**
 * @file components/ConsentBanner.tsx
 * @description Minimal, accessible GDPR/cookie consent banner.
 *
 * - Appears once until the user makes a choice.
 * - Persists the choice via the consent module.
 * - Styled with Tailwind CSS — non-intrusive bottom bar design.
 * - Animated slide-in/out for polished UX.
 * - Includes a "Privacy Policy" link (update href to your actual policy page).
 */

import { useState, useEffect } from 'react';
import { hasUserConsented, grantConsent, denyConsent } from '../consent';
import { analyticsLog } from '../core';

export function ConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    // Show the banner only if user hasn't decided yet
    if (!hasUserConsented()) {
      // Small delay for better perceived performance
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = (withDelay = false) => {
    setIsAnimatingOut(true);
    setTimeout(() => setIsVisible(false), withDelay ? 300 : 200);
  };

  const handleAccept = () => {
    grantConsent();
    analyticsLog.info('User granted analytics consent.');
    dismiss();
  };

  const handleDecline = () => {
    denyConsent();
    analyticsLog.info('User declined analytics consent.');
    dismiss();
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className={`
        fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md
        z-[9999] transition-all duration-300 ease-out
        ${isAnimatingOut
          ? 'opacity-0 translate-y-4'
          : 'opacity-100 translate-y-0'
        }
      `}
    >
      <div className="bg-[#111] text-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
        {/* Brand accent line */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#0776FC] to-[#3D9BFF]" />

        <div className="p-5 md:p-6">
          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0776FC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide text-white">
                We use cookies
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed mt-1">
                We use analytics cookies to understand how you use our site and improve your experience.
                No personal data is sold or shared.{' '}
                <a
                  href="/privacy"
                  className="text-[#3D9BFF] underline hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy ↗
                </a>
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleAccept}
              className="flex-1 bg-[#0776FC] hover:bg-[#0660d4] text-white text-xs font-bold tracking-widest uppercase py-2.5 px-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(7,118,252,0.4)]"
            >
              Accept
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold tracking-widest uppercase py-2.5 px-4 rounded-full border border-white/10 transition-all duration-200"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

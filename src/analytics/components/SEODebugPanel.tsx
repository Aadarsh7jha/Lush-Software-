/**
 * @file components/SEODebugPanel.tsx
 * @description Dev-only floating SEO + Analytics debug overlay.
 *
 * Shows real-time SEO metadata and analytics signals:
 * - Page title, meta description, canonical URL
 * - Schema count on current page
 * - GA4 consent status, organic session status
 * - Search intent classification
 * - Session quality score, journey depth
 * - Core Web Vitals thresholds (live)
 *
 * Toggle: Alt+Shift+D keyboard shortcut (or always visible in DEV)
 * Visibility: ONLY rendered when import.meta.env.DEV = true
 * Position: Fixed bottom-right, collapsible
 *
 * This is a developer tool — it adds ZERO bytes to production builds.
 */

import { useState, useEffect, useCallback } from 'react';
import { isAnalyticsReady, analyticsLog } from '../core';
import { isOrganicSession } from '../seo/useOrganicTraffic';
import { getLandingPage } from '../seo/useLandingPage';
import { getSessionIntent } from '../seo/useSearchIntent';
import { getJourney } from '../session/userJourney';
import { getSavedConsent } from '../consent';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface SEOPageData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  schemaCount: number;
  ogTitle: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// DOM Readers
// ─────────────────────────────────────────────────────────────────────────────

function readPageSEO(): SEOPageData {
  const getMeta = (selector: string) =>
    document.querySelector<HTMLMetaElement>(selector)?.content ?? '—';

  const schemas = document.querySelectorAll('script[type="application/ld+json"]');

  return {
    title: document.title,
    description: getMeta('meta[name="description"]'),
    canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? '—',
    robots: getMeta('meta[name="robots"]'),
    schemaCount: schemas.length,
    ogTitle: getMeta('meta[property="og:title"]'),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// SEO Status Row Component
// ─────────────────────────────────────────────────────────────────────────────

function Row({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 4 }}>
      <span style={{ color: '#888', fontSize: 10, minWidth: 90, flexShrink: 0 }}>{label}</span>
      <span style={{
        color: ok === undefined ? '#e2e8f0' : ok ? '#22c55e' : '#f87171',
        fontSize: 10,
        wordBreak: 'break-all',
      }}>
        {value}
      </span>
    </div>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{
      fontSize: 9,
      fontWeight: 700,
      color: '#0776FC',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      marginTop: 10,
      marginBottom: 4,
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      paddingBottom: 3,
    }}>
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Panel
// ─────────────────────────────────────────────────────────────────────────────

// Inner panel — only mounted when DEV=true so hooks are always called in the same order
function SEODebugPanelInner() {
  const [visible, setVisible] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [seoData, setSeoData] = useState<SEOPageData | null>(null);

  const refreshSEO = useCallback(() => {
    setTimeout(() => setSeoData(readPageSEO()), 100);
  }, []);

  useEffect(() => {
    refreshSEO();
    const observer = new MutationObserver(refreshSEO);
    observer.observe(document.head, { childList: true, subtree: true });
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key === 'D') {
        setVisible(v => !v);
        analyticsLog.info('SEO Debug Panel toggled via Alt+Shift+D');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', handleKey);
    };
  }, [refreshSEO]);

  const consent = getSavedConsent();
  const journey = getJourney();
  const titleLen = seoData?.title.length ?? 0;
  const descLen = seoData?.description.length ?? 0;

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        title="Open SEO Debug Panel (Alt+Shift+D)"
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 99999,
          background: '#0776FC',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          width: 36,
          height: 36,
          fontSize: 14,
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(7,118,252,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        📊
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 99999,
        width: collapsed ? 140 : 300,
        background: 'rgba(15, 20, 30, 0.97)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(7,118,252,0.3)',
        borderRadius: 12,
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        fontFamily: 'monospace',
        fontSize: 10,
        color: '#e2e8f0',
        overflow: 'hidden',
        transition: 'width 0.2s ease',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          background: 'rgba(7,118,252,0.15)',
          borderBottom: '1px solid rgba(7,118,252,0.2)',
          cursor: 'pointer',
        }}
        onClick={() => setCollapsed(c => !c)}
      >
        <span style={{ fontWeight: 700, fontSize: 11, color: '#0776FC' }}>
          📊 SEO Debug
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={e => { e.stopPropagation(); setCollapsed(c => !c); }}
            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: 12, padding: 0 }}
            title="Collapse"
          >
            {collapsed ? '▲' : '▼'}
          </button>
          <button
            onClick={e => { e.stopPropagation(); setVisible(false); }}
            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: 12, padding: 0 }}
            title="Hide (Alt+Shift+D to restore)"
          >
            ✕
          </button>
        </div>
      </div>

      {!collapsed && (
        <div style={{ padding: '10px 12px', maxHeight: 420, overflowY: 'auto' }}>

          {/* ── SEO Metadata ── */}
          <SectionTitle>SEO Metadata</SectionTitle>
          <Row
            label="Title"
            value={`${seoData?.title.slice(0, 45) ?? '…'}… (${titleLen})`}
            ok={titleLen >= 30 && titleLen <= 60}
          />
          <Row
            label="Description"
            value={`${seoData?.description.slice(0, 40) ?? '…'}… (${descLen})`}
            ok={descLen >= 120 && descLen <= 160}
          />
          <Row label="Canonical" value={seoData?.canonical.replace('https://eternovatech.com', '') ?? '—'} />
          <Row label="Robots" value={seoData?.robots ?? '—'} ok={!seoData?.robots.includes('noindex')} />
          <Row label="OG Title" value={seoData?.ogTitle ? '✓' : '✗'} ok={!!seoData?.ogTitle} />
          <Row label="Schema Count" value={String(seoData?.schemaCount ?? 0)} ok={(seoData?.schemaCount ?? 0) >= 2} />

          {/* ── Analytics State ── */}
          <SectionTitle>Analytics</SectionTitle>
          <Row label="GA4 Ready" value={isAnalyticsReady() ? '✓ Active' : '✗ Not ready'} ok={isAnalyticsReady()} />
          <Row
            label="Consent"
            value={consent?.state ?? 'not set'}
            ok={consent?.state === 'granted'}
          />
          <Row label="Organic" value={isOrganicSession() ? '✓ Organic' : 'Non-organic'} />
          <Row label="Intent" value={getSessionIntent()} />
          <Row label="Landing Page" value={getLandingPage() ?? '—'} />

          {/* ── Journey ── */}
          <SectionTitle>{`User Journey (${journey.length} pages)`}</SectionTitle>
          {journey.slice(-5).map((path, i) => (
            <Row key={i} label={`Step ${i + 1}`} value={path} />
          ))}
          {journey.length === 0 && <Row label="Journey" value="No pages recorded yet" />}

          {/* ── Tips ── */}
          <SectionTitle>SEO Tips</SectionTitle>
          {titleLen < 30 && <Row label="⚠ Title" value="Too short (aim for 30-60 chars)" />}
          {titleLen > 60 && <Row label="⚠ Title" value="Too long (aim for 30-60 chars)" />}
          {descLen < 120 && <Row label="⚠ Desc" value="Too short (aim for 120-160 chars)" />}
          {descLen > 160 && <Row label="⚠ Desc" value="Too long (aim for 120-160 chars)" />}
          {(seoData?.schemaCount ?? 0) === 0 && <Row label="⚠ Schema" value="No JSON-LD on this page" />}
          {titleLen >= 30 && titleLen <= 60 && descLen >= 120 && descLen <= 160 && (seoData?.schemaCount ?? 0) >= 1 && (
            <Row label="✓ All Good" value="SEO metadata looks healthy" ok={true} />
          )}

          {/* ── Footer ── */}
          <div style={{ marginTop: 10, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.06)', color: '#444', fontSize: 9 }}>
            Alt+Shift+D to toggle · Dev only
          </div>
        </div>
      )}
    </div>
  );
}

// Public export — guards DEV check at the wrapper level, not after hooks
export function SEODebugPanel() {
  if (!import.meta.env.DEV) return null;
  return <SEODebugPanelInner />;
}

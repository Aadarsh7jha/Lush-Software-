/**
 * @file errors/ErrorBoundary.tsx
 * @description React error boundary that captures component tree crashes
 * and reports them to GA4 as fatal app_error events.
 *
 * Usage:
 *   <ErrorBoundary>
 *     <Routes />
 *   </ErrorBoundary>
 *
 * When a child component throws during render/lifecycle, this:
 * 1. Tracks the crash as a fatal GA4 event
 * 2. Renders a branded fallback UI (not a blank screen)
 * 3. Provides a "Try Again" refresh button
 */

import { Component, type ReactNode, type ErrorInfo } from 'react';
import { trackError } from '../events';
import { analyticsLog } from '../core';

// ─────────────────────────────────────────────────────────────────────────────
// Props & State
// ─────────────────────────────────────────────────────────────────────────────

interface Props {
  children: ReactNode;
  /** Optional custom fallback. Receives the error for display. */
  fallback?: (error: Error) => ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Error Boundary
// ─────────────────────────────────────────────────────────────────────────────

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    const componentStack = info.componentStack ?? '';
    analyticsLog.error('React ErrorBoundary caught:', { error, info });

    // Track as FATAL — the app tree has crashed
    trackError(
      `[CRASH] ${error.message}`,
      true,
      `${error.stack ?? ''}\n\nComponent Stack:${componentStack}`
    );
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    // Use custom fallback if provided
    if (this.props.fallback && this.state.error) {
      return this.props.fallback(this.state.error);
    }

    // Default branded fallback UI
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F9F8F5',
          padding: '2rem',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        {/* Brand accent */}
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            backgroundColor: 'rgba(7, 118, 252, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0776FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111', marginBottom: '0.5rem' }}>
          Something went wrong
        </h1>
        <p style={{ color: '#666', marginBottom: '2rem', textAlign: 'center', maxWidth: 400 }}>
          We encountered an unexpected error. Our team has been notified automatically.
        </p>

        <button
          onClick={this.handleReset}
          style={{
            backgroundColor: '#0776FC',
            color: '#fff',
            border: 'none',
            padding: '0.75rem 2rem',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: '0.875rem',
            cursor: 'pointer',
            letterSpacing: '0.05em',
          }}
        >
          Refresh Page
        </button>

        {import.meta.env.DEV && this.state.error && (
          <pre
            style={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: '#FFF3F3',
              borderRadius: 8,
              fontSize: '0.75rem',
              color: '#c00',
              maxWidth: 600,
              overflow: 'auto',
              textAlign: 'left',
            }}
          >
            {this.state.error.toString()}
          </pre>
        )}
      </div>
    );
  }
}

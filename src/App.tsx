import './index.css'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useLocation } from 'react-router-dom'

import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { AnalyticsProvider } from './analytics'
import { ConsentBanner } from './analytics'
import { ErrorBoundary } from './analytics'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

// ── Cursor glow lives at App level ─────────────────────────────────────────────
function App() {
  useEffect(() => {
    const cursor = document.createElement('div')
    cursor.id = 'cursor-glow'
    cursor.style.cssText = `
      position: fixed;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(7, 118, 252, 0.08) 0%, transparent 70%);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `
    document.body.appendChild(cursor)

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.8, ease: 'power2.out' })
    }
    window.addEventListener('mousemove', moveCursor)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      cursor.remove()
    }
  }, [])

  return (
    <AnalyticsProvider>
      <ScrollProgress />
      <ConsentBanner />
      <ErrorBoundary>
        <AppShell />
      </ErrorBoundary>
    </AnalyticsProvider>
  )
}

import { useRoutes } from 'react-router-dom'
import { routes } from './routes'

// ── AppShell: conditionally hides Navbar/Footer on /admin ─────────────────────
function AppShell() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const routing = useRoutes(routes)

  return (
    <div className={`min-h-screen bg-cream ${isAdmin ? '' : 'overflow-hidden'}`}>
      {!isAdmin && (
        <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-gray-200/30">
          <Navbar />
        </header>
      )}

      {routing}

      {!isAdmin && <Footer />}
    </div>
  )
}

// ── Scroll progress bar ────────────────────────────────────────────────────────
function ScrollProgress() {
  const location = useLocation()

  useEffect(() => {
    let progressBar = document.getElementById('scroll-progress') as HTMLDivElement | null
    if (!progressBar) {
      progressBar = document.createElement('div')
      progressBar.id = 'scroll-progress'
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #0776FC, #3D9BFF);
        z-index: 10000;
        border-radius: 0 2px 2px 0;
        transition: width 0.1s linear;
      `
      document.body.appendChild(progressBar)
    }

    progressBar.style.width = '0%'

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()

      const bar = document.getElementById('scroll-progress') as HTMLDivElement | null
      if (!bar) return

      const st = ScrollTrigger.create({
        id: 'page-progress',
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          bar.style.width = `${self.progress * 100}%`
        },
      })

      ;(window as unknown as Record<string, unknown>).__progressST = st
    })

    return () => {
      cancelAnimationFrame(rafId)
      const st = (window as unknown as Record<string, unknown>).__progressST as ScrollTrigger | undefined
      if (st) st.kill()
    }
  }, [location.pathname])

  return null
}

export default App

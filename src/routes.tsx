/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from 'react'
import type { RouteObject } from 'react-router-dom'
import { Home } from './pages/Home' // Keep Home eager

const AboutUs = lazy(() => import('./pages/AboutUs').then(m => ({ default: m.AboutUs })))
const ContactUs = lazy(() => import('./pages/ContactUs').then(m => ({ default: m.ContactUs })))
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })))
const WebDesignService = lazy(() => import('./pages/WebDesignService').then(m => ({ default: m.WebDesignService })))
const MobileAppService = lazy(() => import('./pages/MobileAppService').then(m => ({ default: m.MobileAppService })))
const DigitalMarketingService = lazy(() => import('./pages/DigitalMarketingService').then(m => ({ default: m.DigitalMarketingService })))
const BrandIdentityService = lazy(() => import('./pages/BrandIdentityService').then(m => ({ default: m.BrandIdentityService })))
const UiUxDesignService = lazy(() => import('./pages/UiUxDesignService').then(m => ({ default: m.UiUxDesignService })))
const Projects = lazy(() => import('./pages/Projects').then(m => ({ default: m.Projects })))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })))
const Blog = lazy(() => import('./pages/Blog').then(m => ({ default: m.Blog })))
const BlogPost = lazy(() => import('./pages/BlogPost').then(m => ({ default: m.BlogPost })))
const Admin = lazy(() => import('./pages/Admin').then(m => ({ default: m.Admin })))
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })))

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center">Loading...</div>}>{children}</Suspense>
}

export const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <SuspenseWrapper><AboutUs /></SuspenseWrapper> },
  { path: "/contact", element: <SuspenseWrapper><ContactUs /></SuspenseWrapper> },
  { path: "/services", element: <SuspenseWrapper><Services /></SuspenseWrapper> },
  { path: "/services/web-design", element: <SuspenseWrapper><WebDesignService /></SuspenseWrapper> },
  { path: "/services/mobile-app-development", element: <SuspenseWrapper><MobileAppService /></SuspenseWrapper> },
  { path: "/services/digital-marketing", element: <SuspenseWrapper><DigitalMarketingService /></SuspenseWrapper> },
  { path: "/services/brand-identity", element: <SuspenseWrapper><BrandIdentityService /></SuspenseWrapper> },
  { path: "/services/ui-ux-design", element: <SuspenseWrapper><UiUxDesignService /></SuspenseWrapper> },
  { path: "/projects", element: <SuspenseWrapper><Projects /></SuspenseWrapper> },
  { path: "/privacy", element: <SuspenseWrapper><PrivacyPolicy /></SuspenseWrapper> },
  { path: "/blog", element: <SuspenseWrapper><Blog /></SuspenseWrapper> },
  { path: "/blog/:slug", element: <SuspenseWrapper><BlogPost /></SuspenseWrapper> },
  { path: "/admin", element: <SuspenseWrapper><Admin /></SuspenseWrapper> },
  { path: "*", element: <SuspenseWrapper><NotFound /></SuspenseWrapper> }
]
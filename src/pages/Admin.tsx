import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import gsap from 'gsap'
import { SEO } from '../components/SEO'
import {
  getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost,
  type BlogPost
} from '../utils/blogData'
import { isSupabaseConfigured } from '../utils/supabase'
import { NotionEditor, type NotionEditorRef } from '../components/NotionEditor'
import {
  LayoutDashboard, FileText, Plus, LogOut, Search, ChevronLeft,
  ChevronRight, Eye, Trash2, Edit3, CheckCircle, Clock, AlertCircle,
  BarChart3, BookOpen, Zap, Globe, Tag, Image,
  Save, Send, Settings, X, Check, Menu, ArrowLeft, TrendingUp,
  Activity, Shield, Hash, RefreshCw, Link2
} from 'lucide-react'

// G��G��G�� Static credentials G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
const ADMIN_USER = 'sachin rai'
const ADMIN_PASS = 'sar678200'

// G��G��G�� Advanced Fetcher Hooks G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��

/** Publishing trends: how many posts were published per day (last 14 days) */
function usePublishingTrends(posts: BlogPost[]) {
  return useMemo(() => {
    const days = 14
    const today = new Date()
    const points: { date: string; count: number }[] = []
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      const count = posts.filter(p => {
        const pd = new Date(p.createdAt).toISOString().slice(0, 10)
        return pd === key && p.status === 'published'
      }).length
      points.push({ date: key, count })
    }
    return points
  }, [posts])
}

/** Tag cloud: each tag with usage count */
function useTagCloud(posts: BlogPost[]) {
  return useMemo(() => {
    const map: Record<string, number> = {}
    posts.forEach(p => p.tags.forEach(t => { map[t] = (map[t] || 0) + 1 }))
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([tag, count]) => ({ tag, count }))
  }, [posts])
}

/** Content health: per-post SEO quality score */
function useContentHealth(posts: BlogPost[]) {
  return useMemo(() => {
    return posts.map(p => {
      let score = 0
      if (p.title?.length >= 10) score += 15
      if (p.slug) score += 10
      if (p.excerpt?.length >= 60) score += 15
      if (p.coverImage) score += 15
      if ((p.metaTitle?.length ?? 0) >= 20) score += 15
      if ((p.metaDescription?.length ?? 0) >= 60) score += 15
      if (p.tags?.length > 0) score += 10
      const wc = p.content?.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length ?? 0
      if (wc >= 300) score += 5
      return {
        id: p.id, title: p.title, slug: p.slug, score,
        status: p.status,
        grade: score >= 80 ? 'A' : score >= 60 ? 'B' : score >= 40 ? 'C' : 'D',
        color: score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : score >= 40 ? '#f97316' : '#ef4444',
      }
    }).sort((a, b) => a.score - b.score)
  }, [posts])
}

/** Draft health: drafts that haven't been touched in 7+ days */
function useDraftHealth(posts: BlogPost[]) {
  const ONE_WEEK = 7 * 24 * 60 * 60 * 1000
  return useMemo(() => {
    // eslint-disable-next-line react-hooks/purity
    const now = Date.now()
    return posts
      .filter(p => p.status === 'draft')
      .map(p => {
        const age = now - new Date(p.updatedAt ?? p.createdAt).getTime()
        const daysOld = Math.floor(age / (1000 * 60 * 60 * 24))
        return { ...p, daysOld, stale: age > ONE_WEEK }
      })
      .sort((a, b) => b.daysOld - a.daysOld)
  }, [posts, ONE_WEEK])
}

/** Activity feed: last 8 create/update events inferred from posts */
function useActivityFeed(posts: BlogPost[]) {
  return useMemo(() => {
    const feed: { id: string; title: string; action: string; when: Date; status: BlogPost['status'] }[] = []
    posts.forEach(p => {
      feed.push({ id: p.id + '-c', title: p.title, action: 'Created', when: new Date(p.createdAt), status: p.status })
      if (p.updatedAt && p.updatedAt !== p.createdAt) {
        feed.push({ id: p.id + '-u', title: p.title, action: 'Updated', when: new Date(p.updatedAt), status: p.status })
      }
    })
    return feed.sort((a, b) => b.when.getTime() - a.when.getTime()).slice(0, 8)
  }, [posts])
}

function timeAgo(date: Date): string {
  const s = Math.floor((Date.now() - date.getTime()) / 1000)
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago` 
}

// G��G��G�� SVG Sparkline G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function Sparkline({ data, color = '#0776FC' }: { data: number[]; color?: string }) {
  const w = 200, h = 48
  const max = Math.max(...data, 1)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - (v / max) * (h - 8) - 4
    return `${x},${y}`
  }).join(' ')
  const area = `${pts} ${w},${h} 0,${h}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.22} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#sg)" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
      {data.map((v, i) => (
        <circle key={i} cx={(i / (data.length - 1)) * w} cy={h - (v / max) * (h - 8) - 4}
          r={v > 0 ? 3.5 : 0} fill={color} stroke="white" strokeWidth={1.5} />
      ))}
    </svg>
  )
}

// G��G��G�� Slug generator G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
const slugify = (str: string) =>
  str.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '')

// G��G��G�� Word count from HTML G�� read time G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
const calcReadTime = (html: string) => {
  const text = html.replace(/<[^>]*>/g, ' ').trim()
  const words = text.split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

const wordCount = (html: string) =>
  html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length

// G��G��G�� Empty form state G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
const emptyForm = (): Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & {
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  canonicalUrl: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  ogImage: string;
  twitterImage: string;
  categories: string[];
} => ({
  title: '', slug: '', excerpt: '', content: '',
  coverImage: '', tags: [], readTime: '3 min read',
  status: 'draft', author: 'Lush Software Development Team',
  metaTitle: '', metaDescription: '',
  focusKeyword: '', canonicalUrl: '',
  robotsIndex: true, robotsFollow: true,
  ogImage: '', twitterImage: '',
  categories: []
})

// G��G��G�� Toast G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
type ToastType = 'success' | 'error' | 'info' | 'warning'
function Toast({ msg, type, onClose }: { msg: string; type: ToastType; onClose: () => void }) {
  const icons = {
    success: <CheckCircle size={16} className="text-emerald-400" />,
    error: <AlertCircle size={16} className="text-red-400" />,
    info: <Zap size={16} className="text-blue-400" />,
    warning: <AlertCircle size={16} className="text-amber-400" />,
  }
  const borders = { success: 'border-emerald-500/30', error: 'border-red-500/30', info: 'border-blue-500/30', warning: 'border-amber-500/30' }
  return (
    <div className={`fixed bottom-6 right-6 z-200 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl text-[13px] font-semibold animate-[slideUp_0.3s_ease-out] border ${borders[type]}`}
      style={{ background: '#FFFFFF', color: '#111111', backdropFilter: 'blur(20px)' }}>
      {icons[type]}
      <span>{msg}</span>
      <button onClick={onClose} className="ml-2 opacity-50 hover:opacity-100 transition-opacity"><X size={14} /></button>
    </div>
  )
}

// G��G��G�� Confirm Dialog G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function ConfirmDialog({ title, message, onConfirm, onCancel }: {
  title: string; message: string; onConfirm: () => void; onCancel: () => void
}) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
      <div className="rounded-3xl border p-8 max-w-md w-full shadow-2xl" style={{ background: '#FFFFFF', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
          <Trash2 size={20} className="text-red-400" />
        </div>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#111111' }}>{title}</h3>
        <p className="text-[14px] leading-relaxed mb-8" style={{ color: '#6B7280' }}>{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-5 py-2.5 text-[13px] font-semibold rounded-xl border transition-all hover:opacity-80"
            style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#6B7280', background: 'rgba(255,255,255,0.04)' }}>
            Cancel
          </button>
          <button onClick={onConfirm} className="px-5 py-2.5 text-[13px] font-semibold rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all">
            Delete Post
          </button>
        </div>
      </div>
    </div>
  )
}

// G��G��G�� Status Badge G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function StatusBadge({ status }: { status: 'published' | 'draft' }) {
  return status === 'published' ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      Published
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
      Draft
    </span>
  )
}

// G��G��G�� Sidebar G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function Sidebar({ collapsed, onToggle, onLogout, activeView, onNav }: {
  collapsed: boolean; onToggle: () => void; onLogout: () => void
  activeView: string; onNav: (v: string) => void
}) {
  const items = [
    { id: 'dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard', badge: null },
    { id: 'posts', icon: <FileText size={18} />, label: 'All Posts', badge: null },
    { id: 'analytics', icon: <BarChart3 size={18} />, label: 'Analytics', badge: 'NEW' },
    { id: 'content-health', icon: <Shield size={18} />, label: 'Content Health', badge: null },
    { id: 'drafts', icon: <Clock size={18} />, label: 'Draft Review', badge: null },
    { id: 'tags', icon: <Hash size={18} />, label: 'Tag Manager', badge: null },
    { id: 'activity', icon: <Activity size={18} />, label: 'Activity Feed', badge: null },
  ]

  return (
    <aside className="flex flex-col h-full transition-all duration-300 ease-in-out border-r"
      style={{
        width: collapsed ? 68 : 240,
        background: '#F6F4EF',
        borderColor: 'rgba(0,0,0,0.06)',
        flexShrink: 0,
      }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)', minHeight: 72 }}>
        <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(7,118,252,0.35)]">
          <Globe size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-[14px] font-extrabold text-[#111] tracking-tight">Lush Software Development</p>
            <p className="text-[10px] font-semibold" style={{ color: '#4B5563' }}>Content Studio</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto admin-scrollbar">
        {items.map(item => (
          <button key={item.id} onClick={() => onNav(item.id)}
            title={collapsed ? item.label : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
              activeView === item.id
                ? 'bg-brand/15 text-brand border border-brand/20'
                : 'border border-transparent hover:bg-black/5 text-[#94A3B8] hover:text-[#111]'
            }`}>
            <span className="shrink-0">{item.icon}</span>
            {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
            {!collapsed && item.badge && (
              <span className="text-[9px] font-extrabold tracking-wider px-1.5 py-0.5 rounded-full bg-brand text-white">{item.badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Divider */}
      {!collapsed && (
        <div className="px-4 mb-2">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-1.5">Settings</div>
          <button onClick={() => onNav('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all border ${
              activeView === 'settings' ? 'bg-brand/15 text-brand border-brand/20' : 'border-transparent hover:bg-black/5 text-[#94A3B8] hover:text-[#111]'
            }`}>
            <Settings size={18} /><span>Settings</span>
          </button>
        </div>
      )}

      {/* Bottom */}
      <div className="px-3 py-4 border-t space-y-1" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={onToggle}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold border border-transparent hover:bg-black/5 text-[#94A3B8] hover:text-[#111] transition-all">
          {collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /><span>Collapse</span></>}
        </button>
        <button onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold border border-transparent hover:bg-red-500/10 hover:text-red-400 text-[#94A3B8] transition-all">
          <LogOut size={18} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  )
}

// G��G��G�� Animated Counter G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function AnimatedNumber({ target }: { target: number }) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (target === 0) return
    const step = Math.ceil(target / 30)
    let cur = 0
    const iv = setInterval(() => {
      cur = Math.min(cur + step, target)
      setCurrent(cur)
      if (cur >= target) clearInterval(iv)
    }, 30)
    return () => clearInterval(iv)
  }, [target])
  return <>{current.toLocaleString()}</>
}

// G��G��G�� Stat Card G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function StatCard({ icon, label, value, accent, change, sparkData }: {
  icon: React.ReactNode; label: string; value: number | string
  accent: string; change?: string; sparkData?: number[]
}) {
  const numVal = typeof value === 'number' ? value : undefined
  return (
    <div className="rounded-2xl border p-5 flex flex-col gap-3 transition-all hover:shadow-md hover:-translate-y-0.5 duration-200"
      style={{ background: '#FFFFFF', borderColor: 'rgba(0,0,0,0.06)' }}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
          {icon}
        </div>
        {change && (
          <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg">{change}</span>
        )}
      </div>
      <div>
        <p className="text-3xl font-extrabold text-[#111]">
          {numVal !== undefined ? <AnimatedNumber target={numVal} /> : value}
        </p>
        <p className="text-[12px] font-semibold mt-0.5" style={{ color: '#4B5563' }}>{label}</p>
      </div>
      {sparkData && sparkData.length > 1 && (
        <div className="mt-1 opacity-70">
          <Sparkline data={sparkData} />
        </div>
      )}
    </div>
  )
}

// G��G��G�� Uploadcare Image Uploader G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function ImageUploadField({ value, onChange, label = 'Cover Image' }: {
  value: string; onChange: (url: string) => void; label?: string
}) {
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('UPLOADCARE_PUB_KEY', '4e3ed93b8a150f3e1616')
      formData.append('UPLOADCARE_STORE', '1')
      formData.append('file', file)

      const res = await fetch('https://upload.uploadcare.com/base/', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.file) {
        onChange(`https://ucarecdn.com/${data.file}/`)
      }
    } catch {
      alert('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) uploadFile(file)
  }

  return (
    <div>
      <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>{label}</label>
      {value ? (
        <div className="relative group rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.1)', aspectRatio: '16/7' }}>
          <img src={value} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,0,0,0.6)' }}>
            <button type="button" onClick={() => inputRef.current?.click()}
              className="px-4 py-2 bg-brand text-white text-[12px] font-bold rounded-xl hover:bg-[#0660d4] transition-colors flex items-center gap-2">
              <Image size={14} />Replace
            </button>
            <button type="button" onClick={() => onChange('')}
              className="px-4 py-2 bg-red-500 text-white text-[12px] font-bold rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2">
              <X size={14} />Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 py-10 transition-all ${
            dragOver ? 'border-brand bg-brand/5' : 'border-white/10 hover:border-white/20 hover:bg-white/2'
          }`}>
          {uploading ? (
            <>
              <div className="w-8 h-8 rounded-full border-2 border-brand border-t-transparent animate-spin" />
              <p className="text-[13px] font-semibold" style={{ color: '#6B7280' }}>Uploading...</p>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center">
                <Image size={20} className="text-brand" />
              </div>
              <div className="text-center">
                <p className="text-[14px] font-bold" style={{ color: '#111111' }}>
                  Drop image here or <span className="text-brand">browse</span>
                </p>
                <p className="text-[12px] mt-1" style={{ color: '#4B5563' }}>
                  PNG, JPG, WebP up to 10MB -+ Powered by Uploadcare
                </p>
              </div>
            </>
          )}
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) uploadFile(f); e.target.value = '' }} />

      {/* Also allow URL paste */}
      <div className="mt-2 flex gap-2">
        <input type="url" placeholder="Or paste image URL..."
          onBlur={e => { if (e.target.value.startsWith('http')) { onChange(e.target.value); e.target.value = '' } }}
          className="flex-1 rounded-xl border px-3 py-2 text-[12px] font-medium focus:outline-none focus:border-brand transition-all"
          style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#111111' }} />
      </div>
    </div>
  )
}

// G��G��G�� Form Field G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
function Field({ label, required, hint, children }: {
  label: string; required?: boolean; hint?: string; children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] mt-1.5" style={{ color: '#9CA3AF' }}>{hint}</p>}
    </div>
  )
}

function TextInput({ value, onChange, placeholder, mono, type = 'text' }: {
  value: string; onChange: (v: string) => void; placeholder?: string; mono?: boolean; type?: string
}) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className={`w-full rounded-xl border px-4 py-3 text-[14px] focus:outline-none focus:border-brand transition-all ${mono ? 'font-mono' : 'font-medium'}`}
      style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#111111' }} />
  )
}

function TextArea({ value, onChange, placeholder, rows = 4 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number
}) {
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
      className="w-full rounded-xl border px-4 py-3 text-[14px] font-medium focus:outline-none focus:border-brand transition-all resize-none"
      style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#111111' }} />
  )
}

// G��G��G�� Main Admin Component G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
export function Admin() {
  const editorRef = useRef<NotionEditorRef>(null)

  // Auth
  const [view, setView] = useState<'login' | 'dashboard' | 'posts' | 'editor' | 'analytics' | 'content-health' | 'drafts' | 'tags' | 'activity' | 'settings'>(
    sessionStorage.getItem('et_admin') === '1' ? 'dashboard' : 'login'
  )
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loginErr, setLoginErr] = useState('')
  const loginCardRef = useRef<HTMLDivElement>(null)

  // Posts
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loadingPosts, setLoadingPosts] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Editor
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm())
  const [editorContent, setEditorContent] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'content' | 'details' | 'seo'>('content')
  const [wordCountVal, setWordCountVal] = useState(0)
  const [lastSaved, setLastSaved] = useState<string | null>(null)

  // UI
  const [toast, setToast] = useState<{ msg: string; type: ToastType } | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const showToast = useCallback((msg: string, type: ToastType = 'info') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 4000)
  }, [])

  const loadPosts = useCallback(async () => {
    setLoadingPosts(true)
    try {
      const data = await getBlogPosts(true)
      setPosts(data)
    } catch (err: unknown) {
      const error = err as Error
      console.error("Error loading blog posts from Supabase:", error)
      showToast(`Failed to load posts: ${error.message || error}`, 'error')
    } finally {
      setLoadingPosts(false)
    }
  }, [showToast])

  // Auth check on mount
  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('et_admin') === '1'
    if (isAuthenticated) {
      const timer = setTimeout(() => {
        void loadPosts()
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [loadPosts])

  // Login animation
  useEffect(() => {
    if (view !== 'login') return
    gsap.fromTo(loginCardRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }
    )
  }, [view])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginUser.trim().toLowerCase() === ADMIN_USER && loginPass === ADMIN_PASS) {
      sessionStorage.setItem('et_admin', '1')
      setView('dashboard')
      setLoginErr('')
      loadPosts()
    } else {
      setLoginErr('Incorrect username or password.')
      gsap.fromTo(loginCardRef.current, { x: -12 }, { x: 0, duration: 0.5, ease: 'elastic.out(4, 0.3)' })
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('et_admin')
    setView('login')
    setLoginUser('')
    setLoginPass('')
  }

  const openEditor = (post: BlogPost | null = null) => {
    if (post) {
      setEditId(post.id)
      const content = post.content || ''
      setForm({
        title: post.title, slug: post.slug, excerpt: post.excerpt,
        content, coverImage: post.coverImage, tags: post.tags,
        readTime: post.readTime, status: post.status, author: post.author,
        metaTitle: post.metaTitle || '', metaDescription: post.metaDescription || '',
        focusKeyword: post.focusKeyword || '', canonicalUrl: post.canonicalUrl || '',
        robotsIndex: post.robotsIndex ?? true, robotsFollow: post.robotsFollow ?? true,
        ogImage: post.ogImage || '', twitterImage: post.twitterImage || '',
        categories: post.categories || []
      })
      setEditorContent(content)
      setTagsInput(post.tags.join(', '))
      setWordCountVal(wordCount(content))
    } else {
      setEditId(null)
      setForm(emptyForm())
      setEditorContent('')
      setTagsInput('')
      setWordCountVal(0)
    }
    setActiveTab('content')
    setLastSaved(null)
    setView('editor')
  }

  const handleSave = async (isDraft = false) => {
    const html = editorRef.current?.getHTML() || editorContent || ''
    if (!form.title.trim()) { showToast('Title is required.', 'error'); return }
    if (!form.slug.trim()) { showToast('Slug is required.', 'error'); return }
    if (!form.excerpt.trim()) { showToast('Excerpt is required.', 'error'); return }
    const textContent = html.replace(/<[^>]*>/g, '').trim()
    if (!textContent) { showToast('Content cannot be empty.', 'error'); return }
    const duplicate = posts.find(p => p.slug === form.slug.trim() && p.id !== editId)
    if (duplicate) { showToast('A post with this slug already exists.', 'error'); return }

    const parsedTags = tagsInput.split(',').map(t => t.trim()).filter(Boolean)
    const finalStatus = isDraft ? 'draft' : form.status
    const payload = {
      ...form, content: html, tags: parsedTags,
      slug: form.slug.trim(), title: form.title.trim(),
      status: finalStatus as 'draft' | 'published',
      readTime: calcReadTime(html),
      metaTitle: (form.metaTitle || form.title).trim(),
      metaDescription: (form.metaDescription || form.excerpt).trim(),
      coverImage: form.coverImage.trim() || 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80',
    }

    setSaving(true)
    try {
      if (editId) {
        const updated = await updateBlogPost(editId, payload)
        if (updated) { showToast('Post updated!', 'success'); setLastSaved('Just now') }
        else throw new Error()
      } else {
        const created = await createBlogPost(payload)
        if (created) { showToast('Post published!', 'success'); setLastSaved('Just now') }
        else throw new Error()
      }
      await loadPosts()
      if (!isDraft || !editId) setView('posts')
    } catch (err: unknown) {
      const error = err as Error
      console.error("Error saving blog post to Supabase:", error)
      showToast(`Failed to save post: ${error.message || error}`, 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteBlogPost(deleteTarget)
      showToast('Post deleted.', 'success')
      loadPosts()
    } catch (err: unknown) {
      const error = err as Error
      console.error("Error deleting blog post from Supabase:", error)
      showToast(`Delete failed: ${error.message || error}`, 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const filteredPosts = posts.filter(p => {
    const matchSearch = !searchQ || p.title.toLowerCase().includes(searchQ.toLowerCase()) || p.slug.includes(searchQ.toLowerCase())
    const matchStatus = filterStatus === 'all' || p.status === filterStatus
    return matchSearch && matchStatus
  })

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    drafts: posts.filter(p => p.status === 'draft').length,
    totalWords: posts.reduce((acc, p) => acc + wordCount(p.content || ''), 0),
  }

  // Advanced fetcher hooks
  const publishingTrends = usePublishingTrends(posts)
  const tagCloud = useTagCloud(posts)
  const contentHealth = useContentHealth(posts)
  const draftHealth = useDraftHealth(posts)
  const activityFeed = useActivityFeed(posts)
  const trendCounts = publishingTrends.map(p => p.count)

  const activeNavView = view === 'editor' ? 'posts' : (['dashboard','posts','analytics','content-health','drafts','tags','activity','settings'].includes(view) ? view : 'posts')

  // G��G�� DARK ADMIN THEME G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��
  const darkBg = '#F6F4EF'
  const darkSurface = '#FFFFFF'
  const darkBorder = 'rgba(255,255,255,0.08)'
  const darkText = '#111111'
  const darkMuted = '#6B7280'

  return (
    <div style={{ background: darkBg, minHeight: '100vh', color: darkText }}>
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        .admin-input::placeholder { color: #475569 }
        .admin-scrollbar::-webkit-scrollbar { width: 4px }
        .admin-scrollbar::-webkit-scrollbar-track { background: transparent }
        .admin-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px }
      `}</style>
      <SEO title="Admin Dashboard" description="Lush Software Development blog management system." noIndex />

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      {deleteTarget && (
        <ConfirmDialog
          title="Delete Post"
          message="This action is permanent and cannot be undone. Are you sure you want to delete this post?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* G��G�� LOGIN G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
      {view === 'login' && (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
          {/* Ambient glows */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(7,118,252,0.08) 0%, transparent 70%)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />

          <div ref={loginCardRef} className="w-full max-w-105">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center mx-auto mb-5 shadow-[0_8px_32px_rgba(7,118,252,0.4)]">
                <Globe size={28} className="text-white" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: darkText }}>Content Studio</h1>
              <p className="text-[13px] font-semibold mt-2" style={{ color: darkMuted }}>Lush Software Development Admin Portal</p>
            </div>

            <form onSubmit={handleLogin} className="rounded-3xl border p-8 space-y-5"
              style={{ background: darkSurface, borderColor: darkBorder }}>
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>Username</label>
                <input type="text" required autoComplete="username" placeholder="Enter username"
                  value={loginUser} onChange={e => setLoginUser(e.target.value)}
                  className="admin-input w-full rounded-xl border px-4 py-3.5 text-[15px] font-medium focus:outline-none focus:border-brand transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: darkText }} />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter password"
                    value={loginPass} onChange={e => setLoginPass(e.target.value)}
                    className="admin-input w-full rounded-xl border px-4 pr-12 py-3.5 text-[15px] font-medium focus:outline-none focus:border-brand transition-all"
                    style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: darkText }} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors" style={{ color: '#9CA3AF' }}>
                    {showPass
                      ? <Eye size={18} />
                      : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    }
                  </button>
                </div>
              </div>
              {loginErr && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-[13px] font-semibold" style={{ background: 'rgba(239,68,68,0.1)', color: '#F87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <AlertCircle size={15} /> {loginErr}
                </div>
              )}
              <button type="submit"
                className="w-full py-4 rounded-2xl bg-brand text-white font-extrabold text-[14px] uppercase tracking-widest hover:bg-[#0660d4] transition-all shadow-[0_8px_24px_rgba(7,118,252,0.35)] hover:shadow-[0_12px_32px_rgba(7,118,252,0.45)] hover:-translate-y-0.5">
                Sign In
              </button>
            </form>

            <p className="text-center text-[12px] font-semibold mt-6" style={{ color: '#9CA3AF' }}>
              Lush Software Development Content Management System
            </p>
          </div>
        </div>
      )}

      {/* G��G�� MAIN APP SHELL (Dashboard + Posts + Editor) G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
      {view !== 'login' && (
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar G�� hidden on mobile */}
          <div className="hidden md:flex">
            <Sidebar
              collapsed={sidebarCollapsed}
              onToggle={() => setSidebarCollapsed(c => !c)}
              onLogout={handleLogout}
              activeView={activeNavView}
              onNav={v => setView(v as typeof view)}
            />
          </div>

          {/* Mobile overlay sidebar */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div className="w-60 h-full flex flex-col" style={{ background: '#F6F4EF' }}>
                <Sidebar collapsed={false} onToggle={() => setMobileMenuOpen(false)} onLogout={handleLogout} activeView={activeNavView} onNav={v => { setView(v as typeof view); setMobileMenuOpen(false) }} />
              </div>
              <div className="flex-1" onClick={() => setMobileMenuOpen(false)} style={{ background: 'rgba(0,0,0,0.5)' }} />
            </div>
          )}

          {/* Main content area */}
          <div className="flex-1 flex flex-col h-screen overflow-hidden">

            {/* G��G�� Top Bar G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
            <header className="shrink-0 flex items-center justify-between px-6 py-4 border-b"
              style={{ background: darkBg, borderColor: darkBorder, minHeight: 72 }}>
              <div className="flex items-center gap-4">
                {/* Mobile menu toggle */}
                <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors" style={{ color: darkMuted }}>
                  <Menu size={20} />
                </button>
                {view === 'editor' && (
                  <button onClick={() => setView('posts')} className="flex items-center gap-2 text-[13px] font-semibold hover:text-[#111] transition-colors" style={{ color: darkMuted }}>
                    <ArrowLeft size={16} /> Back to Posts
                  </button>
                )}
                {view !== 'editor' && (
                  <div>
                    <h1 className="text-lg font-extrabold" style={{ color: darkText }}>
                      {view === 'dashboard' ? 'Dashboard' : 'All Posts'}
                    </h1>
                    <p className="text-[12px] font-semibold" style={{ color: '#9CA3AF' }}>
                      {view === 'dashboard' ? 'Your content overview' : `${filteredPosts.length} posts`}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Supabase indicator */}
                <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-bold ${isSupabaseConfigured ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {isSupabaseConfigured ? 'Cloud' : 'Local'}
                </div>

                {view !== 'editor' && (
                  <button onClick={() => openEditor(null)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-brand text-white text-[13px] font-bold rounded-xl hover:bg-[#0660d4] transition-all shadow-[0_4px_16px_rgba(7,118,252,0.3)]">
                    <Plus size={16} /> New Post
                  </button>
                )}
                {view === 'editor' && (
                  <div className="flex items-center gap-2">
                    {lastSaved && (
                      <span className="text-[12px] font-semibold hidden sm:block" style={{ color: '#9CA3AF' }}>
                        <Check size={12} className="inline mr-1 text-emerald-400" />Saved {lastSaved}
                      </span>
                    )}
                    <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as 'draft' | 'published' }))}
                      className="rounded-xl border px-3 py-2 text-[12px] font-bold focus:outline-none focus:border-brand transition-all"
                      style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: darkText }}>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                    <button disabled={saving} onClick={() => handleSave(true)}
                      className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-bold rounded-xl border hover:bg-gray-100 transition-all disabled:opacity-50"
                      style={{ borderColor: 'rgba(255,255,255,0.12)', color: darkMuted }}>
                      <Save size={15} /> Draft
                    </button>
                    <button disabled={saving} onClick={() => handleSave(false)}
                      className="flex items-center gap-2 px-4 py-2.5 bg-brand text-white text-[13px] font-bold rounded-xl hover:bg-[#0660d4] transition-all disabled:opacity-60 shadow-[0_4px_16px_rgba(7,118,252,0.3)]">
                      {saving ? <><div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />Saving...</>
                        : <><Send size={15} /> {editId ? 'Update' : 'Publish'}</>}
                    </button>
                  </div>
                )}
              </div>
            </header>

            {/* G��G�� SCROLLABLE CONTENT G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
            <div className="flex-1 overflow-y-auto admin-scrollbar">

              {/* G��G�� DASHBOARD VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'dashboard' && (
                <div className="p-6 max-w-7xl mx-auto space-y-6">

                  {/* G�� Stat Cards G�� */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard icon={<BookOpen size={18} className="text-brand" />} label="Total Posts" value={stats.total} accent="bg-brand/10" sparkData={trendCounts} />
                    <StatCard icon={<CheckCircle size={18} className="text-emerald-500" />} label="Published" value={stats.published} accent="bg-emerald-50" change={stats.published > 0 ? '=��� Live' : undefined} />
                    <StatCard icon={<Clock size={18} className="text-amber-500" />} label="Drafts" value={stats.drafts} accent="bg-amber-50" change={draftHealth.filter(d => d.stale).length > 0 ? `${draftHealth.filter(d=>d.stale).length} stale` : undefined} />
                    <StatCard icon={<BarChart3 size={18} className="text-purple-500" />} label="Total Words" value={stats.totalWords} accent="bg-purple-50" />
                  </div>

                  {/* G�� Publishing Trends + Activity Feed G�� */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Sparkline chart */}
                    <div className="lg:col-span-2 rounded-2xl border p-6" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h2 className="text-[14px] font-extrabold text-[#111]">Publishing Trends</h2>
                          <p className="text-[11px] text-gray-400 mt-0.5">Published posts -+ last 14 days</p>
                        </div>
                        <TrendingUp size={18} className="text-brand" />
                      </div>
                      <div style={{ overflowX: 'auto' }}>
                        <div style={{ minWidth: 320 }}>
                          <Sparkline data={trendCounts} />
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-[11px] text-gray-400">{publishingTrends[0]?.date}</p>
                        <p className="text-[11px] text-gray-400">{publishingTrends[publishingTrends.length-1]?.date}</p>
                      </div>
                    </div>

                    {/* Activity feed */}
                    <div className="rounded-2xl border p-5 flex flex-col" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center gap-2 mb-4">
                        <Activity size={15} className="text-brand" />
                        <h2 className="text-[13px] font-extrabold text-[#111]">Activity Feed</h2>
                      </div>
                      <div className="space-y-3 overflow-y-auto flex-1 admin-scrollbar" style={{ maxHeight: 220 }}>
                        {activityFeed.length === 0 && <p className="text-[12px] text-gray-400">No activity yet.</p>}
                        {activityFeed.map(ev => (
                          <div key={ev.id} className="flex items-start gap-2.5">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              ev.action === 'Created' ? 'bg-emerald-50' : 'bg-blue-50'
                            }`}>
                              {ev.action === 'Created'
                                ? <Plus size={11} className="text-emerald-500" />
                                : <Edit3 size={11} className="text-blue-500" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[12px] font-semibold text-gray-800 truncate">{ev.title}</p>
                              <p className="text-[10px] text-gray-400">{ev.action} -+ {timeAgo(ev.when)}</p>
                            </div>
                            <StatusBadge status={ev.status} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* G�� Content Health + Tag Cloud row G�� */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Content health */}
                    <div className="lg:col-span-2 rounded-2xl border p-5" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center gap-2 mb-4">
                        <Shield size={15} className="text-brand" />
                        <h2 className="text-[13px] font-extrabold text-[#111]">Content Health (SEO Score)</h2>
                      </div>
                      {contentHealth.length === 0 && <p className="text-[12px] text-gray-400">No posts to analyse.</p>}
                      <div className="space-y-2.5 overflow-y-auto admin-scrollbar" style={{ maxHeight: 220 }}>
                        {contentHealth.map(p => (
                          <div key={p.id} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-extrabold" style={{ background: p.color + '20', color: p.color }}>{p.grade}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-0.5">
                                <p className="text-[12px] font-semibold text-gray-800 truncate">{p.title}</p>
                                <span className="text-[11px] font-bold ml-2" style={{ color: p.color }}>{p.score}%</span>
                              </div>
                              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all" style={{ width: `${p.score}%`, background: p.color }} />
                              </div>
                            </div>
                            <button onClick={() => openEditor(posts.find(po => po.id === p.id) || null)} className="shrink-0 p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-brand transition-colors">
                              <Edit3 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tag cloud */}
                    <div className="rounded-2xl border p-5" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center gap-2 mb-4">
                        <Hash size={15} className="text-brand" />
                        <h2 className="text-[13px] font-extrabold text-[#111]">Tag Cloud</h2>
                      </div>
                      {tagCloud.length === 0 && <p className="text-[12px] text-gray-400">No tags yet.</p>}
                      <div className="flex flex-wrap gap-2">
                        {tagCloud.map(({ tag, count }) => {
                          const maxCount = tagCloud[0]?.count || 1
                          const size = 10 + Math.round((count / maxCount) * 6)
                          return (
                            <span key={tag} className="px-2.5 py-1 rounded-full font-bold border transition-all hover:scale-105 cursor-default"
                              style={{ fontSize: size, background: `rgba(7,118,252,${0.06 + (count/maxCount)*0.12})`, borderColor: `rgba(7,118,252,${0.1 + (count/maxCount)*0.2})`, color: '#0776FC' }}>
                              {tag} <span className="opacity-60 text-[9px]">+�{count}</span>
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* G�� Draft health + Recent posts G�� */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                    {/* Draft health */}
                    <div className="rounded-2xl border p-5" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center gap-2 mb-4">
                        <Clock size={15} className="text-amber-500" />
                        <h2 className="text-[13px] font-extrabold text-[#111]">Draft Health</h2>
                        {draftHealth.filter(d=>d.stale).length > 0 && (
                          <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-600">{draftHealth.filter(d=>d.stale).length} stale</span>
                        )}
                      </div>
                      {draftHealth.length === 0
                        ? <p className="text-[12px] text-gray-400">No drafts pending.</p>
                        : <div className="space-y-2 overflow-y-auto admin-scrollbar" style={{ maxHeight: 200 }}>
                          {draftHealth.map(d => (
                            <div key={d.id} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all ${
                              d.stale ? 'border-amber-100 bg-amber-50/40' : 'border-gray-100 bg-gray-50/40'
                            }`}>
                              <div className={`w-2 h-2 rounded-full shrink-0 ${d.stale ? 'bg-amber-400 animate-pulse' : 'bg-gray-300'}`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-[12px] font-semibold text-gray-800 truncate">{d.title}</p>
                                <p className="text-[10px] text-gray-400">{d.daysOld === 0 ? 'Today' : `${d.daysOld}d ago`}{d.stale ? ' -+ G��n+� Stale' : ''}</p>
                              </div>
                              <button onClick={() => openEditor(d)} className="shrink-0 p-1.5 rounded-lg hover:bg-white text-gray-400 hover:text-brand transition-colors">
                                <Edit3 size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      }
                    </div>

                    {/* Recent Posts */}
                    <div className="rounded-2xl border overflow-hidden" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                        <h2 className="text-[14px] font-extrabold" style={{ color: darkText }}>Recent Posts</h2>
                        <button onClick={() => setView('posts')} className="text-[12px] font-bold text-brand hover:underline">
                          View All G��
                        </button>
                      </div>
                      <div className="overflow-y-auto admin-scrollbar" style={{ maxHeight: 240 }}>
                        {posts.slice(0, 8).map(post => (
                          <div key={post.id} className="flex items-center gap-3 px-5 py-3 border-b hover:bg-gray-50 transition-colors last:border-0"
                            style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                            <img src={post.coverImage || 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=200&q=60'}
                              alt="" className="w-10 h-8 object-cover rounded-lg shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-[12px] font-bold truncate" style={{ color: darkText }}>{post.title}</p>
                              <p className="text-[10px] font-mono truncate" style={{ color: '#9CA3AF' }}>/blog/{post.slug}</p>
                            </div>
                            <StatusBadge status={post.status} />
                            <button onClick={() => openEditor(post)} className="shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors" style={{ color: darkMuted }}>
                              <Edit3 size={13} />
                            </button>
                          </div>
                        ))}
                        {posts.length === 0 && (
                          <div className="py-12 text-center">
                            <p className="text-[13px] font-semibold" style={{ color: '#9CA3AF' }}>No posts yet.</p>
                            <button onClick={() => openEditor(null)} className="mt-2 text-[12px] font-bold text-brand hover:underline">Create first post G��</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* G��G�� ANALYTICS VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'analytics' && (
                <div className="p-6 max-w-5xl mx-auto space-y-6">
                  <div className="rounded-2xl border p-6" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                    <div className="flex items-center gap-2 mb-6">
                      <TrendingUp size={18} className="text-brand" />
                      <h2 className="text-[16px] font-extrabold text-[#111]">Publishing Trends</h2>
                      <span className="ml-auto text-[11px] text-gray-400 font-semibold">Last 14 days</span>
                    </div>
                    <Sparkline data={trendCounts} />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                      {[
                        { label: 'Total Posts', val: stats.total, color: '#0776FC' },
                        { label: 'Published', val: stats.published, color: '#22c55e' },
                        { label: 'Drafts', val: stats.drafts, color: '#f59e0b' },
                        { label: 'Total Tags', val: tagCloud.reduce((a,t)=>a+t.count,0), color: '#7c3aed' },
                      ].map(s => (
                        <div key={s.label} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(0,0,0,0.06)', background: '#F6F4EF' }}>
                          <p className="text-2xl font-extrabold" style={{ color: s.color }}><AnimatedNumber target={s.val} /></p>
                          <p className="text-[11px] font-semibold text-gray-500 mt-0.5">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border p-6" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                    <div className="flex items-center gap-2 mb-5">
                      <Hash size={16} className="text-brand" />
                      <h2 className="text-[15px] font-extrabold text-[#111]">Tag Distribution</h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tagCloud.map(({ tag, count }) => {
                        const maxC = tagCloud[0]?.count || 1
                        const pct = Math.round((count / maxC) * 100)
                        return (
                          <div key={tag} className="flex items-center gap-2 px-3 py-2 rounded-xl border" style={{ borderColor: 'rgba(0,0,0,0.07)', background: '#F6F4EF' }}>
                            <span className="text-[12px] font-bold text-gray-700">{tag}</span>
                            <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-brand rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-[11px] font-bold text-brand">{count}</span>
                          </div>
                        )
                      })}
                      {tagCloud.length === 0 && <p className="text-[13px] text-gray-400">No tags found.</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* G��G�� CONTENT HEALTH VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'content-health' && (
                <div className="p-6 max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield size={20} className="text-brand" />
                    <h2 className="text-[18px] font-extrabold text-[#111]">Content Health Analysis</h2>
                    <span className="ml-auto text-[11px] font-semibold text-gray-400">{contentHealth.length} posts analysed</span>
                  </div>
                  {contentHealth.map(p => (
                    <div key={p.id} className="rounded-2xl border p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all hover:shadow-sm" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-extrabold shrink-0" style={{ background: p.color + '18', color: p.color }}>{p.grade}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-bold text-gray-900 truncate">{p.title}</p>
                        <p className="text-[11px] text-gray-400 font-mono mt-0.5">/blog/{p.slug}</p>
                        <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden w-full">
                          <div className="h-full rounded-full transition-all" style={{ width: `${p.score}%`, background: p.color }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-2xl font-extrabold" style={{ color: p.color }}>{p.score}%</span>
                        <StatusBadge status={p.status} />
                        <button onClick={() => openEditor(posts.find(po => po.id === p.id) || null)}
                          className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-brand transition-colors border border-gray-100">
                          <Edit3 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {contentHealth.length === 0 && <div className="py-20 text-center"><Shield size={40} className="mx-auto mb-3 text-gray-200" /><p className="text-gray-400 font-semibold">No posts to analyse.</p></div>}
                </div>
              )}

              {/* G��G�� DRAFTS VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'drafts' && (
                <div className="p-6 max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock size={20} className="text-amber-500" />
                    <h2 className="text-[18px] font-extrabold text-[#111]">Draft Review</h2>
                    <span className="ml-auto text-[11px] font-semibold text-amber-500">{draftHealth.filter(d=>d.stale).length} stale drafts</span>
                  </div>
                  {draftHealth.length === 0 && <div className="py-20 text-center"><Clock size={40} className="mx-auto mb-3 text-gray-200" /><p className="text-gray-400 font-semibold">No drafts pending.</p></div>}
                  {draftHealth.map(d => (
                    <div key={d.id} className={`rounded-2xl border p-5 flex items-center gap-4 transition-all ${
                      d.stale ? 'border-amber-100 bg-amber-50/30' : 'border-gray-100'
                    }`} style={{ background: d.stale ? undefined : darkSurface }}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        d.stale ? 'bg-amber-100' : 'bg-gray-100'
                      }`}>
                        <Clock size={18} className={d.stale ? 'text-amber-500' : 'text-gray-400'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-bold text-gray-900 truncate">{d.title}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          Last edited: {d.daysOld === 0 ? 'Today' : `${d.daysOld} day${d.daysOld !== 1 ? 's' : ''} ago`}
                          {d.stale && <span className="ml-2 text-amber-500 font-semibold">G��n+� Needs attention</span>}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => openEditor(d)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-brand text-white text-[12px] font-bold rounded-xl hover:bg-[#0660d4] transition-all">
                          <Edit3 size={13} />Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* G��G�� TAGS VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'tags' && (
                <div className="p-6 max-w-4xl mx-auto">
                  <div className="flex items-center gap-3 mb-6">
                    <Hash size={20} className="text-brand" />
                    <h2 className="text-[18px] font-extrabold text-[#111]">Tag Manager</h2>
                    <span className="ml-auto text-[11px] font-semibold text-gray-400">{tagCloud.length} unique tags</span>
                  </div>
                  {tagCloud.length === 0 && <div className="py-20 text-center"><Hash size={40} className="mx-auto mb-3 text-gray-200" /><p className="text-gray-400 font-semibold">No tags found. Add tags to your posts.</p></div>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tagCloud.map(({ tag, count }) => (
                      <div key={tag} className="rounded-2xl border p-4 flex items-center gap-4" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                        <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                          <Hash size={16} className="text-brand" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-bold text-gray-900">{tag}</p>
                          <p className="text-[11px] text-gray-400">{count} post{count !== 1 ? 's' : ''}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-extrabold text-brand">{count}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* G��G�� ACTIVITY VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'activity' && (
                <div className="p-6 max-w-3xl mx-auto">
                  <div className="flex items-center gap-3 mb-6">
                    <Activity size={20} className="text-brand" />
                    <h2 className="text-[18px] font-extrabold text-[#111]">Activity Feed</h2>
                    <button onClick={loadPosts} className="ml-auto p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-brand transition-colors" title="Refresh">
                      <RefreshCw size={15} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {activityFeed.length === 0 && <div className="py-20 text-center"><Activity size={40} className="mx-auto mb-3 text-gray-200" /><p className="text-gray-400 font-semibold">No activity yet.</p></div>}
                    {activityFeed.map(ev => (
                      <div key={ev.id} className="flex items-start gap-4 rounded-2xl border p-4 transition-all hover:shadow-sm" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          ev.action === 'Created' ? 'bg-emerald-50' : 'bg-blue-50'
                        }`}>
                          {ev.action === 'Created'
                            ? <Plus size={16} className="text-emerald-500" />
                            : <Edit3 size={16} className="text-blue-500" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-bold text-gray-900 truncate">{ev.title}</p>
                          <p className="text-[12px] text-gray-400 mt-0.5">{ev.action} -+ {timeAgo(ev.when)} -+ {ev.when.toLocaleString()}</p>
                        </div>
                        <StatusBadge status={ev.status} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* G��G�� SETTINGS VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'settings' && (
                <div className="p-6 max-w-2xl mx-auto">
                  <div className="flex items-center gap-3 mb-6">
                    <Settings size={20} className="text-brand" />
                    <h2 className="text-[18px] font-extrabold text-[#111]">Settings</h2>
                  </div>
                  <div className="rounded-2xl border p-6 space-y-5" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[14px] font-bold text-gray-800">Storage Mode</p>
                        <p className="text-[12px] text-gray-400 mt-0.5">Where blog posts are saved</p>
                      </div>
                      <span className={`px-3 py-1.5 rounded-xl text-[12px] font-bold ${
                        isSupabaseConfigured ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>{isSupabaseConfigured ? 'G��n+� Supabase Cloud' : '=��+ Local Storage'}</span>
                    </div>
                    <hr className="border-gray-100" />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[14px] font-bold text-gray-800">Admin Account</p>
                        <p className="text-[12px] text-gray-400 mt-0.5">Logged in as <strong>{ADMIN_USER}</strong></p>
                      </div>
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-xl text-[12px] font-bold text-red-500 border border-red-100 hover:bg-red-50 transition-all">
                        <LogOut size={14} />Sign Out
                      </button>
                    </div>
                    <hr className="border-gray-100" />
                    <div>
                      <p className="text-[14px] font-bold text-gray-800 mb-2">Site Info</p>
                      <div className="grid grid-cols-2 gap-3 text-[13px]">
                        {[
                          { label: 'Total Posts', val: stats.total },
                          { label: 'Published', val: stats.published },
                          { label: 'Drafts', val: stats.drafts },
                          { label: 'Total Words', val: stats.totalWords.toLocaleString() },
                        ].map(i => (
                          <div key={i.label} className="rounded-xl p-3 border" style={{ background: '#F6F4EF', borderColor: 'rgba(0,0,0,0.06)' }}>
                            <p className="font-extrabold text-gray-900">{i.val}</p>
                            <p className="text-gray-400 text-[11px]">{i.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* G��G�� POSTS LIST VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'posts' && (
                <div className="p-6">
                  {/* Filter row */}
                  <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      {(['all', 'published', 'draft'] as const).map(s => (
                        <button key={s} onClick={() => setFilterStatus(s)}
                          className={`px-4 py-2 rounded-xl text-[12px] font-bold uppercase tracking-wider transition-all ${
                            filterStatus === s
                              ? 'bg-brand text-white shadow-[0_4px_12px_rgba(7,118,252,0.3)]'
                              : 'border text-[#94A3B8] hover:text-[#111] hover:border-white/20'
                          }`}
                          style={filterStatus !== s ? { borderColor: darkBorder, background: 'transparent' } : {}}>
                          {s === 'all' ? 'All' : s}
                        </button>
                      ))}
                    </div>
                    <div className="relative w-full sm:w-64">
                      <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }} />
                      <input type="text" placeholder="Search posts..." value={searchQ} onChange={e => setSearchQ(e.target.value)}
                        className="admin-input w-full rounded-xl border pl-10 pr-4 py-2.5 text-[13px] font-medium focus:outline-none focus:border-brand transition-all"
                        style={{ background: 'rgba(255,255,255,0.04)', borderColor: darkBorder, color: darkText }} />
                    </div>
                  </div>

                  {/* Table */}
                  <div className="rounded-2xl border overflow-hidden" style={{ background: darkSurface, borderColor: darkBorder }}>
                    {loadingPosts ? (
                      <div className="py-20 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full border-2 border-brand border-t-transparent animate-spin" />
                      </div>
                    ) : filteredPosts.length === 0 ? (
                      <div className="py-20 text-center">
                        <BookOpen size={40} className="mx-auto mb-4 opacity-20" style={{ color: darkMuted }} />
                        <p className="font-semibold" style={{ color: '#9CA3AF' }}>
                          {posts.length === 0 ? 'No posts yet.' : 'No posts match your search.'}
                        </p>
                        {posts.length === 0 && (
                          <button onClick={() => openEditor(null)} className="mt-3 text-[13px] font-bold text-brand hover:underline">
                            Create your first post G��
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b text-[11px] font-extrabold uppercase tracking-widest" style={{ borderColor: darkBorder, color: '#9CA3AF' }}>
                              <th className="px-6 py-4 w-16">Cover</th>
                              <th className="px-4 py-4">Title & Slug</th>
                              <th className="px-4 py-4">Status</th>
                              <th className="px-4 py-4 hidden md:table-cell">Tags</th>
                              <th className="px-4 py-4 hidden lg:table-cell">Date</th>
                              <th className="px-4 py-4 pr-6 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y" style={{ borderColor: darkBorder }}>
                            {filteredPosts.map(post => (
                              <tr key={post.id} className="hover:bg-white/2 transition-colors">
                                <td className="px-6 py-4">
                                  <img src={post.coverImage || 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=200&q=60'}
                                    alt="" className="w-14 h-10 object-cover rounded-xl" />
                                </td>
                                <td className="px-4 py-4 max-w-xs">
                                  <p className="font-bold text-[14px] truncate" style={{ color: darkText }}>{post.title}</p>
                                  <p className="text-[12px] font-mono truncate mt-0.5" style={{ color: '#9CA3AF' }}>/blog/{post.slug}</p>
                                </td>
                                <td className="px-4 py-4">
                                  <StatusBadge status={post.status} />
                                </td>
                                <td className="px-4 py-4 hidden md:table-cell">
                                  <div className="flex flex-wrap gap-1">
                                    {post.tags.slice(0, 2).map(t => (
                                      <span key={t} className="px-2 py-0.5 text-[10px] font-bold rounded-lg" style={{ background: 'rgba(7,118,252,0.1)', color: '#0776FC' }}>{t}</span>
                                    ))}
                                    {post.tags.length > 2 && <span className="text-[11px]" style={{ color: '#9CA3AF' }}>+{post.tags.length - 2}</span>}
                                  </div>
                                </td>
                                <td className="px-4 py-4 hidden lg:table-cell text-[12px] font-semibold" style={{ color: '#9CA3AF' }}>
                                  {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </td>
                                <td className="px-4 py-4 pr-6">
                                  <div className="flex items-center justify-end gap-2">
                                    <button onClick={() => openEditor(post)} title="Edit"
                                      className="w-8 h-8 rounded-xl border flex items-center justify-center hover:border-brand/40 hover:text-brand transition-all"
                                      style={{ borderColor: darkBorder, color: darkMuted }}>
                                      <Edit3 size={14} />
                                    </button>
                                    <button onClick={() => setDeleteTarget(post.id)} title="Delete"
                                      className="w-8 h-8 rounded-xl border flex items-center justify-center hover:border-red-500/30 hover:text-red-400 transition-all"
                                      style={{ borderColor: darkBorder, color: darkMuted }}>
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* G��G�� EDITOR VIEW G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
              {view === 'editor' && (
                <div className="flex h-full overflow-hidden" style={{ height: 'calc(100vh - 72px)' }}>
                  {/* Editor main area */}
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Tab Nav */}
                    <div className="flex items-center gap-0 px-6 border-b shrink-0" style={{ borderColor: darkBorder }}>
                      {(['content', 'details', 'seo'] as const).map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                          className={`px-5 py-3.5 text-[13px] font-bold border-b-2 transition-all capitalize ${
                            activeTab === tab ? 'border-brand text-brand' : 'border-transparent hover:text-[#111]'
                          }`}
                          style={{ color: activeTab !== tab ? darkMuted : undefined }}>
                          {tab === 'content' ? ' Write' : tab === 'details' ? 'Details' : ' SEO'}
                        </button>
                      ))}
                      {/* Word count */}
                      <div className="ml-auto flex items-center gap-3 text-[11px] font-semibold pr-1" style={{ color: '#9CA3AF' }}>
                        <span>{wordCountVal.toLocaleString()} words</span>
                        <span>-+</span>
                        <span>{form.readTime || calcReadTime(editorContent)}</span>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto admin-scrollbar">
                      {/* G��G�� CONTENT TAB G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G��G�� */}
                      {activeTab === 'content' && (
                        <div className="h-full flex flex-col" style={{ background: '#fff' }}>
                          {/* Title */}
                          <div className="px-8 md:px-16 pt-10 pb-4">
                            <input type="text" placeholder="Article title..."
                              value={form.title}
                              onChange={e => {
                                const t = e.target.value
                                setForm(f => ({ ...f, title: t, slug: f.slug || slugify(t), metaTitle: f.metaTitle || t }))
                              }}
                              className="w-full bg-transparent text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight placeholder-gray-300 focus:outline-none border-none leading-tight" />

                            {/* Cover image preview strip */}
                            {form.coverImage && (
                              <div className="mt-6 relative group rounded-2xl overflow-hidden border border-gray-100" style={{ aspectRatio: '21/7' }}>
                                <img src={form.coverImage} alt="" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,0,0,0.4)' }}>
                                  <button type="button" onClick={() => setForm(f => ({ ...f, coverImage: '' }))}
                                    className="px-4 py-2 bg-red-500 text-white text-[12px] font-bold rounded-xl">
                                    Remove Cover
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* TipTap Editor */}
                          <div className="flex-1">
                            <NotionEditor
                              ref={editorRef}
                              content={editorContent}
                              onChange={html => {
                                setEditorContent(html)
                                setForm(f => ({ ...f, content: html }))
                                setWordCountVal(wordCount(html))
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {/* GGG DETAILS TAB GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG */}
                      {activeTab === 'details' && (
                        <div className="p-6 max-w-2xl space-y-5">
                          <div className="rounded-2xl border p-6 space-y-5 animate-[slideUp_0.3s_ease-out]" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                            <h3 className="text-[12px] font-extrabold uppercase tracking-widest border-b pb-4" style={{ color: '#9CA3AF', borderColor: 'rgba(0,0,0,0.06)' }}>Post Details</h3>

                            {/* Cover Image Upload */}
                            <ImageUploadField
                              value={form.coverImage}
                              onChange={url => setForm(f => ({ ...f, coverImage: url }))}
                              label="Cover Image"
                            />

                            <Field label="Title" required>
                              <TextInput value={form.title} onChange={v => {
                                setForm(f => ({
                                  ...f,
                                  title: v,
                                  slug: f.slug || slugify(v),
                                  metaTitle: f.metaTitle || v
                                }))
                              }} placeholder="Post title" />
                            </Field>

                            <Field label="URL Slug" required hint={`Permalink: LUSH SOFTWARE DEVELOPMENT/blog/${form.slug || 'your-slug'}`}>
                              <div className="flex gap-2">
                                <TextInput value={form.slug} onChange={v => setForm(f => ({ ...f, slug: v }))} placeholder="url-slug-here" mono />
                                <button type="button" onClick={() => setForm(f => ({ ...f, slug: slugify(f.title) }))}
                                  className="px-4 py-3 rounded-xl border text-[12px] font-bold hover:border-brand/40 hover:text-brand transition-all shrink-0"
                                  style={{ borderColor: 'rgba(255,255,255,0.1)', color: darkMuted }}>
                                  Auto
                                </button>
                              </div>
                            </Field>

                            <div className="grid grid-cols-2 gap-4">
                              <Field label="Status">
                                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as 'draft' | 'published' }))}
                                  className="w-full rounded-xl border px-4 py-3 text-[14px] font-semibold focus:outline-none focus:border-brand transition-all"
                                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: darkText }}>
                                  <option value="draft">Draft</option>
                                  <option value="published">Published</option>
                                </select>
                              </Field>
                              <Field label="Author">
                                <TextInput value={form.author} onChange={v => setForm(f => ({ ...f, author: v }))} placeholder="Author name" />
                              </Field>
                            </div>

                            {/* Categories Selection */}
                            <Field label="Categories" hint="Select one or more categories for this post">
                              <div className="flex flex-wrap gap-2">
                                {['Web Design', 'Development', 'SEO & Marketing', 'AI & Tech', 'Branding', 'Business', 'Tutorials'].map(cat => {
                                  const isSelected = (form.categories || []).includes(cat)
                                  return (
                                    <button
                                      key={cat}
                                      type="button"
                                      onClick={() => {
                                        setForm(f => {
                                          const current = f.categories || []
                                          const next = current.includes(cat)
                                            ? current.filter(c => c !== cat)
                                            : [...current, cat]
                                          return { ...f, categories: next }
                                        })
                                      }}
                                      className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-all ${
                                        isSelected
                                          ? 'bg-brand/10 text-brand border-brand'
                                          : 'border-white/10 hover:border-white/20 text-gray-500'
                                      }`}
                                    >
                                      {cat}
                                    </button>
                                  )
                                })}
                              </div>
                            </Field>

                            <Field label="Tags" hint="Comma-separated list. Click tag close button to remove.">
                              <TextInput value={tagsInput} onChange={setTagsInput} placeholder="SEO, Web Design, Marketing" />
                              {tagsInput && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                  {tagsInput.split(',').map(t => t.trim()).filter(Boolean).map(t => (
                                    <span key={t} className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-bold animate-[slideUp_0.2s_ease-out]" style={{ background: 'rgba(7,118,252,0.1)', color: '#0776FC' }}>
                                      <Tag size={11} className="mr-1 shrink-0" /> {t}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const updated = tagsInput.split(',')
                                            .map(x => x.trim())
                                            .filter(x => x !== t)
                                            .join(', ')
                                          setTagsInput(updated)
                                        }}
                                        className="hover:text-red-500 transition-colors ml-1 font-black text-[12px] leading-none shrink-0"
                                      >
                                        ×
                                      </button>
                                    </span>
                                  ))}
                                </div>
                              )}
                            </Field>

                            <Field label="Excerpt / Summary" required hint="Shown on blog listing and in search results (120-160 chars ideal)">
                              <TextArea value={form.excerpt} onChange={v => setForm(f => ({ ...f, excerpt: v }))}
                                placeholder="Write a compelling 1-2 sentence summary of this article..." rows={4} />
                              <p className="text-[11px] mt-1" style={{ color: form.excerpt.length > 160 ? '#F87171' : '#6B7280' }}>
                                {form.excerpt.length}/160 characters
                              </p>
                            </Field>
                          </div>
                        </div>
                      )}

                      {activeTab === 'seo' && (
                        <div className="p-6 max-w-4xl space-y-6">
                          {/* SEO Card */}
                          <div className="rounded-2xl border p-6 space-y-5 animate-[slideUp_0.3s_ease-out]" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                            <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                              <Globe size={18} className="text-brand animate-pulse" />
                              <h3 className="text-[12px] font-extrabold uppercase tracking-widest text-[#111]">SEO & Search Settings</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <Field label="Target Search Phrase (Focus Keyword)" hint="What phrase do you want people to type into Google to find this post? (e.g., 'web design agency')">
                                <TextInput value={form.focusKeyword || ''} onChange={v => setForm(f => ({ ...f, focusKeyword: v }))} placeholder="e.g. web design agency" />
                              </Field>
                              <Field label="Original Source Link (Canonical URL)" hint="If this post was copied from another website, paste the original link here. Otherwise, leave it blank.">
                                <TextInput value={form.canonicalUrl || ''} onChange={v => setForm(f => ({ ...f, canonicalUrl: v }))} placeholder="https://..." />
                              </Field>
                            </div>

                            <Field label="Search Title (Meta Title)" hint="This is the main title that will show up in Google search results. Keep it between 30 and 60 letters. If you leave it blank, we will use your post title.">
                              <TextInput value={form.metaTitle || ''} onChange={v => setForm(f => ({ ...f, metaTitle: v }))} placeholder="SEO title for Google search..." />
                              <div className="flex items-center justify-between mt-1 text-[11px]">
                                <span style={{ color: (form.metaTitle || '').length > 60 || (form.metaTitle || '').length < 30 ? '#F97316' : '#22C55E' }}>
                                  {(form.metaTitle || '').length} characters (Ideal: 30-60)
                                </span>
                                <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
                                  <div className="h-full rounded-full transition-all" style={{
                                    width: `${Math.min(100, ((form.metaTitle || '').length / 60) * 100)}%`,
                                    background: (form.metaTitle || '').length > 60 || (form.metaTitle || '').length < 30 ? '#F97316' : '#22C55E'
                                  }} />
                                </div>
                              </div>
                            </Field>

                            <Field label="Search Summary (Meta Description)" hint="A short summary (100 to 160 letters) shown under your title in Google search results. If you leave it blank, we will use your short summary.">
                              <TextArea value={form.metaDescription || ''} onChange={v => setForm(f => ({ ...f, metaDescription: v }))}
                                placeholder="Describe this article for search engines..." rows={3} />
                              <div className="flex items-center justify-between mt-1 text-[11px]">
                                <span style={{ color: (form.metaDescription || '').length > 160 || (form.metaDescription || '').length < 100 ? '#F97316' : '#22C55E' }}>
                                  {(form.metaDescription || '').length} characters (Ideal: 100-160)
                                </span>
                                <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
                                  <div className="h-full rounded-full transition-all" style={{
                                    width: `${Math.min(100, ((form.metaDescription || '').length / 160) * 100)}%`,
                                    background: (form.metaDescription || '').length > 160 || (form.metaDescription || '').length < 100 ? '#F97316' : '#22C55E'
                                  }} />
                                </div>
                              </div>
                            </Field>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                              <Field label="Show in Google Search (Indexing)" hint="Do you want search engines like Google to show this post in search results?">
                                <select value={form.robotsIndex ? 'index' : 'noindex'} onChange={e => setForm(f => ({ ...f, robotsIndex: e.target.value === 'index' }))}
                                  className="w-full rounded-xl border px-4 py-3 text-[14px] font-semibold focus:outline-none focus:border-brand transition-all"
                                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(0,0,0,0.08)', color: darkText }}>
                                  <option value="index">Yes, show in search results (Recommended)</option>
                                  <option value="noindex">No, hide from search results</option>
                                </select>
                              </Field>
                              <Field label="Search Engine Link Following" hint="Should Google follow the web links inside this post to discover other pages?">
                                <select value={form.robotsFollow ? 'follow' : 'nofollow'} onChange={e => setForm(f => ({ ...f, robotsFollow: e.target.value === 'follow' }))}
                                  className="w-full rounded-xl border px-4 py-3 text-[14px] font-semibold focus:outline-none focus:border-brand transition-all"
                                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(0,0,0,0.08)', color: darkText }}>
                                  <option value="follow">Yes, follow links (Recommended)</option>
                                  <option value="nofollow">No, ignore links</option>
                                </select>
                              </Field>
                            </div>

                            <hr className="border-gray-100" />

                            <div>
                              <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-3 text-[#4B5563]">Google Search Snippet Preview</label>
                              <div className="rounded-xl border p-4 bg-white shadow-sm" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center border text-[11px] font-bold text-gray-500">ET</div>
                                  <div>
                                    <p className="text-[12px] font-semibold text-gray-800 leading-none">Lush Software Development</p>
                                    <p className="text-[10px] text-gray-400 mt-0.5 leading-none">https://LUSH SOFTWARE DEVELOPMENT › blog › {form.slug || 'your-slug'}</p>
                                  </div>
                                </div>
                                <p className="text-[17px] font-semibold text-[#1a0dab] leading-snug hover:underline cursor-pointer">
                                  {(form.metaTitle || form.title || 'Your Article Title').substring(0, 60)}{(form.metaTitle || form.title || '').length > 60 ? '...' : ''}
                                </p>
                                <p className="text-[13px] mt-1 text-gray-600 leading-relaxed">
                                  {form.robotsIndex ? (
                                    (form.metaDescription || form.excerpt || 'Write a meta description to stand out in Google Search results. Click to edit.').substring(0, 160)
                                  ) : (
                                    <span className="text-red-500 italic">No snippet available. This page is set to 'noindex' and will not appear in search results.</span>
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Social Previews and Images Card */}
                          <div className="rounded-2xl border p-6 space-y-5 animate-[slideUp_0.3s_ease-out_0.1s]" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                            <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                              <Image size={18} className="text-[#8B5CF6]" />
                              <h3 className="text-[12px] font-extrabold uppercase tracking-widest text-[#111]">Social Media Metadata</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <ImageUploadField
                                value={form.ogImage || ''}
                                onChange={url => setForm(f => ({ ...f, ogImage: url }))}
                                label="Facebook OpenGraph Image (1200x630)"
                              />
                              <ImageUploadField
                                value={form.twitterImage || ''}
                                onChange={url => setForm(f => ({ ...f, twitterImage: url }))}
                                label="Twitter/X Card Image (1200x600)"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3">
                              {/* Facebook Preview */}
                              <div>
                                <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-3 text-[#4B5563]">Facebook Share Preview</label>
                                <div className="rounded-xl overflow-hidden border shadow-sm bg-[#F2F3F5] text-left" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                                  {form.ogImage || form.coverImage ? (
                                    <img src={form.ogImage || form.coverImage} alt="OG Card" className="w-full h-40 object-cover" />
                                  ) : (
                                    <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-400">
                                      <Image size={24} />
                                    </div>
                                  )}
                                  <div className="px-4 py-3 bg-[#F2F3F5] border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                                    <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">LUSH SOFTWARE DEVELOPMENT</p>
                                    <p className="text-[14px] font-bold text-gray-900 mt-1 truncate">{form.metaTitle || form.title || 'Post Title'}</p>
                                    <p className="text-[12px] text-gray-500 mt-0.5 truncate">{(form.metaDescription || form.excerpt || '').substring(0, 100)}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Twitter/X Preview */}
                              <div>
                                <label className="block text-[11px] font-extrabold uppercase tracking-widest mb-3 text-[#4B5563]">Twitter / X Share Preview</label>
                                <div className="rounded-xl overflow-hidden border shadow-sm bg-white text-left" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                                  {form.twitterImage || form.coverImage ? (
                                    <img src={form.twitterImage || form.coverImage} alt="Twitter Card" className="w-full h-40 object-cover" />
                                  ) : (
                                    <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-300">
                                      <Image size={24} />
                                    </div>
                                  )}
                                  <div className="px-4 py-3 border-t bg-white" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                                    <div className="flex items-center gap-1">
                                      <Link2 size={10} className="text-gray-400" />
                                      <p className="text-[10px] text-gray-400">LUSH SOFTWARE DEVELOPMENT</p>
                                    </div>
                                    <p className="text-[13px] font-bold text-gray-900 mt-1 truncate">{form.metaTitle || form.title || 'Post Title'}</p>
                                    <p className="text-[11px] text-gray-500 mt-0.5 truncate">{(form.metaDescription || form.excerpt || '').substring(0, 100)}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* SEO Analysis Card */}
                          <div className="rounded-2xl border p-6 space-y-5 animate-[slideUp_0.3s_ease-out_0.2s]" style={{ background: darkSurface, borderColor: 'rgba(0,0,0,0.06)' }}>
                            <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                              <Activity size={18} className="text-emerald-500" />
                              <h3 className="text-[12px] font-extrabold uppercase tracking-widest text-[#111]">Real-time SEO Analysis</h3>
                            </div>

                            {(() => {
                              const contentText = (form.content || '').replace(/<[^>]*>/g, ' ').toLowerCase()
                              const focusKeywordLower = (form.focusKeyword || '').trim().toLowerCase()
                              const titleLower = (form.title || '').toLowerCase()
                              const descriptionLower = (form.metaDescription || form.excerpt || '').toLowerCase()
                              const slugLower = (form.slug || '').toLowerCase()

                              // Count keyword density
                              let density = 0
                              let keywordCount = 0
                              const words = contentText.split(/\s+/).filter(Boolean)
                              const totalWords = words.length
                              if (focusKeywordLower && totalWords > 0) {
                                const escapedKeyword = focusKeywordLower.replace(/[-/\\^$*+?.()|[\]{}]/g, '$&')
                                const matches = contentText.match(new RegExp(escapedKeyword, 'g'))
                                keywordCount = matches ? matches.length : 0
                                density = (keywordCount / totalWords) * 100
                              }

                              const checks = [
                                { label: 'Google title has a good length (30 to 60 characters)', pass: (form.metaTitle || '').length >= 30 && (form.metaTitle || '').length <= 60, score: 10, type: 'critical' },
                                { label: 'Google description has a good length (100 to 160 characters)', pass: (form.metaDescription || '').length >= 100 && (form.metaDescription || '').length <= 160, score: 15, type: 'critical' },
                                { label: 'Post web-link (URL slug) is clean and readable', pass: !!form.slug && form.slug.length > 3, score: 10, type: 'critical' },
                                { label: 'Cover image is set (makes the post look engaging)', pass: !!form.coverImage, score: 10, type: 'recommended' },
                                { label: 'Post content is long enough (over 300 words)', pass: wordCountVal >= 300, score: 15, type: 'recommended' },
                              ]

                              if (focusKeywordLower) {
                                checks.push(
                                  { label: `Target phrase "${form.focusKeyword}" is in the post title`, pass: titleLower.includes(focusKeywordLower), score: 10, type: 'critical' },
                                  { label: `Target phrase "${form.focusKeyword}" is in the Google description`, pass: descriptionLower.includes(focusKeywordLower), score: 10, type: 'critical' },
                                  { label: `Target phrase "${form.focusKeyword}" is in the web-link (URL slug)`, pass: slugLower.includes(focusKeywordLower), score: 10, type: 'critical' },
                                  { label: `Target phrase "${form.focusKeyword}" is used in the article body`, pass: contentText.includes(focusKeywordLower), score: 10, type: 'recommended' },
                                  { label: `Target phrase is used in moderation (used ${keywordCount} times, density: ${density.toFixed(2)}%)`, pass: density >= 0.5 && density <= 2.5, score: 10, type: 'recommended' }
                                )
                              } else {
                                checks.push(
                                  { label: 'Enter a Target Search Phrase above to unlock automated search ranking tips', pass: false, score: 0, type: 'neutral' }
                                )
                              }

                              const scoreMax = checks.reduce((acc, c) => acc + c.score, 0)
                              const scoreEarned = checks.reduce((acc, c) => acc + (c.pass ? c.score : 0), 0)
                              const pct = scoreMax > 0 ? Math.round((scoreEarned / scoreMax) * 100) : 0
                              const grade = pct >= 90 ? { g: 'A+', c: '#22c55e' } : pct >= 80 ? { g: 'A', c: '#10b981' } : pct >= 70 ? { g: 'B', c: '#f59e0b' } : pct >= 50 ? { g: 'C', c: '#f97316' } : { g: 'D', c: '#ef4444' }

                              return (
                                <>
                                  <div className="flex items-center justify-between p-4 rounded-2xl border bg-gray-50/50" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                                    <div className="space-y-1">
                                      <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">SEO Score</p>
                                      <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-gray-900">{pct}</span>
                                        <span className="text-gray-400 font-bold">/ 100</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <div className="text-right">
                                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Content Grade</p>
                                        <p className="text-lg font-black" style={{ color: grade.c }}>Grade {grade.g}</p>
                                      </div>
                                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg border shadow-sm" style={{ background: grade.c + '10', borderColor: grade.c + '30', color: grade.c }}>
                                        {grade.g}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <label className="block text-[11px] font-extrabold uppercase tracking-widest text-[#4B5563]">Checklist Details</label>
                                    <div className="divide-y border rounded-xl overflow-hidden bg-white" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                                      {checks.map(item => (
                                        <div key={item.label} className="flex items-center justify-between gap-4 px-4 py-3 text-[13px] font-semibold">
                                          <div className="flex items-center gap-3 min-w-0">
                                            {item.type === 'neutral' ? (
                                              <AlertCircle size={16} className="text-blue-500 shrink-0" />
                                            ) : item.pass ? (
                                              <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                                            ) : item.type === 'critical' ? (
                                              <AlertCircle size={16} className="text-red-400 shrink-0" />
                                            ) : (
                                              <AlertCircle size={16} className="text-amber-400 shrink-0" />
                                            )}
                                            <span className="truncate" style={{ color: item.pass ? '#111111' : item.type === 'neutral' ? '#0776FC' : '#6B7280' }}>
                                              {item.label}
                                            </span>
                                          </div>
                                          {item.score > 0 && (
                                            <span className="text-[11px] font-bold shrink-0 px-2 py-0.5 rounded-lg" style={{
                                              background: item.pass ? 'rgba(34,197,94,0.1)' : 'rgba(0,0,0,0.04)',
                                              color: item.pass ? '#22c55e' : '#9CA3AF'
                                            }}>
                                              +{item.score} pts
                                            </span>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </>
                              )
                            })()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

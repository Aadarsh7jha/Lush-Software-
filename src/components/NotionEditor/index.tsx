import { useEditor, EditorContent } from '@tiptap/react'
import { Node, mergeAttributes } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import CharacterCount from '@tiptap/extension-character-count'
import Highlight from '@tiptap/extension-highlight'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Typography from '@tiptap/extension-typography'
import Focus from '@tiptap/extension-focus'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import { TextStyle, Color } from '@tiptap/extension-text-style'
import { createLowlight } from 'lowlight'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import css from 'highlight.js/lib/languages/css'
import html from 'highlight.js/lib/languages/xml'
import python from 'highlight.js/lib/languages/python'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import sql from 'highlight.js/lib/languages/sql'
import { useState, useRef, useEffect, useImperativeHandle, forwardRef, useCallback } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code,
  Highlighter, Link as LinkIcon, Heading1, Heading2, Heading3,
  List, ListOrdered, CheckSquare, Quote, TerminalSquare,
  Table as TableIcon, Minus, Image as ImageIcon,
  AlignLeft, AlignCenter, AlignRight, X, Check,
  Maximize2, Minimize2, Subscript as SubIcon, Superscript as SupIcon,
  Type, Info, AlertTriangle, Lightbulb, AlertCircle, Copy,
  Undo2, Redo2, RemoveFormatting, Play, ChevronRight, FileText,
  Edit3, Smile
} from 'lucide-react'
import { trackBlogSlashCommand, trackBlogCodeCopy, trackBlogImageUpload } from '../../analytics/blog'
import './EditorStyles.css'

// ── Lowlight ───────────────────────────────────────────────────────────────
const lowlight = createLowlight()
lowlight.register('javascript', javascript); lowlight.register('js', javascript)
lowlight.register('typescript', typescript); lowlight.register('ts', typescript)
lowlight.register('css', css); lowlight.register('html', html); lowlight.register('xml', html)
lowlight.register('python', python); lowlight.register('py', python)
lowlight.register('bash', bash); lowlight.register('sh', bash)
lowlight.register('json', json); lowlight.register('sql', sql)

// ── Public types ────────────────────────────────────────────────────────────
export interface NotionEditorRef {
  getHTML: () => string
  getWordCount: () => number
}

interface NotionEditorProps {
  content: string
  onChange: (html: string) => void
  placeholder?: string
}

interface SlashItem {
  title: string
  desc: string
  icon: ReactNode
  category: 'basic' | 'lists' | 'media' | 'advanced'
  kbd?: string
  command: (e: ReturnType<typeof useEditor>) => void
}

// ── Readability score (Flesch-Kincaid approximation) ───────────────────────
function calcReadability(html: string): number {
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return 0
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 3).length || 1
  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = words.length || 1
  const syllables = words.reduce((acc, w) => acc + Math.max(1, w.toLowerCase().replace(/[^aeiouy]/g, '').length), 0)
  const score = 206.835 - 1.015 * (wordCount / sentences) - 84.6 * (syllables / wordCount)
  return Math.max(0, Math.min(100, Math.round(score)))
}

function readabilityLabel(score: number): { label: string; color: string } {
  if (score >= 70) return { label: 'Easy', color: '#22c55e' }
  if (score >= 50) return { label: 'Medium', color: '#f59e0b' }
  if (score >= 30) return { label: 'Hard', color: '#ef4444' }
  return { label: 'Very Hard', color: '#dc2626' }
}

function wordCount(html: string) {
  return html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length
}

// ── Uploadcare helper ───────────────────────────────────────────────────────
async function uploadToUploadcare(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('UPLOADCARE_PUB_KEY', '4e3ed93b8a150f3e1616')
  formData.append('UPLOADCARE_STORE', '1')
  formData.append('file', file)
  const res = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: formData })
  const data = await res.json()
  if (!data.file) throw new Error('Upload failed')
  return `https://ucarecdn.com/${data.file}/`
}

// ── Callout Extension ──────────────────────────────────────────────────────
const CalloutExtension = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      type: {
        default: 'info',
        parseHTML: element => element.getAttribute('data-type') || 'info',
        renderHTML: attributes => ({ 'data-type': attributes.type }),
      },
      icon: {
        default: 'ℹ️',
        parseHTML: element => element.getAttribute('data-icon') || 'ℹ️',
        renderHTML: attributes => ({ 'data-icon': attributes.icon }),
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div.callout-block',
        contentElement: '.callout-content',
        getAttrs: element => {
          const el = element as HTMLElement
          const classes = el.className.split(' ')
          const typeClass = classes.find(c => c.startsWith('callout-'))
          const type = typeClass ? typeClass.replace('callout-', '') : 'info'
          const icon = el.querySelector('.callout-icon')?.textContent || 'ℹ️'
          return { type, icon }
        },
      },
    ]
  },

  renderHTML({ node, HTMLAttributes }) {
    const type = node.attrs.type
    const icon = node.attrs.icon
    return [
      'div',
      mergeAttributes(HTMLAttributes, { class: `callout-block callout-${type}`, 'data-type': type, 'data-icon': icon }),
      ['span', { class: 'callout-icon', contenteditable: 'false' }, icon],
      ['div', { class: 'callout-content' }, 0],
    ]
  },
})

// ── Details / Spoiler Extension ───────────────────────────────────────────
const DetailsExtension = Node.create({
  name: 'details',
  group: 'block',
  content: 'detailsSummary block+',
  defining: true,
  parseHTML() {
    return [{ tag: 'details' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['details', mergeAttributes(HTMLAttributes), 0]
  },
})

const DetailsSummaryExtension = Node.create({
  name: 'detailsSummary',
  content: 'inline*',
  defining: true,
  parseHTML() {
    return [{ tag: 'summary' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['summary', mergeAttributes(HTMLAttributes), 0]
  },
})

// ── Page Icons ─────────────────────────────────────────────────────────────
const PAGE_EMOJIS = [
  '📝', '✍️', '📖', '🚀', '💡', '🌟', '🎯', '🔥',
  '💎', '⚡', '🌈', '🎨', '🛠️', '📊', '🔬', '🌍',
  '💻', '🤖', '🎵', '🏆', '🦋', '🌿', '❤️', '🧠',
  '📸', '🎬', '🌙', '☀️', '🎪', '🧪', '🔮', '🎭',
]

// ── Slash Commands ─────────────────────────────────────────────────────────
const SLASH_ITEMS: SlashItem[] = [
  // Basic
  { category: 'basic', title: 'Text', desc: 'Plain paragraph', kbd: 'P', icon: <Type size={16} />, command: e => e?.chain().focus().setParagraph().run() },
  { category: 'basic', title: 'Emoji', desc: 'Insert an emoji', kbd: 'emo', icon: <Smile size={16} />, command: () => { /* handled in execSlash */ } },
  { category: 'basic', title: 'Link', desc: 'Insert a hyperlink', kbd: 'link', icon: <LinkIcon size={16} />, command: e => {
      const url = prompt('Enter URL:');
      if (url) {
        if (e?.state.selection.empty) {
          e?.chain().focus().insertContent(`<a href="${url}">${url}</a>`).run()
        } else {
          e?.chain().focus().setLink({ href: url, target: '_blank' }).run()
        }
      }
  } },
  { category: 'basic', title: 'Heading 1', desc: 'Large section title', kbd: 'H1', icon: <Heading1 size={16} />, command: e => e?.chain().focus().toggleHeading({ level: 1 }).run() },
  { category: 'basic', title: 'Heading 2', desc: 'Medium sub-heading', kbd: 'H2', icon: <Heading2 size={16} />, command: e => e?.chain().focus().toggleHeading({ level: 2 }).run() },
  { category: 'basic', title: 'Heading 3', desc: 'Small sub-heading', kbd: 'H3', icon: <Heading3 size={16} />, command: e => e?.chain().focus().toggleHeading({ level: 3 }).run() },
  { category: 'basic', title: 'Blockquote', desc: 'Highlighted quote', kbd: '"', icon: <Quote size={16} />, command: e => e?.chain().focus().toggleBlockquote().run() },
  { category: 'basic', title: 'Divider', desc: 'Horizontal separator', kbd: '---', icon: <Minus size={16} />, command: e => e?.chain().focus().setHorizontalRule().run() },
  // Lists
  { category: 'lists', title: 'Bullet List', desc: 'Unordered list', kbd: '-', icon: <List size={16} />, command: e => e?.chain().focus().toggleBulletList().run() },
  { category: 'lists', title: 'Numbered List', desc: 'Ordered list', kbd: '1.', icon: <ListOrdered size={16} />, command: e => e?.chain().focus().toggleOrderedList().run() },
  { category: 'lists', title: 'Todo List', desc: 'Interactive checkboxes', kbd: '[]', icon: <CheckSquare size={16} />, command: e => e?.chain().focus().toggleTaskList().run() },
  // Media
  { category: 'media', title: 'Image', desc: 'Upload or paste URL', icon: <ImageIcon size={16} />, command: () => { /* handled by modal */ } },
  { category: 'media', title: 'Table', desc: '3×3 spreadsheet grid', kbd: 'tbl', icon: <TableIcon size={16} />, command: e => e?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
  { category: 'media', title: 'Code Block', desc: 'Syntax-highlighted code', kbd: '```', icon: <TerminalSquare size={16} />, command: e => e?.chain().focus().toggleCodeBlock({ language: 'javascript' }).run() },
  // Advanced (Callouts)
  { category: 'advanced', title: 'Info Callout', desc: 'Blue information note', icon: <Info size={16} />, command: e => {
      e?.chain().focus().insertContent({
        type: 'callout',
        attrs: { type: 'info', icon: 'ℹ️' },
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Add your information here...' }] }]
      }).run()
  } },
  { category: 'advanced', title: 'Warning Callout', desc: 'Yellow caution note', icon: <AlertTriangle size={16} />, command: e => {
      e?.chain().focus().insertContent({
        type: 'callout',
        attrs: { type: 'warning', icon: '⚠️' },
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Add your warning here...' }] }]
      }).run()
  } },
  { category: 'advanced', title: 'Tip Callout', desc: 'Green tip or success note', icon: <Lightbulb size={16} />, command: e => {
      e?.chain().focus().insertContent({
        type: 'callout',
        attrs: { type: 'tip', icon: '💡' },
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Add your tip here...' }] }]
      }).run()
  } },
  { category: 'advanced', title: 'Danger Callout', desc: 'Red danger or error note', icon: <AlertCircle size={16} />, command: e => {
      e?.chain().focus().insertContent({
        type: 'callout',
        attrs: { type: 'danger', icon: '🚨' },
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Add your danger note here...' }] }]
      }).run()
  } },
  { category: 'media', title: 'YouTube', desc: 'Embed a YouTube video', kbd: 'yt', icon: <Play size={16}/>, command: e => {
    const url = prompt('YouTube URL:'); if (!url) return;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    const id = match?.[1]; if (!id) return;
    const html = `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;margin:1.5rem 0"><iframe src="https://www.youtube.com/embed/${id}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;border-radius:12px" allowfullscreen loading="lazy"></iframe></div>`;
    e?.chain().focus().insertContent(html).run()
  }},
  { category: 'advanced', title: 'Spoiler', desc: 'Collapsible reveal block', kbd: '>>>', icon: <ChevronRight size={16}/>, command: e => {
    e?.chain().focus().insertContent({
      type: 'details',
      content: [
        { type: 'detailsSummary', content: [{ type: 'text', text: 'Click to reveal' }] },
        { type: 'paragraph', content: [{ type: 'text', text: 'Hidden content goes here...' }] }
      ]
    }).run()
  }},
  { category: 'advanced', title: 'Note Callout', desc: 'Simple note block', icon: <FileText size={16}/>, command: e => {
      e?.chain().focus().insertContent({
        type: 'callout',
        attrs: { type: 'info', icon: '📌' },
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Write your note here...' }] }]
      }).run()
  } },
]

const CATEGORY_LABELS: Record<string, string> = {
  basic: 'Basic Blocks',
  lists: 'Lists',
  media: 'Media & Code',
  advanced: 'Callout Blocks',
}
const CATEGORIES = ['basic', 'lists', 'media', 'advanced'] as const

// ── Image Insert Modal ──────────────────────────────────────────────────────
function ImageInsertModal({ onInsert, onClose }: {
  onInsert: (url: string) => void; onClose: () => void
}) {
  const [uploading, setUploading] = useState(false)
  const [urlInput, setUrlInput] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return
    setUploading(true)
    try { const url = await uploadToUploadcare(file); onInsert(url); trackBlogImageUpload({ upload_source: 'file', image_type: file.type }); onClose() }
    catch { alert('Upload failed') }
    finally { setUploading(false) }
  }

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}>
      <div className="rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={e => e.stopPropagation()}
        style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[15px] font-extrabold text-gray-900">Insert Image</p>
            <p className="text-[12px] text-gray-400 mt-0.5">Upload a file or paste a URL</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"><X size={15} /></button>
        </div>

        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
          onClick={() => fileRef.current?.click()}
          className={`cursor-pointer rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 py-9 mb-4 transition-all ${dragOver ? 'border-[#0776FC] bg-[#0776FC]/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
          {uploading ? (
            <div className="w-7 h-7 rounded-full border-2 border-[#0776FC] border-t-transparent animate-spin" />
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-[#0776FC]/10 flex items-center justify-center">
                <ImageIcon size={22} className="text-[#0776FC]" />
              </div>
              <div className="text-center">
                <p className="text-[13px] font-semibold text-gray-700">Drop image or <span className="text-[#0776FC]">browse</span></p>
                <p className="text-[11px] text-gray-400 mt-0.5">PNG, JPG, WebP · Uploadcare CDN</p>
              </div>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = '' }} />

        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Or paste image URL</p>
        <div className="flex gap-2">
          <input type="url" value={urlInput} onChange={e => setUrlInput(e.target.value)}
            placeholder="https://..."
            className="flex-1 rounded-xl border px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#0776FC] transition-all"
            style={{ borderColor: '#e5e7eb', color: '#111' }}
            onKeyDown={e => { if (e.key === 'Enter' && urlInput) { onInsert(urlInput); trackBlogImageUpload({ upload_source: 'url' }); onClose() } }} />
          <button onClick={() => { if (urlInput) { onInsert(urlInput); trackBlogImageUpload({ upload_source: 'url' }); onClose() } }}
            className="px-4 py-2 bg-[#0776FC] text-white text-[12px] font-bold rounded-xl hover:bg-[#0660d4] transition-colors flex items-center gap-1.5">
            <Check size={14} />Insert
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

// ── Emoji Picker ───────────────────────────────────────────────────────────
function EmojiPicker({ onSelect, onClose }: { onSelect: (e: string) => void; onClose: () => void }) {
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.1)', backdropFilter: 'blur(2px)' }} onClick={onClose}>
      <div className="emoji-picker-popup bg-white rounded-2xl shadow-xl p-5 border border-gray-100 relative" onClick={e => e.stopPropagation()}>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-3">Choose an icon</p>
        <div className="emoji-grid">
          {PAGE_EMOJIS.map(emoji => (
            <button key={emoji} className="emoji-btn" onClick={() => { onSelect(emoji); onClose() }}>{emoji}</button>
          ))}
        </div>
        <button onClick={() => { onSelect(''); onClose() }} className="mt-3 w-full text-[11px] font-bold text-gray-400 hover:text-gray-600 transition-colors py-1">
          Remove icon
        </button>
      </div>
    </div>,
    document.body
  )
}

// ── Slash Command Menu ─────────────────────────────────────────────────────
function SlashMenu({ items, selectedIdx, pos, onSelect }: {
  items: SlashItem[]; selectedIdx: number
  pos: { x: number; y: number }; onSelect: (item: SlashItem) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.querySelectorAll('.slash-command-item')[selectedIdx]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [selectedIdx])

  const grouped = CATEGORIES
    .map(cat => ({ cat, items: items.filter(i => i.category === cat) }))
    .filter(g => g.items.length > 0)

  let globalIdx = 0

  return createPortal(
    <div ref={ref} className="slash-command-menu custom-scrollbar"
      style={{ position: 'fixed', left: Math.min(pos.x, window.innerWidth - 340), top: Math.min(pos.y + 8, window.innerHeight - 440), zIndex: 9999 }}>
      {items.length === 0
        ? <p className="px-4 py-5 text-center text-[13px] text-gray-400 font-medium">No commands match</p>
        : grouped.map(({ cat, items: catItems }) => (
          <div key={cat}>
            <p className="slash-category-label">{CATEGORY_LABELS[cat]}</p>
            {catItems.map(item => {
              const idx = globalIdx++
              return (
                <button key={item.title} className={`slash-command-item${idx === selectedIdx ? ' is-selected' : ''}`}
                  onMouseDown={e => { e.preventDefault(); onSelect(item) }}>
                  <span className="slash-command-item-icon">{item.icon}</span>
                  <span className="slash-command-item-text">
                    <span className="slash-command-item-title">{item.title}</span>
                    <span className="slash-command-item-desc">{item.desc}</span>
                  </span>
                  {item.kbd && <span className="slash-command-item-kbd">{item.kbd}</span>}
                </button>
              )
            })}
          </div>
        ))
      }
    </div>,
    document.body
  )
}

// ── Floating Bubble Menu ───────────────────────────────────────────────────
function FloatingBubble({ editor }: { editor: NonNullable<ReturnType<typeof useEditor>> }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [linkMode, setLinkMode] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')

  useEffect(() => {
    const update = () => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || !sel.rangeCount) { setPos(null); setLinkMode(false); return }
      if (editor.isActive('codeBlock')) { setPos(null); return }
      const rect = sel.getRangeAt(0).getBoundingClientRect()
      if (!rect.width) { setPos(null); return }
      setPos({ x: rect.left + rect.width / 2, y: rect.top - 12 })
    }
    document.addEventListener('selectionchange', update)
    return () => document.removeEventListener('selectionchange', update)
  }, [editor])

  if (!pos) return null

  const applyLink = () => {
    if (linkUrl) editor.chain().focus().setLink({ href: linkUrl, target: '_blank' }).run()
    else editor.chain().focus().unsetLink().run()
    setLinkMode(false); setLinkUrl('')
  }

  const COLORS = ['#0776FC', '#e84b3a', '#16a34a', '#d97706', '#7c3aed', '#111', '#ec4899']

  const BTN_MARKS = [
    { name: 'Bold', icon: <Bold size={14} />, active: editor.isActive('bold'), fn: () => editor.chain().focus().toggleBold().run() },
    { name: 'Italic', icon: <Italic size={14} />, active: editor.isActive('italic'), fn: () => editor.chain().focus().toggleItalic().run() },
    { name: 'Underline', icon: <UnderlineIcon size={14} />, active: editor.isActive('underline'), fn: () => editor.chain().focus().toggleUnderline().run() },
    { name: 'Strike', icon: <Strikethrough size={14} />, active: editor.isActive('strike'), fn: () => editor.chain().focus().toggleStrike().run() },
    { name: 'Code', icon: <Code size={14} />, active: editor.isActive('code'), fn: () => editor.chain().focus().toggleCode().run() },
    { name: 'Sub', icon: <SubIcon size={14} />, active: editor.isActive('subscript'), fn: () => editor.chain().focus().toggleSubscript().run() },
    { name: 'Sup', icon: <SupIcon size={14} />, active: editor.isActive('superscript'), fn: () => editor.chain().focus().toggleSuperscript().run() },
  ]

  return createPortal(
    <div className="notion-bubble-menu"
      style={{ position: 'fixed', left: pos.x, top: pos.y, transform: 'translate(-50%,-100%)', zIndex: 9998 }}>
      {linkMode ? (
        <div className="flex items-center gap-2 px-1 py-0.5">
          <input autoFocus type="url" value={linkUrl} onChange={e => setLinkUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyLink()} placeholder="Paste URL..."
            className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1.5 text-[13px] text-white placeholder-gray-500 focus:outline-none w-52 font-medium" />
          <button className="text-white hover:text-green-400 bg-gray-700 hover:bg-gray-600 p-1.5 rounded-lg transition-colors" title="Apply"
            onMouseDown={e => { e.preventDefault(); applyLink() }}><Check size={13} /></button>
          <button className="text-gray-400 hover:text-red-400 bg-gray-700 hover:bg-gray-600 p-1.5 rounded-lg transition-colors" title="Cancel"
            onMouseDown={e => { e.preventDefault(); setLinkMode(false) }}><X size={13} /></button>
        </div>
      ) : (
        <>
          {BTN_MARKS.map(b => (
            <button key={b.name} title={b.name} onMouseDown={e => { e.preventDefault(); b.fn() }} className={b.active ? 'is-active' : ''}>{b.icon}</button>
          ))}
          <div className="divider" />
          <button title="Highlight" onMouseDown={e => { e.preventDefault(); editor.chain().focus().toggleHighlight().run() }} className={editor.isActive('highlight') ? 'is-active' : ''}>
            <Highlighter size={14} />
          </button>
          <button title="Link" onMouseDown={e => { e.preventDefault(); setLinkMode(true) }} className={editor.isActive('link') ? 'is-active' : ''}>
            <LinkIcon size={14} />
          </button>
          <div className="divider" />
          <div className="flex items-center gap-1 px-1">
            {COLORS.map(c => (
              <button key={c} title={c} onMouseDown={e => { e.preventDefault(); editor.chain().focus().setColor(c).run() }}
                style={{ background: c, width: 14, height: 14, borderRadius: '50%', padding: 0, minWidth: 14, border: editor.isActive('textStyle', { color: c }) ? '2px solid white' : '2px solid rgba(255,255,255,.15)' }}
                className="hover:scale-125 transition-transform" />
            ))}
          </div>
        </>
      )}
    </div>,
    document.body
  )
}

// ── Link Card Tooltip (Notion-style Hover/Cursor Tooltip) ───────────────────
function LinkCardTooltip({ editor }: { editor: NonNullable<ReturnType<typeof useEditor>> }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [editUrl, setEditUrl] = useState('')

  const getActiveLinkElement = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || !sel.rangeCount) return null
    let node = sel.anchorNode
    while (node && node !== editor.view.dom) {
      if (node.nodeName === 'A') {
        return node as HTMLAnchorElement
      }
      node = node.parentNode
    }
    return null
  }, [editor])

  useEffect(() => {
    const update = () => {
      if (!editor.isActive('link') || !editor.state.selection.empty) {
        setPos(null)
        setEditMode(false)
        return
      }
      const linkEl = getActiveLinkElement()
      if (!linkEl) {
        setPos(null)
        return
      }
      const rect = linkEl.getBoundingClientRect()
      setPos({ x: rect.left + rect.width / 2, y: rect.top - 8 })
    }

    editor.on('selectionUpdate', update)
    editor.on('transaction', update)
    document.addEventListener('selectionchange', update)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, { passive: true })

    return () => {
      editor.off('selectionUpdate', update)
      editor.off('transaction', update)
      document.removeEventListener('selectionchange', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update)
    }
  }, [editor, getActiveLinkElement])

  if (!pos) return null

  const linkEl = getActiveLinkElement()
  const href = linkEl?.getAttribute('href') || ''

  const handleOpenEdit = () => {
    setEditUrl(href)
    setEditMode(true)
  }

  const handleSave = () => {
    if (editUrl) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: editUrl }).run()
    } else {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
    }
    setEditMode(false)
  }

  const handleUnlink = () => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run()
    setPos(null)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(href)
  }

  return createPortal(
    <div className="notion-link-card"
      style={{ position: 'fixed', left: pos.x, top: pos.y, transform: 'translate(-50%,-100%)', zIndex: 9998 }}
      onMouseDown={e => e.stopPropagation()}
    >
      {editMode ? (
        <div className="flex items-center gap-2 p-1">
          <input
            autoFocus
            type="url"
            value={editUrl}
            onChange={e => setEditUrl(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && editUrl) handleSave()
              if (e.key === 'Escape') setEditMode(false)
            }}
            placeholder="Paste or type URL..."
            className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1.5 text-[13px] text-white placeholder-gray-500 focus:outline-none w-52 font-medium"
          />
          <button
            onMouseDown={e => { e.preventDefault(); handleSave() }}
            className="text-white hover:text-green-400 bg-gray-700 hover:bg-gray-600 p-1.5 rounded-lg transition-colors"
            title="Save"
          >
            <Check size={13} />
          </button>
          <button
            onMouseDown={e => { e.preventDefault(); setEditMode(false) }}
            className="text-gray-400 hover:text-red-400 bg-gray-700 hover:bg-gray-600 p-1.5 rounded-lg transition-colors"
            title="Cancel"
          >
            <X size={13} />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1.5 px-2 py-1.5 text-[13px] text-white font-medium">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0776FC] hover:underline max-w-[180px] truncate block pr-2 border-r border-gray-700/60"
            title={href}
          >
            {href.replace(/^https?:\/\//i, '')}
          </a>
          <button
            onMouseDown={e => { e.preventDefault(); handleOpenEdit() }}
            className="hover:text-[#0776FC] p-1 rounded hover:bg-gray-800 transition-colors"
            title="Edit Link"
          >
            <Edit3 size={13} />
          </button>
          <button
            onMouseDown={e => { e.preventDefault(); handleCopy() }}
            className="hover:text-gray-300 p-1 rounded hover:bg-gray-800 transition-colors"
            title="Copy Link"
          >
            <Copy size={13} />
          </button>
          <button
            onMouseDown={e => { e.preventDefault(); handleUnlink() }}
            className="hover:text-red-400 p-1 rounded hover:bg-gray-800 transition-colors"
            title="Remove Link"
          >
            <X size={13} />
          </button>
        </div>
      )}
    </div>,
    document.body
  )
}

// ── Main NotionEditor ──────────────────────────────────────────────────────
export const NotionEditor = forwardRef<NotionEditorRef, NotionEditorProps>(
  function NotionEditor({ content, onChange, placeholder = "Start writing… type '/' for commands" }, ref) {

  const [slashOpen, setSlashOpen] = useState(false)
  const [slashQuery, setSlashQuery] = useState('')
  const [slashIdx, setSlashIdx] = useState(0)
  const [slashPos, setSlashPos] = useState({ x: 0, y: 0 })
  const slashStart = useRef<number | null>(null)
  const [imageModalOpen, setImageModalOpen] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false)
  const [selectionTick, setSelectionTick] = useState(0)
  const [saveState, setSaveState] = useState<'saved' | 'typing' | 'error'>('saved')
  const [copiedBlock, setCopiedBlock] = useState<string | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const filteredItems = SLASH_ITEMS.filter(c =>
    !slashQuery || c.title.toLowerCase().includes(slashQuery.toLowerCase())
  )

  const closeSlash = () => { setSlashOpen(false); setSlashQuery(''); setSlashIdx(0); slashStart.current = null }

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ codeBlock: false, heading: { levels: [1, 2, 3] } }),
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({ multicolor: false }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        defaultProtocol: 'https',
        HTMLAttributes: {
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }),
      Image.configure({ inline: false, allowBase64: false }),
      TaskList.configure({ HTMLAttributes: { 'data-type': 'taskList' } }),
      TaskItem.configure({ nested: true }),
      Typography,
      Focus.configure({ className: 'has-focus', mode: 'shallowest' }),
      Placeholder.configure({ placeholder }),
      CharacterCount,
      CodeBlockLowlight.configure({ lowlight }),
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      Subscript,
      Superscript,
      CalloutExtension,
      DetailsExtension,
      DetailsSummaryExtension,
    ],
    content: content || '<p></p>',
    onUpdate({ editor }) {
      onChange(editor.getHTML())
      setSaveState('typing')
      if (saveTimer.current) clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(() => setSaveState('saved'), 1500)
    },
    onSelectionUpdate() {
      setSelectionTick(t => t + 1)
    },
    onTransaction() {
      setSelectionTick(t => t + 1)
    },
    editorProps: {
      handleKeyDown(_view, event) {
        if (!slashOpen) return false
        if (event.key === 'ArrowDown') { setSlashIdx(i => Math.min(i + 1, filteredItems.length - 1)); return true }
        if (event.key === 'ArrowUp')   { setSlashIdx(i => Math.max(i - 1, 0)); return true }
        if (event.key === 'Escape')    { closeSlash(); return true }
        if (event.key === 'Enter') {
          const cmd = filteredItems[slashIdx]
          if (cmd) { execSlash(cmd); return true }
        }
        return false
      },
      handleTextInput(view, from, _to, text) {
        if (text === '/') {
          const coords = view.coordsAtPos(from)
          setSlashPos({ x: coords.left, y: coords.bottom })
          setSlashOpen(true); setSlashQuery(''); setSlashIdx(0); slashStart.current = from + 1
        } else if (slashOpen) {
          if (text === ' ') closeSlash()
          else { setSlashQuery(prev => prev + text); setSlashIdx(0) }
        }
        return false
      },
    },
  })

  useEffect(() => {
    if (!editor || !content) return
    if (editor.getHTML() !== content) editor.commands.setContent(content || '<p></p>')
  }, [content]) // eslint-disable-line

  useImperativeHandle(ref, () => ({
    getHTML: () => editor?.getHTML() ?? '',
    getWordCount: () => wordCount(editor?.getHTML() ?? ''),
  }))

  const execSlash = useCallback((item: SlashItem) => {
    if (!editor) return
    const { from } = editor.state.selection
    const start = slashStart.current
    if (start !== null && from >= start) {
      editor.chain().focus().deleteRange({ from: start - 1, to: from }).run()
    }
    closeSlash()
    trackBlogSlashCommand({ command_title: item.title, command_category: item.category })
    if (item.title === 'Image') {
      setImageModalOpen(true)
    } else if (item.title === 'Emoji') {
      setEmojiPickerOpen(true)
    } else {
      item.command(editor)
    }
  }, [editor])  

  useEffect(() => {
    if (!slashOpen) return
    const h = (e: MouseEvent) => { if (!document.querySelector('.slash-command-menu')?.contains(e.target as HTMLElement)) closeSlash() }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [slashOpen])

  useEffect(() => {
    if (!editor || !slashOpen) return
    const h = () => {
      const { from } = editor.state.selection
      const start = slashStart.current
      if (start !== null) {
        const docSize = editor.state.doc.content.size
        const safeStart = Math.max(0, start - 1)
        const safeEnd = Math.min(docSize, start)
        const slashChar = editor.state.doc.textBetween(safeStart, safeEnd)
        if (from < start - 1 || slashChar !== '/') {
          closeSlash()
        } else {
          setSlashQuery(editor.state.doc.textBetween(start, from))
        }
      }
    }
    editor.on('update', h)
    return () => { editor.off('update', h) }
  }, [editor, slashOpen])

  // Focus mode: Escape to exit
  useEffect(() => {
    if (!focusMode) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setFocusMode(false) }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [focusMode])

  const html = editor?.getHTML() ?? ''
  const words = wordCount(html)
  const chars: number = editor?.storage?.characterCount?.characters?.() ?? 0
  const readScore = calcReadability(html)
  const readInfo = readabilityLabel(readScore)
  const activeLang = editor?.getAttributes('codeBlock').language as string | undefined
  const LANGS = ['javascript', 'typescript', 'python', 'html', 'css', 'bash', 'json', 'sql', 'rust', 'go', 'java', 'cpp', 'yaml', 'markdown']

  // Copy code block content
  const handleCopyCode = useCallback((blockId: string, code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedBlock(blockId)
      trackBlogCodeCopy({ code_length: code.length })
      setTimeout(() => setCopiedBlock(null), 2000)
    })
  }, [])

  const TOOLBAR_MARKS = [
    { name: 'Bold', icon: <Bold size={14} />, active: editor?.isActive('bold'), fn: () => editor?.chain().focus().toggleBold().run() },
    { name: 'Italic', icon: <Italic size={14} />, active: editor?.isActive('italic'), fn: () => editor?.chain().focus().toggleItalic().run() },
    { name: 'Underline', icon: <UnderlineIcon size={14} />, active: editor?.isActive('underline'), fn: () => editor?.chain().focus().toggleUnderline().run() },
    { name: 'Strike', icon: <Strikethrough size={14} />, active: editor?.isActive('strike'), fn: () => editor?.chain().focus().toggleStrike().run() },
    { name: 'Highlight', icon: <Highlighter size={14} />, active: editor?.isActive('highlight'), fn: () => editor?.chain().focus().toggleHighlight().run() },
    { name: 'Code', icon: <Code size={14} />, active: editor?.isActive('code'), fn: () => editor?.chain().focus().toggleCode().run() },
  ]

  const TOOLBAR_BLOCKS = [
    { name: 'Bullet List', icon: <List size={14} />, active: editor?.isActive('bulletList'), fn: () => editor?.chain().focus().toggleBulletList().run() },
    { name: 'Numbered List', icon: <ListOrdered size={14} />, active: editor?.isActive('orderedList'), fn: () => editor?.chain().focus().toggleOrderedList().run() },
    { name: 'Todo List', icon: <CheckSquare size={14} />, active: editor?.isActive('taskList'), fn: () => editor?.chain().focus().toggleTaskList().run() },
    { name: 'Quote', icon: <Quote size={14} />, active: editor?.isActive('blockquote'), fn: () => editor?.chain().focus().toggleBlockquote().run() },
    { name: 'Code Block', icon: <TerminalSquare size={14} />, active: editor?.isActive('codeBlock'), fn: () => editor?.chain().focus().toggleCodeBlock({ language: 'javascript' }).run() },
  ]

  const ALIGN = [
    { name: 'left', icon: <AlignLeft size={14} /> },
    { name: 'center', icon: <AlignCenter size={14} /> },
    { name: 'right', icon: <AlignRight size={14} /> },
  ]

  return (
    <div className={`notion-editor w-full bg-white relative flex flex-col ${focusMode ? 'focus-mode' : ''}`}
      data-selection-tick={selectionTick}
      style={focusMode ? { position: 'fixed', inset: 0, zIndex: 9990, overflow: 'auto' } : {}}>

      {/* ── Sticky Toolbar ── */}
      <div className="editor-sticky-toolbar flex overflow-x-auto hide-scrollbar items-center gap-1 px-4 py-2 border-b border-gray-100 bg-white/90 backdrop-blur-xl sticky top-0 z-10">
        
        {/* Undo / Redo / Clear */}
        <button type="button" title="Undo" onClick={() => editor?.chain().focus().undo().run()} disabled={!editor?.can().undo()}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-30 disabled:hover:bg-transparent transition-all shrink-0">
          <Undo2 size={14} />
        </button>
        <button type="button" title="Redo" onClick={() => editor?.chain().focus().redo().run()} disabled={!editor?.can().redo()}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-30 disabled:hover:bg-transparent transition-all shrink-0">
          <Redo2 size={14} />
        </button>
        <button type="button" title="Clear Formatting" onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-all shrink-0">
          <RemoveFormatting size={14} />
        </button>
        <div className="w-px h-5 bg-gray-200/70 mx-0.5 shrink-0" />

        {/* Heading buttons */}
        {([1, 2, 3] as const).map(l => (
          <button key={l} type="button" title={`Heading ${l}`}
            onClick={() => editor?.chain().focus().toggleHeading({ level: l }).run()}
            className={`flex items-center justify-center shrink-0 w-8 h-8 rounded-lg text-[12px] font-extrabold transition-all ${editor?.isActive('heading', { level: l }) ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
            H{l}
          </button>
        ))}

        <div className="w-px h-5 bg-gray-200/70 mx-0.5" />

        {/* Mark buttons */}
        {TOOLBAR_MARKS.map(b => (
          <button key={b.name} type="button" title={b.name} onClick={b.fn}
            className={`flex items-center justify-center shrink-0 w-8 h-8 rounded-lg transition-all ${b.active ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
            {b.icon}
          </button>
        ))}

        <div className="w-px h-5 bg-gray-200/70 mx-0.5" />

        {/* Sub / Sup */}
        <button type="button" title="Subscript" onClick={() => editor?.chain().focus().toggleSubscript().run()}
          className={`flex items-center justify-center shrink-0 w-8 h-8 rounded-lg transition-all ${editor?.isActive('subscript') ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
          <SubIcon size={14} />
        </button>
        <button type="button" title="Superscript" onClick={() => editor?.chain().focus().toggleSuperscript().run()}
          className={`flex items-center justify-center shrink-0 w-8 h-8 rounded-lg transition-all ${editor?.isActive('superscript') ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
          <SupIcon size={14} />
        </button>

        <div className="w-px h-5 bg-gray-200/70 mx-0.5" />

        {/* Block buttons */}
        {TOOLBAR_BLOCKS.map(b => (
          <button key={b.name} type="button" title={b.name} onClick={b.fn}
            className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${b.active ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
            {b.icon}
          </button>
        ))}

        <div className="w-px h-5 bg-gray-200/70 mx-0.5" />

        {/* Table / Image / HR */}
        <button type="button" title="Table" onClick={() => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-all"><TableIcon size={14} /></button>
        <button type="button" title="Upload Image" onClick={() => setImageModalOpen(true)}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-all"><ImageIcon size={14} /></button>
        <button type="button" title="Divider" onClick={() => editor?.chain().focus().setHorizontalRule().run()}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-all"><Minus size={14} /></button>

        <div className="w-px h-5 bg-gray-200/70 mx-0.5" />

        {/* Align */}
        {ALIGN.map(a => (
          <button key={a.name} type="button" title={`Align ${a.name}`}
            onClick={() => editor?.chain().focus().setTextAlign(a.name).run()}
            className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${editor?.isActive({ textAlign: a.name }) ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-800'}`}>
            {a.icon}
          </button>
        ))}

        {/* Table controls */}
        {editor?.isActive('table') && (
          <div className="flex items-center gap-1 ml-1 bg-gray-50 p-1 rounded-lg border border-gray-100 overflow-x-auto max-w-[300px] sm:max-w-none hide-scrollbar shrink-0">
            {([
              ['+Col L', () => editor.chain().focus().addColumnBefore().run(), 'text-[#0776FC] hover:bg-[#0776FC]/10', true],
              ['+Col R', () => editor.chain().focus().addColumnAfter().run(),  'text-[#0776FC] hover:bg-[#0776FC]/10', true],
              ['+Row A', () => editor.chain().focus().addRowBefore().run(),     'text-[#0776FC] hover:bg-[#0776FC]/10', true],
              ['+Row B', () => editor.chain().focus().addRowAfter().run(),      'text-[#0776FC] hover:bg-[#0776FC]/10', true],
              ['-Col', () => editor.chain().focus().deleteColumn().run(),       'text-red-500 hover:bg-red-50', true],
              ['-Row', () => editor.chain().focus().deleteRow().run(),          'text-red-500 hover:bg-red-50', true],
              ['Header Row', () => editor.chain().focus().toggleHeaderRow().run(), 'text-gray-700 hover:bg-gray-200', true],
              ['Header Col', () => editor.chain().focus().toggleHeaderColumn().run(), 'text-gray-700 hover:bg-gray-200', true],
              ['Merge', () => editor.chain().focus().mergeCells().run(),        'text-indigo-600 hover:bg-indigo-50 disabled:opacity-30', editor.can().mergeCells()],
              ['Split', () => editor.chain().focus().splitCell().run(),         'text-indigo-600 hover:bg-indigo-50 disabled:opacity-30', editor.can().splitCell()],
              ['Del Table', () => editor.chain().focus().deleteTable().run(),   'text-red-600 hover:bg-red-100 font-bold', true],
            ] as [string, () => void, string, boolean][]).map(([label, fn, cls, enabled]) => (
              <button
                key={label}
                type="button"
                disabled={!enabled}
                onMouseDown={e => { e.preventDefault(); fn() }}
                className={`px-2 py-1 rounded text-[10px] font-extrabold transition-colors whitespace-nowrap ${cls}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Code block lang switcher */}
        {editor?.isActive('codeBlock') && (
          <div className="flex items-center gap-1 ml-1 bg-gray-50 p-1 rounded-lg border border-gray-100 overflow-x-auto max-w-[220px] hide-scrollbar">
            {LANGS.map(l => (
              <button key={l} type="button"
                onClick={() => editor.chain().focus().updateAttributes('codeBlock', { language: l }).run()}
                className={`px-2 py-1 rounded text-[10px] font-bold transition-all whitespace-nowrap ${activeLang === l ? 'bg-[#0776FC] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
                {l}
              </button>
            ))}
          </div>
        )}

        {/* Spacer + Focus mode + Slash hint */}
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={() => setFocusMode(f => !f)} title={focusMode ? 'Exit focus mode' : 'Focus mode'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${focusMode ? 'bg-[#0776FC]/10 text-[#0776FC]' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-700'}`}>
            {focusMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="hidden sm:inline">{focusMode ? 'Exit Focus' : 'Focus'}</span>
          </button>
          <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-gray-400 font-semibold bg-gray-50/80 px-2.5 py-1.5 rounded-lg border border-gray-100/50">
            <kbd className="bg-white border border-gray-200 px-1.5 py-0.5 rounded shadow-sm text-gray-500 font-mono text-[10px]">/</kbd>
            <span>commands</span>
          </div>
        </div>
      </div>

      {/* ── Page Icon + Editor Content ── */}
      <div className="flex-1 relative">
        <div className="px-8 md:px-16 pt-12 pb-4 max-w-4xl mx-auto flex flex-col gap-2 relative z-0">
          {/* Spacer for editor content */}
        </div>

        {/* Code copy buttons overlay — via CSS + JS */}
        <div className="editor-content-wrapper px-8 md:px-16 py-6 min-h-[500px] relative">
          <EditorContent editor={editor} />

          {/* Copy buttons for code blocks — rendered over editor */}
          {editor?.isActive('codeBlock') && (
            <div className="absolute top-0 right-0 pointer-events-none" aria-hidden />
          )}
        </div>
      </div>

      {/* ── Code Block Copy Buttons (portal) ── */}
      <CodeCopyButtons editor={editor} copiedBlock={copiedBlock} onCopy={handleCopyCode} />

      {/* ── Footer ── */}
      <div className="editor-footer flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="autosave-dot" style={{
            width: 7, height: 7, borderRadius: '50%', display: 'inline-block',
            background: saveState === 'saved' ? '#22c55e' : saveState === 'typing' ? '#f59e0b' : '#ef4444',
            boxShadow: saveState === 'saved' ? '0 0 8px rgba(34,197,94,0.4)' : 'none',
            animation: saveState === 'typing' ? 'pulse-amber 1s infinite' : 'none',
          }} />
          <span>{saveState === 'saved' ? 'Auto-saved' : saveState === 'typing' ? 'Typing…' : 'Error'}</span>
          <span className="text-gray-200">·</span>
          <span>{words.toLocaleString()} words</span>
          <span className="text-gray-200">·</span>
          <span>{chars.toLocaleString()} chars</span>
        </div>

        <div className="readability-meter hidden sm:flex">
          <span className="mr-2">Readability:</span>
          <div className="readability-bar">
            <div className="readability-fill" style={{ width: `${readScore}%`, background: readInfo.color }} />
          </div>
          <span className="ml-2" style={{ color: readInfo.color }}>{readInfo.label}</span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-[10px]">
          <kbd className="bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-500 font-mono shadow-sm">Esc</kbd>
          <span>exit focus</span>
        </div>
      </div>

      {/* Portals */}
      {editor && <FloatingBubble editor={editor} />}
      {slashOpen && <SlashMenu items={filteredItems} selectedIdx={slashIdx} pos={slashPos} onSelect={execSlash} />}
      {imageModalOpen && (
        <ImageInsertModal
          onInsert={url => editor?.chain().focus().setImage({ src: url }).run()}
          onClose={() => setImageModalOpen(false)}
        />
      )}
      {emojiPickerOpen && (
        <EmojiPicker
          onSelect={emoji => {
            if (emoji) editor?.chain().focus().insertContent(emoji).run()
          }}
          onClose={() => setEmojiPickerOpen(false)}
        />
      )}
      {editor && <LinkCardTooltip editor={editor} />}
    </div>
  )
})

// ── Code Copy Buttons (reads DOM for pre elements) ─────────────────────────
function CodeCopyButtons({ editor, copiedBlock, onCopy }: {
  editor: ReturnType<typeof useEditor>
  copiedBlock: string | null
  onCopy: (id: string, code: string) => void
}) {
  const [blocks, setBlocks] = useState<{ id: string; top: number; right: number; code: string }[]>([])

  useEffect(() => {
    if (!editor) return
    const update = () => {
      const editorEl = document.querySelector('.notion-editor .ProseMirror')
      if (!editorEl) return
      const pres = editorEl.querySelectorAll('pre')
      const newBlocks: typeof blocks = []
      pres.forEach((pre, i) => {
        const rect = pre.getBoundingClientRect()
        const code = pre.querySelector('code')?.textContent || ''
        newBlocks.push({ id: `code-${i}`, top: rect.top + window.scrollY + 10, right: window.innerWidth - rect.right + 8, code })
      })
      setBlocks(newBlocks)
    }
    editor.on('update', update)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      editor.off('update', update)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [editor])

  if (blocks.length === 0) return null
  return createPortal(
    <>
      {blocks.map(b => (
        <div key={b.id} className="flex items-center gap-2" style={{ position: 'absolute', top: b.top, right: b.right, zIndex: 100 }}>
          <button className="code-copy-btn opacity-50 cursor-not-allowed pointer-events-none" title="Coming soon">
            <Play size={11} />Run
          </button>
          <button
            className={`code-copy-btn ${copiedBlock === b.id ? 'copied' : ''}`}
            onClick={() => onCopy(b.id, b.code)}>
            {copiedBlock === b.id ? <><Check size={11} />Copied!</> : <><Copy size={11} />Copy</>}
          </button>
        </div>
      ))}
    </>,
    document.body
  )
}

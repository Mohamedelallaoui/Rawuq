'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const QUICK_LINKS = [
  { label: 'الذكاء الاصطناعي', href: `/category/${encodeURIComponent('الذكاء الاصطناعي')}` },
  { label: 'التقنية', href: `/category/${encodeURIComponent('التقنية')}` },
  { label: 'أخبار', href: `/category/${encodeURIComponent('أخبار')}` },
  { label: 'الاقتصاد', href: `/category/${encodeURIComponent('الاقتصاد')}` },
  { label: 'العلوم والفضاء', href: `/category/${encodeURIComponent('العلوم')}` },
  { label: 'مشاريع راووق', href: '/projects' },
]

export default function SearchOverlay() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const id = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(id)
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const submitSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const q = query.trim()
    if (!q) return
    setOpen(false)
    setQuery('')
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  const overlay = mounted && open ? createPortal(
    <div className="ft-overlay" role="dialog" aria-modal="true" aria-label="البحث في راووق">
      <div className="ft-search-container">
        <form onSubmit={submitSearch} className="ft-search-row">
          <svg width="20" height="20" fill="none" stroke="#6e6e73" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ابحث في مقالات راووق"
            className="ft-search-input-overlay"
            aria-label="ابحث في مقالات راووق"
          />
          <button type="button" className="ft-search-cancel" onClick={() => setOpen(false)}>
            إلغاء
          </button>
        </form>

        <div className="ft-quick-links">
          <p className="ft-quick-title">روابط سريعة</p>
          <ul className="ft-quick-list">
            {QUICK_LINKS.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="ft-quick-link" onClick={() => setOpen(false)}>
                  <span aria-hidden="true" style={{ color: 'var(--text-tertiary)' }}>←</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body
  ) : null

  return (
    <>
      <button
        type="button"
        className="ft-icon-btn"
        aria-label="بحث"
        title="بحث"
        onClick={() => setOpen(true)}
      >
        <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.65" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
      </button>
      {overlay}
    </>
  )
}
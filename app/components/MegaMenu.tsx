'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { categories } from '../config/categories'

// Curated top-level links to keep the sticky bar sleek and single-line on desktop
const PRIMARY_NAV_NAMES = ['أخبار', 'التقنية', 'العلوم', 'الأعمال', 'الاقتصاد', 'الفن', 'آراء']
const desktopCategories = PRIMARY_NAV_NAMES
  .map(name => categories.find(c => c.name === name))
  .filter((c): c is (typeof categories)[number] => Boolean(c))

export default function MegaMenu() {
  const [activeDesktop, setActiveDesktop] = useState<string | null>(null)
  const closeTimer = useRef<number | null>(null)

  const handleMouseEnter = (name: string) => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current)
    setActiveDesktop(name)
  }

  const handleMouseLeave = () => {
    closeTimer.current = window.setTimeout(() => setActiveDesktop(null), 160)
  }

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current)
    }
  }, [])

  const activeCat = categories.find(c => c.name === activeDesktop)

  return (
    <>
      <div className="ft-desktop-links">
        <Link href="/" className="ft-desktop-link">الرئيسية</Link>
        {desktopCategories.map(cat => (
          <div
            key={cat.name}
            onMouseEnter={() => handleMouseEnter(cat.name)}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href={`/category/${encodeURIComponent(cat.name)}`}
              className={`ft-desktop-link${activeDesktop === cat.name ? ' is-active' : ''}`}
            >
              {cat.name}
            </Link>
          </div>
        ))}
        <Link href="/projects" className="ft-desktop-link">المشاريع</Link>
      </div>

      {activeDesktop && activeCat && (
        <div
          className="ft-mega-dropdown"
          onMouseEnter={() => handleMouseEnter(activeDesktop)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="ft-mega-inner">
            <p className="ft-mega-label">تصفّح قسم {activeCat.name}</p>
            <div className="ft-mega-grid">
              <Link
                href={`/category/${encodeURIComponent(activeCat.name)}`}
                className="ft-mega-primary"
                onClick={() => setActiveDesktop(null)}
              >
                كل مقالات {activeCat.name}
              </Link>
              <div className="ft-mega-subs">
                {activeCat.sub.map(sub => (
                  <Link
                    key={sub}
                    href={`/category/${encodeURIComponent(sub)}`}
                    className="ft-mega-sub"
                    onClick={() => setActiveDesktop(null)}
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function MobileMenuButton() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setMounted(true)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    setExpanded(null)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, close])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    close()
    setQuery('')
    router.push(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  const drawer = mounted && open ? createPortal(
    <div className="ft-overlay ft-drawer-overlay" role="dialog" aria-modal="true" aria-label="القائمة الرئيسية">
      <div className="ft-drawer-head">
        <Link href="/" onClick={close} className="ft-logo-link" aria-label="راووق">
          <img src="/logo.svg" alt="راووق" className="logo" />
        </Link>
        <button type="button" className="ft-icon-btn" onClick={close} aria-label="إغلاق القائمة">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="ft-drawer-body">
        <form onSubmit={submitSearch} className="ft-drawer-search">
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ابحث في راووق..."
            aria-label="ابحث في راووق"
          />
          <button type="submit" className="btn-pill-solid">بحث</button>
        </form>

        <Link href="/" className="ft-drawer-link" onClick={close}>
          <span>الرئيسية</span>
          <span aria-hidden="true" style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>‹</span>
        </Link>

        {categories.map(cat => {
          const isOpen = expanded === cat.name
          return (
            <div key={cat.name}>
              <button
                type="button"
                className="ft-drawer-cat-btn"
                onClick={() => setExpanded(isOpen ? null : cat.name)}
                aria-expanded={isOpen}
              >
                <span>{cat.name}</span>
                <span
                  aria-hidden="true"
                  style={{
                    color: 'var(--text-tertiary)',
                    fontSize: 22,
                    fontWeight: 300,
                    lineHeight: 1,
                    display: 'inline-block',
                    transition: 'transform 0.25s ease',
                    transform: isOpen ? 'rotate(45deg)' : 'none',
                  }}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="ft-drawer-sublist">
                  <Link
                    href={`/category/${encodeURIComponent(cat.name)}`}
                    className="ft-drawer-sublink"
                    style={{ color: 'var(--accent)', fontWeight: 700 }}
                    onClick={close}
                  >
                    كل {cat.name}
                  </Link>
                  {cat.sub.map(sub => (
                    <Link
                      key={sub}
                      href={`/category/${encodeURIComponent(sub)}`}
                      className="ft-drawer-sublink"
                      onClick={close}
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        <Link href="/projects" className="ft-drawer-link" onClick={close}>
          <span>مشاريع راووق</span>
          <span aria-hidden="true" style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>‹</span>
        </Link>
      </div>
    </div>,
    document.body
  ) : null

  return (
    <>
      <button
        type="button"
        className="ft-mobile-menu-btn"
        onClick={() => setOpen(true)}
        aria-label="فتح القائمة"
        aria-expanded={open}
      >
        <span className="ft-burger-line" />
        <span className="ft-burger-line" />
      </button>
      {drawer}
    </>
  )
}
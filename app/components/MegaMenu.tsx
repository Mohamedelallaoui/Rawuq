'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { useTheme } from './ThemeContext'
import { categories } from '../config/categories'
import Link from 'next/link'

export default function MegaMenu() {
  const { dark } = useTheme()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [panelMounted, setPanelMounted] = useState(false)
  const [panelVisible, setPanelVisible] = useState(false)
  const [activeDesktop, setActiveDesktop] = useState<string | null>(null)
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [mounted, setMounted] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const panelTimer = useRef<number | null>(null)
  const panelRaf = useRef<number | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const clearPanelTimers = useCallback(() => {
    if (panelTimer.current !== null) {
      clearTimeout(panelTimer.current)
      panelTimer.current = null
    }
    if (panelRaf.current !== null) {
      cancelAnimationFrame(panelRaf.current)
      panelRaf.current = null
    }
  }, [])

  const openMobileMenu = () => {
    clearPanelTimers()
    setMobileOpen(true)
    setPanelMounted(true)
    panelRaf.current = requestAnimationFrame(() => {
      panelRaf.current = requestAnimationFrame(() => {
        setPanelVisible(true)
      })
    })
  }

  const closeMobileMenu = useCallback(() => {
    clearPanelTimers()
    setMobileOpen(false)
    setPanelVisible(false)
    panelTimer.current = window.setTimeout(() => {
      setPanelMounted(false)
      setExpandedMobile(null)
      panelTimer.current = null
    }, 320)
  }, [clearPanelTimers])

  const toggleMobileMenu = () => {
    if (mobileOpen) closeMobileMenu()
    else openMobileMenu()
  }

  // Portal requires document to exist (client only)
  useEffect(() => { setMounted(true) }, [])

  // Cleanup animation timers on unmount
  useEffect(() => {
    return () => {
      clearPanelTimers()
      if (closeTimer.current !== null) clearTimeout(closeTimer.current)
    }
  }, [clearPanelTimers])

  // Lock body scroll and close on Escape when panel is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) closeMobileMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, closeMobileMenu])

  const handleMouseEnter = (name: string) => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current)
    setActiveDesktop(name)
  }

  const handleMouseLeave = () => {
    closeTimer.current = window.setTimeout(() => setActiveDesktop(null), 200)
  }

  const handleSearch = () => {
    const q = searchQuery.trim()
    if (!q) return
    closeMobileMenu()
    setSearchQuery('')
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch()
  }

  const activeCat = categories.find(c => c.name === activeDesktop)

  const navBg       = dark ? 'rgba(18,18,18,0.98)' : 'rgba(255,255,255,0.98)'
  const textColor    = dark ? '#f5f5f7' : '#1d1d1f'
  const subTextColor = dark ? '#a1a1a6' : '#6e6e73'
  const borderColor  = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'
  const bg           = dark ? '#000' : '#fff'
  const inputBg      = dark ? '#1c1c1e' : '#f5f5f7'

  /* ── MOBILE PANEL (rendered via portal to document.body) ──────── */
  const mobilePanel = mounted && panelMounted ? createPortal(
    <div
      className={`rq-menu-panel${panelVisible ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="القائمة الرئيسية"
      style={{
        position: 'fixed', inset: 0,
        // Sits above everything — no parent stacking context can trap it
        zIndex: 99999,
        background: bg,
        overflowY: 'auto',
        direction: 'rtl',
        WebkitOverflowScrolling: 'touch',
        overscrollBehavior: 'contain',
      }}
    >
      {/* Header: X on the right, Rawuq logo on the left (in RTL) */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', height: 48,
        borderBottom: `1px solid ${borderColor}`,
        position: 'sticky', top: 0, background: bg, zIndex: 1,
        direction: 'rtl',
      }}>
        <button
          type="button"
          className={`rq-menu-close${panelVisible ? ' is-open' : ''}`}
          onClick={closeMobileMenu}
          aria-label="إغلاق القائمة"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            width: 34, height: 34, display: 'flex',
            flexDirection: 'column', gap: 5,
            alignItems: 'center', justifyContent: 'center',
            color: textColor, borderRadius: 8, padding: 0,
          }}
        >
          <span className="rq-bar rq-bar-top" />
          <span className="rq-bar rq-bar-mid" />
          <span className="rq-bar rq-bar-bot" />
        </button>
        <Link href="/" onClick={closeMobileMenu} className="rq-menu-logo-link">
          <img src="/logo.svg" alt="راووق" className="logo" style={{ height: 26, width: 'auto', display: 'block' }} />
        </Link>
      </div>

      {/* Search */}
      <div className="rq-menu-item" style={{ padding: '10px 14px', borderBottom: `1px solid ${borderColor}`, transitionDelay: panelVisible ? '40ms' : '0ms' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', direction: 'rtl' }}>
          <input
            ref={searchInputRef}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKey}
            placeholder="ابحث في راووق..."
            autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
            style={{
              flex: 1, minWidth: 0, height: 38,
              padding: '0 12px',
              border: `1px solid ${borderColor}`, borderRadius: 8,
              fontSize: 16, background: inputBg, color: textColor,
              outline: 'none', direction: 'rtl',
              WebkitAppearance: 'none', boxSizing: 'border-box',
            }}
          />
          <button
            type="button"
            onClick={handleSearch}
            style={{
              height: 38, width: 64, flexShrink: 0,
              background: searchQuery.trim() ? 'var(--accent)' : (dark ? '#3a3a3c' : '#d2d2d7'),
              color: searchQuery.trim() ? '#fff' : subTextColor,
              border: 'none', borderRadius: 8,
              fontSize: 14, fontWeight: 600,
              cursor: searchQuery.trim() ? 'pointer' : 'default',
              transition: 'background 0.2s',
            }}
          >بحث</button>
        </div>
      </div>

      {/* Home link */}
      <Link href="/" onClick={closeMobileMenu} className="rq-menu-item" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', height: 52,
        fontSize: 16, fontWeight: 600,
        color: textColor, textDecoration: 'none',
        borderBottom: `1px solid ${borderColor}`,
        transitionDelay: panelVisible ? '70ms' : '0ms',
      }}>
        الرئيسية
        <span style={{ color: subTextColor, fontSize: 18 }}>‹</span>
      </Link>

      {/* Categories accordion */}
      {categories.map((cat, idx) => (
        <div
          key={cat.name}
          className="rq-menu-item"
          style={{
            borderBottom: `1px solid ${borderColor}`,
            transitionDelay: panelVisible ? `${95 + Math.min(idx, 8) * 25}ms` : '0ms',
          }}
        >
          <button
            type="button"
            onClick={() => setExpandedMobile(expandedMobile === cat.name ? null : cat.name)}
            style={{
              width: '100%', background: 'none', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 16px', height: 52, cursor: 'pointer',
              color: textColor, direction: 'rtl',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 600 }}>{cat.name}</span>
            <span style={{
              fontSize: 18, color: subTextColor,
              transition: 'transform 0.25s', display: 'inline-block',
              transform: expandedMobile === cat.name ? 'rotate(-90deg)' : 'rotate(0deg)',
            }}>‹</span>
          </button>

          {expandedMobile === cat.name && (
            <div style={{ background: dark ? '#111' : '#fafafa', padding: '4px 0' }}>
              <Link
                href={`/category/${encodeURIComponent(cat.name)}`}
                onClick={closeMobileMenu}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0 24px', height: 44,
                  fontSize: 15, fontWeight: 600,
                  color: 'var(--accent)', textDecoration: 'none',
                  borderBottom: `1px solid ${borderColor}`,
                }}
              >كل {cat.name}</Link>
              {cat.sub.map(sub => (
                <Link
                  key={sub}
                  href={`/category/${encodeURIComponent(sub)}`}
                  onClick={closeMobileMenu}
                  style={{
                    display: 'flex', alignItems: 'center',
                    padding: '0 24px', height: 44,
                    fontSize: 15, color: subTextColor,
                    textDecoration: 'none',
                    borderBottom: `1px solid ${borderColor}`,
                  }}
                >{sub}</Link>
              ))}
            </div>
          )}
        </div>
      ))}

      <div style={{ height: 'env(safe-area-inset-bottom, 20px)', minHeight: 20 }} />
    </div>,
    document.body   // ← renders directly on body, outside any stacking context
  ) : null

  return (
    <>
      {/* ── DESKTOP CATEGORY LINKS ─────────────────────────────── */}
      <div className="mega-desktop-menu" style={{ display: 'flex', alignItems: 'center' }}>
        {categories.map(cat => (
          <div
            key={cat.name}
            onMouseEnter={() => handleMouseEnter(cat.name)}
            onMouseLeave={handleMouseLeave}
            style={{ position: 'relative' }}
          >
            <Link
              href={`/category/${encodeURIComponent(cat.name)}`}
              style={{
                fontSize: 13,
                color: activeDesktop === cat.name ? textColor : subTextColor,
                textDecoration: 'none',
                padding: '0 12px', height: 44,
                display: 'flex', alignItems: 'center',
                transition: 'color 0.2s', whiteSpace: 'nowrap',
                fontWeight: activeDesktop === cat.name ? 600 : 400,
              }}
            >{cat.name}</Link>
          </div>
        ))}
      </div>

      {/* ── DESKTOP DROPDOWN ─────────────────────────────────────── */}
      {activeDesktop && activeCat && (
        <div
          onMouseEnter={() => handleMouseEnter(activeDesktop)}
          onMouseLeave={handleMouseLeave}
          style={{
            position: 'fixed', top: 48, left: 0, right: 0, zIndex: 999,
            background: navBg, backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${borderColor}`,
            padding: '28px 0',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px', direction: 'rtl' }}>
            <p style={{
              fontSize: 11, fontWeight: 600, color: 'var(--accent)',
              letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16,
            }}>{activeCat.name}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 0' }}>
              <Link href={`/category/${encodeURIComponent(activeCat.name)}`} style={{
                fontSize: 26, fontWeight: 700, color: textColor,
                textDecoration: 'none', padding: '4px 0',
                width: '100%', display: 'block',
              }}>كل {activeCat.name}</Link>
              {activeCat.sub.map(sub => (
                <Link key={sub} href={`/category/${encodeURIComponent(sub)}`} style={{
                  fontSize: 22, fontWeight: 600, color: subTextColor,
                  textDecoration: 'none', padding: '4px 0',
                  width: '100%', display: 'block', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = textColor)}
                  onMouseLeave={e => (e.currentTarget.style.color = subTextColor)}
                >{sub}</Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MOBILE HAMBURGER BUTTON ───────────────────────────────── */}
      <button
        type="button"
        className="mega-mobile-btn"
        onClick={toggleMobileMenu}
        aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
        aria-expanded={mobileOpen}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          padding: '6px 4px',
          color: dark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)',
          display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <span className={`rq-bar rq-bar-top${panelVisible ? ' is-open' : ''}`} />
        <span className={`rq-bar rq-bar-mid${panelVisible ? ' is-open' : ''}`} />
        <span className={`rq-bar rq-bar-bot${panelVisible ? ' is-open' : ''}`} />
      </button>

      {/* Portal panel injected here */}
      {mobilePanel}

      <style>{`
        .rq-menu-panel {
          opacity: 0;
          transform: translateY(-10px);
          transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .rq-menu-panel.is-open {
          opacity: 1;
          transform: translateY(0);
        }
        .rq-bar {
          display: block;
          width: 20px;
          height: 1.5px;
          border-radius: 2px;
          background: currentColor;
          transform-origin: center;
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
        }
        .rq-menu-close.is-open .rq-bar-top,
        .rq-bar-top.is-open {
          transform: translateY(6.5px) rotate(45deg);
        }
        .rq-menu-close.is-open .rq-bar-mid,
        .rq-bar-mid.is-open {
          opacity: 0;
          transform: scaleX(0);
        }
        .rq-menu-close.is-open .rq-bar-bot,
        .rq-bar-bot.is-open {
          transform: translateY(-6.5px) rotate(-45deg);
        }
        .rq-menu-logo-link {
          display: flex;
          align-items: center;
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.3s ease 0.06s, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;
        }
        .rq-menu-panel.is-open .rq-menu-logo-link {
          opacity: 1;
          transform: translateX(0);
        }
        .rq-menu-item {
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.28s ease, transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rq-menu-panel.is-open .rq-menu-item {
          opacity: 1;
          transform: translateY(0);
        }
        .rq-menu-close:hover {
          background: rgba(255, 255, 255, 0.08);
        }
        @media (prefers-reduced-motion: reduce) {
          .rq-menu-panel,
          .rq-bar,
          .rq-menu-logo-link,
          .rq-menu-item {
            transition: none !important;
          }
        }
        @media (max-width: 768px)  { .mega-desktop-menu { display: none !important; } }
        @media (min-width: 769px)  { .mega-mobile-btn   { display: none !important; } }
      `}</style>
    </>
  )
}
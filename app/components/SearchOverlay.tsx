'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from './ThemeContext'

export default function SearchOverlay() {
  const { dark } = useTheme()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const submitSearch = () => {
    const q = query.trim()
    if (!q) return
    setOpen(false)
    setQuery('')
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <>
      <button
        type="button"
        aria-label="بحث"
        onClick={() => setOpen(true)}
        style={{
          background: 'none', border: 'none',
          cursor: 'pointer', padding: 4,
          color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
          display: 'flex', alignItems: 'center'
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: dark ? 'rgba(0,0,0,0.95)' : 'rgba(255,255,255,0.97)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', paddingTop: 120,
        }}>
          <button
            type="button"
            aria-label="إغلاق البحث"
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute', top: 20, left: 24,
              background: 'none', border: 'none',
              fontSize: 28, cursor: 'pointer',
              color: dark ? '#fff' : '#000'
            }}
          >
            ✕
          </button>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') submitSearch()
              if (e.key === 'Escape') setOpen(false)
            }}
            placeholder="ابحث في راووق..."
            style={{
              width: '90%', maxWidth: 600,
              fontSize: 28, padding: '16px 24px',
              border: 'none',
              borderBottom: `2px solid ${dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`,
              background: 'transparent',
              color: dark ? '#fff' : '#000',
              outline: 'none',
              textAlign: 'right',
              direction: 'rtl',
            }}
          />
          <button
            type="button"
            onClick={submitSearch}
            style={{
              marginTop: 20,
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '10px 24px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            بحث
          </button>
        </div>
      )}
    </>
  )
}
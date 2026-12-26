import Link from 'next/link'
import MegaMenu, { MobileMenuButton } from './MegaMenu'
import SearchOverlay from './SearchOverlay'

export default function NavBar() {
  return (
    <header className="ft-nav">
      <nav className="ft-nav-inner" aria-label="التنقل الرئيسي">
        <Link href="/" className="ft-logo-link" aria-label="الرئيسية راووق">
          <img src="/logo.svg" alt="راووق" className="logo" />
        </Link>

        <MegaMenu />

        <div className="ft-nav-actions">
          <SearchOverlay />
          <Link href="/projects" className="ft-icon-btn" aria-label="مشاريع راووق" title="مشاريع راووق">
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.65" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
              <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
              <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
              <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
            </svg>
          </Link>
          <MobileMenuButton />
        </div>
      </nav>
    </header>
  )
}

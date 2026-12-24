import Link from 'next/link'
import SearchOverlay from './SearchOverlay'
import MegaMenu from './MegaMenu'

export default function NavBar() {
  return (
    <nav className="rq-nav">
      <div><MegaMenu /></div>
      <Link href="/"><img src="/logo.svg" alt="راووق" className="logo" /></Link>
      <div><SearchOverlay /></div>
    </nav>
  )
}

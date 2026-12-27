import { Link, useLocation } from 'react-router-dom'
import { BookOpen, History, Home, Library } from 'lucide-react'

export function FloatingRail() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const itemClass = (active: boolean) =>
    `transition-all duration-200 hover:scale-125 active:scale-90 ${
      active
        ? 'text-[#D4AF6A] scale-110'
        : isHome
          ? 'text-zinc-300 hover:text-white'
          : 'text-[#57534E] hover:text-[#1B1917]'
    }`

  return (
    <aside
      className={`fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 rounded-full border px-2.5 py-4 backdrop-blur-md transition-all duration-300 hover:shadow-lg sm:flex ${
        isHome
          ? 'border-white/15 bg-[#0E0D0C]/30 hover:border-white/30'
          : 'border-[#1B1917]/15 bg-[#FCF9F2]/40 hover:border-[#1B1917]/30'
      }`}
    >
      <Link to="/" title="Cover / Home" aria-label="Cover / Home" className={itemClass(pathname === '/')}>
        <Home className="h-5 w-5" aria-hidden="true" />
      </Link>
      <Link to="/library" title="Library" aria-label="Library" className={itemClass(pathname === '/library')}>
        <Library className="h-5 w-5" aria-hidden="true" />
      </Link>
      <Link to="/history" title="Reading History" aria-label="Reading History" className={itemClass(pathname === '/history')}>
        <History className="h-5 w-5" aria-hidden="true" />
      </Link>
      <Link to="/read/the-fuse/0" title="Read The Fuse" aria-label="Read The Fuse" className={itemClass(pathname.startsWith('/read'))}>
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </Link>
    </aside>
  )
}

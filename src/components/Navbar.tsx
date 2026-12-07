import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY.current && y > 80) setHidden(true)
      else if (y < lastY.current || y <= 80) setHidden(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = (active: boolean) =>
    `font-mono text-[10px] tracking-[0.14em] uppercase transition-colors sm:text-[11px] sm:tracking-[0.2em] ${
      active
        ? 'text-[#D4AF6A] font-semibold'
        : isHome
          ? 'text-zinc-300 hover:text-white'
          : 'text-[#57534E] hover:text-[#1B1917]'
    }`

  return (
    <header
      className={`z-50 transition-all duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        isHome
          ? 'fixed top-0 right-0 left-0 bg-transparent'
          : 'sticky top-0 border-b border-[#1B1917]/10 bg-[#F7F3EA]/90 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-4">
        <Link
          to="/"
          className={`shrink-0 whitespace-nowrap font-serif text-lg font-semibold tracking-tight sm:text-xl ${
            isHome ? 'text-[#F7F3EA]' : 'text-[#1B1917]'
          }`}
        >
          RQL <span className="text-[#D4AF6A]">Press</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <Link to="/" className={linkClass(pathname === '/')}>
            Founding
          </Link>
          <Link to="/library" className={linkClass(pathname === '/library')}>
            Library
          </Link>
          <Link to="/history" className={linkClass(pathname === '/history')}>
            History
          </Link>
          <Link to="/read/the-fuse/1" className={linkClass(pathname.startsWith('/read'))}>
            Read
          </Link>
        </div>
      </nav>
    </header>
  )
}

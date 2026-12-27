import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { getReadingHistory } from '../utils/history'

export function Home() {
  const lastRead = getReadingHistory().find((h) => h.slug === 'the-fuse')
  return (
    <main id="main-content" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0E0D0C] px-6 pt-20 pb-12 text-[#F7F3EA]">
      <a
        href="#primary-actions"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[#D4AF6A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#141210]"
      >
        Skip to main content
      </a>
      <h1 className="sr-only">RQL Press — The Fuse (Flagship Edition)</h1>
      <img
        src="/the-fuse-cover.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#0E0D0C]/45" />

      <p className="relative z-10 mb-6 font-mono text-[11px] tracking-[0.3em] text-[#D4AF6A] uppercase">
        RQL Press · Flagship Edition
      </p>

      {/* Physical Hardcover Book Presentation */}
      <Link
        to="/read/the-fuse/0"
        className="group relative z-10 block w-full max-w-sm overflow-hidden rounded-r-lg border border-white/15 bg-[#141210] shadow-[14px_20px_50px_rgba(0,0,0,0.65),-4px_0_12px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:-translate-y-1.5"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-black/45 via-white/15 to-transparent" />
        <img
          src="/the-fuse-cover.jpg"
          alt="The Fuse — Book Cover"
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </Link>

      <div id="primary-actions" className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
        {lastRead ? (
          <Link
            to={`/read/the-fuse/${lastRead.chapterNumber}`}
            className="inline-flex items-center gap-2 bg-[#D4AF6A] px-6 py-3 text-xs font-semibold tracking-wider text-[#141210] uppercase transition-all hover:bg-[#F7F3EA]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Continue Reading ({lastRead.chapterNumber === 0 ? 'Founding' : `Ch. ${lastRead.chapterNumber}`})
          </Link>
        ) : (
          <Link
            to="/read/the-fuse/0"
            className="inline-flex items-center gap-2 bg-[#D4AF6A] px-6 py-3 text-xs font-semibold tracking-wider text-[#141210] uppercase transition-all hover:bg-[#F7F3EA]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Start Reading
          </Link>
        )}
        <Link
          to="/library"
          className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-wider text-[#F7F3EA] uppercase transition-colors hover:border-white"
        >
          Chapter List <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}

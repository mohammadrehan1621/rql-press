import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Minus, Plus } from 'lucide-react'
import { BOOKS } from '../data/books'
import { saveReadingProgress } from '../utils/history'

type PaperTheme = 'paper' | 'sepia' | 'night'

const THEMES: Record<PaperTheme, string> = {
  paper: 'bg-[#FCF9F2] text-[#1B1917] border-[#1B1917]/10',
  sepia: 'bg-[#F2E6D0] text-[#2C2218] border-[#2C2218]/15',
  night: 'bg-[#121214] text-[#E7E5E4] border-white/10',
}

export function Reader() {
  const { slug, chapter } = useParams()
  const book = BOOKS.find((b) => b.slug === slug) ?? BOOKS[0]
  const chNum = Number(chapter ?? 0)
  const current = book.chapters.find((c) => c.number === chNum) ?? book.chapters[0]
  const [theme, setTheme] = useState<PaperTheme>('paper')
  const [fontSize, setFontSize] = useState(19)
  const [hideMobileControls, setHideMobileControls] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY.current && y > 80) setHideMobileControls(true)
      else if (y < lastY.current || y <= 80) setHideMobileControls(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const prevChapter = book.chapters.find((c) => c.number === current.number - 1)
  const nextChapter = book.chapters.find((c) => c.number === current.number + 1)

  useEffect(() => {
    window.scrollTo(0, 0)
    saveReadingProgress({
      slug: book.slug,
      bookTitle: book.title,
      chapterNumber: current.number,
      chapterTitle: current.title,
    })
  }, [book.slug, book.title, current.number, current.title])

  return (
    <div
      className={`min-h-screen transition-colors ${
        theme === 'night' ? 'bg-[#09090B]' : 'bg-[#F7F3EA]'
      }`}
    >
      <div className="px-4 py-10 sm:px-6">
      {/* Floating Reader Controls (Right-Center on Desktop, Bottom-Center on Mobile) */}
      <div
        className={`fixed top-16 right-3 left-3 z-40 flex flex-wrap items-center justify-center gap-1 rounded-xl border px-2 py-2 text-xs shadow-lg backdrop-blur-md transition-all duration-300 sm:top-1/2 sm:right-4 sm:bottom-auto sm:left-auto sm:-translate-y-1/2 sm:flex-col sm:gap-2 sm:rounded-full sm:px-2 sm:py-3 sm:opacity-100 sm:pointer-events-auto ${
          hideMobileControls ? '-translate-y-24 opacity-0 pointer-events-none sm:translate-y-0' : 'translate-y-0 opacity-100'
        } ${
          theme === 'night'
            ? 'border-white/15 bg-[#121214]/90 sm:bg-[#121214]/40'
            : 'border-[#1B1917]/15 bg-[#FCF9F2]/95 sm:bg-[#FCF9F2]/50'
        }`}
      >
        {(['paper', 'sepia', 'night'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            title={t}
            className={`w-auto rounded-full px-2.5 py-1 font-mono text-[10px] uppercase transition-colors sm:w-12 sm:px-0 ${
              theme === t
                ? 'bg-[#9A7B3E] text-white'
                : 'text-zinc-500 hover:text-[#1B1917]'
            }`}
          >
            {t}
          </button>
        ))}
        <div className="my-1 h-[1px] w-6 bg-current/15" />
        <button
          type="button"
          onClick={() => setFontSize((s) => Math.max(15, s - 1))}
          className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
          aria-label="Decrease font size"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setFontSize((s) => Math.min(26, s + 1))}
          className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
          aria-label="Increase font size"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <div className="hidden h-[1px] w-6 bg-current/15 sm:my-1 sm:block" />
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
          aria-label="Scroll to top"
          title="Go Up"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}
          className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
          aria-label="Scroll to bottom"
          title="Go Down"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
        {(prevChapter || nextChapter) && (
          <div className="hidden h-[1px] w-6 bg-current/15 sm:my-1 sm:block" />
        )}
        {prevChapter && (
          <Link
            to={`/read/${book.slug}/${prevChapter.number}`}
            className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
            aria-label="Previous chapter"
            title={`Previous: ${prevChapter.title}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        )}
        {nextChapter && (
          <Link
            to={`/read/${book.slug}/${nextChapter.number}`}
            className="rounded-full p-1.5 text-zinc-500 hover:text-[#9A7B3E]"
            aria-label="Next chapter"
            title={`Next: ${nextChapter.title}`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Book Page (Wide Paper + 66-72ch Optimal Measure) */}
      <article className={`mx-auto max-w-7xl border px-6 pt-14 pb-12 shadow-xl sm:px-16 sm:pt-20 sm:pb-16 ${THEMES[theme]}`}>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#9A7B3E] uppercase">
              {book.title} · {book.author}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">{current.title}</h1>
            <div className="mx-auto mt-6 h-[1px] w-16 bg-current/20" />
          </div>

          <div className="mt-12 space-y-4 font-serif leading-[1.8] sm:text-justify" style={{ fontSize: `${fontSize}px` }}>
            {current.paragraphs.map((p, i) => {
              const isSectionHead = /^(Part |Night |Session |I+[\s.—]|End of Chapter|End of Part|END OF PART)/i.test(p)
              const dialogueMatch = !isSectionHead ? p.match(/^([A-Z][A-Z0-9 _-]{1,24}):\s+([\s\S]+)$/) : null
              const isFirstBody = i === 1 && current.number === 1 && !dialogueMatch
              return (
                <p
                  key={i}
                  className={
                    isSectionHead
                      ? 'pt-6 pb-2 text-center font-mono text-xs tracking-[0.2em] text-[#9A7B3E] uppercase'
                      : dialogueMatch
                        ? 'pl-0 sm:pl-1'
                        : isFirstBody
                          ? 'sm:first-letter:float-left sm:first-letter:mr-1 sm:first-letter:font-serif sm:first-letter:text-5xl sm:first-letter:leading-[0.85] sm:first-letter:font-semibold sm:first-letter:text-[#9A7B3E]'
                          : ''
                  }
                >
                  {dialogueMatch ? (
                    <>
                      <span className="mr-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                        {dialogueMatch[1]}:
                      </span>
                      <span>{dialogueMatch[2]}</span>
                    </>
                  ) : (
                    p
                  )}
                </p>
              )
            })}
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-current/10 pt-6 font-mono text-xs uppercase">
          {prevChapter ? (
            <Link to={`/read/${book.slug}/${prevChapter.number}`} className="inline-flex items-center gap-1.5 hover:text-[#9A7B3E]">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous Page
            </Link>
          ) : (
            <span />
          )}
          <span className="text-zinc-500">
            {current.number + 1} / {book.chapters.length}
          </span>
          {nextChapter ? (
            <Link to={`/read/${book.slug}/${nextChapter.number}`} className="inline-flex items-center gap-1.5 hover:text-[#9A7B3E]">
              Next Page <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span className="text-zinc-500">End</span>
          )}
        </div>
        </div>
      </article>
      </div>
    </div>
  )
}

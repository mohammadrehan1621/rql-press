import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Trash2 } from 'lucide-react'
import { clearReadingHistory, getReadingHistory, removeHistoryItem, type ReadingEntry } from '../utils/history'

export function History() {
  const [items, setItems] = useState<ReadingEntry[]>(() => getReadingHistory())

  return (
    <div className="min-h-screen bg-[#F7F3EA] px-6 py-14 text-[#1B1917]">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between border-b border-[#1B1917]/10 pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-[#9A7B3E] uppercase">
              RQL Press · Origin &amp; Resume
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold">History &amp; Philosophy</h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearReadingHistory()
                setItems([])
              }}
              className="font-mono text-xs text-[#78716C] uppercase underline hover:text-[#1B1917]"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Origin & Philosophy */}
        <div className="mt-8 border border-[#1B1917]/10 bg-[#FCF9F2] p-8 font-serif leading-relaxed text-[#1B1917]">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#9A7B3E] uppercase">
            Why RQL Press Exists
          </p>
          <p className="mt-3 text-base text-[#57534E]">
            <strong>The Fuse</strong> began as a question without a name—an inquiry into what happens
            when an answer stops being a destination and becomes an ignition. RQL Press is an
            independent literary home built to preserve that inquiry free from third-party gatekeepers.
          </p>
          <p className="mt-3 text-sm italic text-[#78716C]">
            &ldquo;Its beginning is an identity, not a boundary.&rdquo;
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 border border-[#1B1917]/10 bg-[#FCF9F2] p-8 text-center">
            <p className="font-serif text-lg text-[#57534E]">No reading history yet.</p>
            <Link
              to="/read/the-fuse/0"
              className="mt-4 inline-flex items-center gap-2 bg-[#1B1917] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FCF9F2] uppercase hover:bg-[#9A7B3E]"
            >
              Start Reading The Fuse <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.slug}
                className="flex flex-col justify-between gap-4 border border-[#1B1917]/10 bg-[#FCF9F2] p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#9A7B3E] uppercase">
                    Last read · {item.updatedAt}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold">{item.bookTitle}</h2>
                  <p className="text-sm text-[#57534E]">{item.chapterTitle}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/read/${item.slug}/${item.chapterNumber}`}
                    className="inline-flex items-center gap-1.5 bg-[#1B1917] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FCF9F2] uppercase hover:bg-[#9A7B3E]"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setItems(removeHistoryItem(item.slug))}
                    className="border border-[#1B1917]/15 p-2.5 text-[#78716C] hover:text-[#1B1917]"
                    aria-label="Remove from history"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

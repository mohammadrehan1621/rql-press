import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { BOOKS } from '../data/books'

export function Library() {
  return (
    <div className="min-h-screen bg-[#F7F3EA] px-6 py-16 text-[#1B1917]">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between border-b border-[#1B1917]/10 pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-[#9A7B3E] uppercase">
              RQL Press · Digital Library
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold">Published Works</h1>
          </div>
          <Link to="/" className="font-mono text-xs underline underline-offset-4">
            Founding Statement
          </Link>
        </div>

        <div className="mt-10 grid gap-6">
          {BOOKS.map((book) => (
            <div
              key={book.slug}
              className="flex flex-col justify-between gap-6 border border-[#1B1917]/10 bg-[#FCF9F2] p-8 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#9A7B3E] uppercase">
                  {book.author}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold">{book.title}</h2>
                <p className="mt-2 font-serif text-sm italic text-[#57534E]">{book.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {book.editions.map((ed) => (
                    <span
                      key={ed}
                      className="border border-[#1B1917]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase"
                    >
                      {ed}
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#1B1917]/10 pt-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#78716C] uppercase">
                    Chapter Index
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {[...book.chapters].sort((a, b) => a.number - b.number).map((ch) => (
                      <Link
                        key={ch.number}
                        to={`/read/${book.slug}/${ch.number}`}
                        className="font-serif text-sm text-[#1B1917] underline decoration-[#9A7B3E]/40 underline-offset-4 hover:text-[#9A7B3E]"
                      >
                        {ch.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                to={`/read/${book.slug}/0`}
                className="inline-flex shrink-0 items-center gap-2 bg-[#1B1917] px-6 py-3 text-xs font-semibold tracking-wider text-[#FCF9F2] uppercase hover:bg-[#9A7B3E]"
              >
                <BookOpen className="h-4 w-4" />
                Open Book
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

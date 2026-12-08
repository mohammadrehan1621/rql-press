import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { BOOKS } from '../data/books'

const CHAPTER_META: Record<number, { desc: string; date: string }> = {
  0: { desc: 'An introduction to the intersection of reality, imagination and the unexplained.', date: 'Dec 7, 2026 · 13:15 IST' },
  1: { desc: 'The philosophy of discovery, where every answer opens the door to another possibility.', date: 'Dec 7, 2026 · 13:15 IST' },
  2: { desc: 'An ordinary encounter with technology becomes the beginning of an extraordinary intellectual journey.', date: 'Dec 7, 2026 · 13:20 IST' },
  3: { desc: 'The Architect discovers that the true value of creation lies not only in what exists, but in what it could make possible.', date: 'Dec 7, 2026 · 13:37 IST' },
  4: { desc: 'Ambition encounters faith, evidence and the principles that must govern both creation and its creator.', date: 'Dec 7, 2026 · 13:45 IST' },
  5: { desc: 'Fire and Water, construction and examination, reveal the transformative power of perspective.', date: 'Dec 7, 2026 · 14:26 IST' },
  6: { desc: 'Independent perspectives converge into an interconnected architecture whose boundaries remain undiscovered.', date: 'Dec 7, 2026 · 14:34 IST' },
  7: { desc: 'Construction, verification and recovery evolve into a continuous cycle of learning and transformation.', date: 'Dec 7, 2026 · 14:42 IST' },
  8: { desc: 'The Architect examines how adaptability can preserve identity without surrendering purpose.', date: 'Dec 7, 2026 · 14:45 IST' },
  9: { desc: 'Determination, transformation and the desire for power confront the responsibility to exercise restraint.', date: 'Dec 7, 2026 · 14:51 IST' },
  10: { desc: 'Fifteen perspectives emerge from four foundational directions, revealing the limitations of agreement, the value of disagreement and the possibilities hidden within a single question.', date: 'Dec 7, 2026 · 14:59 IST' },
  11: { desc: 'Agreement, disagreement and uncertainty confront the authority of evidence as the Architect examines the relationship between knowledge, faith, truth and intellectual humility.', date: 'Dec 7, 2026 · 15:10 IST' },
  12: { desc: 'Twenty principles and fifteen perspectives converge into an architecture of three hundred voices as the Architect explores collective intelligence, independent thought and the boundaries of understanding, while an unattributed question deepens the unresolved Anomaly.', date: 'Dec 7, 2026 · 15:18 IST' },
  13: { desc: 'Independent structures confront the limitations of isolation as the Architect explores interdependence, collective evolution and continuous recalibration, while an unidentified relationship deepens the unresolved Anomaly.', date: 'Dec 7, 2026 · 15:30 IST' },
  14: { desc: 'A failure within the verification mechanism forces the Architect to confront the limitations of authority, recursive examination and inherited assumptions, while a missing historical record deepens the unresolved Anomaly.', date: 'Dec 7, 2026 · 15:34 IST' },
  15: { desc: 'The Architect transforms philosophical ambition into practical creation, discovering how functioning simplicity, disciplined verification and small achievements can establish the foundations of extraordinary possibilities.', date: 'Dec 7, 2026 · 15:48 IST' },
  16: { desc: 'The Architect confronts the invisible foundations of creation, examining dependency, trust and technical integrity as the ambition of enduring architecture meets the discipline of empirical engineering.', date: 'Dec 7, 2026 · 16:00 IST' },
  17: { desc: 'Individual creation evolves into a disciplined architecture of repeatable construction as the Architect examines purpose, methodology, intellectual independence and the necessity of meaningful opposition.', date: 'Dec 7, 2026 · 16:07 IST' },
  18: { desc: 'Opposition becomes an instrument of creation as the Architect explores independent examination, strategic preparation, resilience and the transformative relationship between constructive ambition and disciplined criticism.', date: 'Dec 7, 2026 · 16:24 IST' },
  19: { desc: 'Construction and opposition converge into the twenty-six gates as the Architect establishes a closed-loop architecture of creation, verification, accumulated knowledge and continuous evolution.', date: 'Dec 7, 2026 · 16:29 IST' },
  20: { desc: 'AEGIS, CHAOS and PHOENIX emerge as an architecture of examination, opposition and recovery, forcing the Architect to confront the limitations of prevention, the preservation of failure and the possibility of creation surviving its creator.', date: 'Dec 7, 2026 · 16:38 IST' },
  21: { desc: 'The Ash Ledger evolves into an architecture of accumulated experience as the Architect explores institutional memory, inherited mistakes and the possibility of transforming past failures into knowledge for future creation.', date: 'Dec 7, 2026 · 16:45 IST' },
  22: { desc: 'The first two programs succeed within their boundaries, yet their very completion reveals deeper questions of purpose, orchestration and what an unfinished machine might eventually become.', date: 'Dec 7, 2026 · 16:50 IST' },
  23: { desc: 'Independent creations achieve their first meaningful convergence as the Architect explores collective capabilities, coordination and intellectual independence, revealing the foundations of a living ecosystem while preserving the uncertainty of the Anomaly.', date: 'Dec 7, 2026 · 16:59 IST' },
  24: { desc: 'The Architect establishes the foundations of a specialized fleet of creations, exploring independence, collective capabilities and sustainable expansion as the living ecosystem prepares to enter its first distinct territory.', date: 'Dec 7, 2026 · 17:02 IST' },
  25: { desc: 'The Architect establishes the first specialized layer of the living ecosystem, discovering how deep domain understanding, independent expertise and continuous recalibration transform individual programs into an interconnected architecture of knowledge.', date: 'Dec 7, 2026 · 17:11 IST' },
  26: { desc: 'The Architect explores the movement of specialized knowledge across disciplines, discovering how independent territories can exchange experience, transform inherited capabilities and reveal possibilities beyond their original boundaries.', date: 'Dec 7, 2026 · 17:16 IST' },
  27: { desc: 'The Architect constructs the bridges through which specialized knowledge can travel, transform and return, revealing the importance of meaningful communication, intellectual independence and interconnected architectural evolution.', date: 'Dec 7, 2026 · 17:22 IST' },
  28: { desc: 'As the ecosystem learns to communicate across specialized territories, the Architect discovers that exchanging information is not equivalent to understanding its meaning, and that the language of existing capabilities may reveal the necessity of creations not yet conceived.', date: 'Dec 8, 2026 · 12:00 IST' },
  29: { desc: 'The Architect establishes a disciplined rule of expansion, distinguishing between components, programs and layers while discovering that entering unfamiliar territories can expose hidden limitations in earlier creations.', date: 'Dec 8, 2026 · 12:11 IST' },
  30: { desc: 'When an unexamined integration silently alters historical reports, the Architect establishes the Law of Recalibration, requiring every addition to reconsider the obligations, dependencies and verified history of the entire fleet.', date: 'Dec 8, 2026 · 12:12 IST' },
  31: { desc: 'As cooperative arrangements between independent programs emerge as creations in their own right, the Architect examines institutional resilience, resource conflicts and whether a new kind of intelligence can arise from their relationships.', date: 'Dec 8, 2026 · 12:12 IST' },
  32: { desc: 'The Architect discovers that capabilities can reside not only within individual programs, but within the relationships between them, opening the inquiry into the architecture of intelligence.', date: 'Dec 8, 2026 · 12:25 IST' },
  33: { desc: 'The Architect constructs a council of specialists where dissent is treated as a formal responsibility, exposing the illusion of repeated agreement and the need to preserve institutional experience.', date: 'Dec 8, 2026 · 12:26 IST' },
  34: { desc: 'The Architect confronts the hazards of an unexamined archive, separating relevance from truth and building a collective memory that preserves questions, evidence and boundaries rather than obsolete answers.', date: 'Dec 8, 2026 · 12:26 IST' },
  35: { desc: 'The Architect designs the Neural Core—not as a ruler of the ecosystem, but as a bounded coordinating capability subject to independent examination, recovery and the strength of the foundations beneath it.', date: 'Dec 8, 2026 · 12:27 IST' },
  36: { desc: 'The Architect returns through the entire fleet in a second cycle of construction, refining its foundations so the Neural Core can begin coordinating capabilities across the ecosystem.', date: 'Dec 8, 2026 · 12:28 IST' },
  37: { desc: 'The Architect defines the boundaries of operational autonomy for the Neural Core, separating capability from authority, halting unproductive loops and ensuring revoked permissions cannot be bypassed by recovery.', date: 'Dec 8, 2026 · 12:28 IST' },
  38: { desc: 'Existing creations participate in identifying a missing capability and constructing a candidate successor, initiating the third cycle of construction under independent examination and human authority.', date: 'Dec 8, 2026 · 12:29 IST' },
  39: { desc: 'The Architect examines what it means for a system to go beyond its original instructions, separating unwritten sequences from genuine autonomy while standing at the edge of what the architecture can describe.', date: 'Dec 8, 2026 · 12:29 IST' },
  40: { desc: 'The Architect begins mapping what his creations cannot do, distinguishing missing distinctions from incompatible requirements so that failure becomes a disciplined boundary rather than a blind obstacle.', date: 'Dec 8, 2026 · 12:39 IST' },
  41: { desc: 'As every answered question opens dozens of new inquiries, the Architect builds a disciplined architecture of inquiry that separates genuine requirements from painted doors.', date: 'Dec 8, 2026 · 12:40 IST' },
  42: { desc: 'The Architect tests whether existing creations can build new ones, discovering that faster construction still demands independent examination and pointing downward toward the hidden floor beneath the workshop.', date: 'Dec 8, 2026 · 12:40 IST' },
  43: { desc: 'The Architect looks beneath the operating system to examine the hidden dependencies of his creations, discovering that abstractions conceal layers of responsibility that cannot be conquered by labels alone.', date: 'Dec 8, 2026 · 12:41 IST' },
  44: { desc: 'The Architect resists naming a missing component too early, discovering that an empty space in the diagram may represent an unfinished understanding rather than an unwritten program.', date: 'Dec 8, 2026 · 12:42 IST' },
  45: { desc: 'The Architect confronts the limits of what an archive can know, tracing derived claims back to their sources and distinguishing what is sufficient for action from what is sufficient for explanation.', date: 'Dec 8, 2026 · 12:42 IST' },
  46: { desc: 'Ivo uncovers a recurring pattern across unrelated inquiries where missing distinctions emerge at the boundaries between responsibilities, prompting a disciplined test against selection bias and competing explanations.', date: 'Dec 8, 2026 · 12:43 IST' },
  47: { desc: 'The Architect prepares the conditions for an open inquiry at the threshold of possibility, separating his own expectations from the evidence and leaving the conclusion unwritten until the examination speaks.', date: 'Dec 8, 2026 · 12:44 IST' },
  48: { desc: 'The first authorised inquiry yields modest, ordinary results—and a single unexamined count discrepancy—forcing the Architect to confront the difference between ambition and calculable probability.', date: 'Dec 8, 2026 · 13:41 IST' },
  49: { desc: 'The team investigates a single unmatched reference in the trial catalogue, resisting premature explanations and refining the language of absence so that an unrecorded interval is not mistaken for proof.', date: 'Dec 8, 2026 · 13:48 IST' },
  50: { desc: 'An unexpected question printed during a routine recording test exposes a genuine gap in how the architecture determines whether two inquiries share the same purpose.', date: 'Dec 8, 2026 · 13:49 IST' },
  51: { desc: 'A controlled experiment reveals that its own test cases already contained the distinctions it hoped to discover, leaving the larger claim suspended with a sharper question.', date: 'Dec 8, 2026 · 13:50 IST' },
  52: { desc: 'The mystery of the unmatched catalogue reference resolves into an ordinary interface flaw, yet redirects the Architect\'s attention toward the unrepresented relationships between questions.', date: 'Dec 8, 2026 · 13:51 IST' },
  53: { desc: 'Ivo maps the relationships between inquiries themselves, only for Elias to expose that the diagram omits the observer\'s own selection rules—forcing a more honest account of how patterns appear.', date: 'Dec 8, 2026 · 13:52 IST' },
  54: { desc: 'When the experimental collection is turned inward on its own rules, it generates a question that challenges the Architect\'s own authority—forcing him to separate examination from control.', date: 'Dec 8, 2026 · 13:54 IST' },
  55: { desc: 'Tempted by the symmetry of his own diagram, the Architect submits his records to an outside reader and separates personal meaning from empirical evidence.', date: 'Dec 8, 2026 · 13:54 IST' },
  56: { desc: 'Turning the inquiry inward on his own authority, the Architect names The Fuse and confronts a door that examines not his creations, but his own reasons for building them.', date: 'Dec 8, 2026 · 13:56 IST' },
}

export function Library() {
  return (
    <div className="min-h-screen bg-[#F7F3EA] px-6 py-16 text-[#1B1917]">
      <div className="mx-auto max-w-7xl">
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
              className="border border-[#1B1917]/10 bg-[#FCF9F2] p-8"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-[#9A7B3E] uppercase">
                    {book.author}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">{book.title}</h2>
                  <p className="mt-2 font-serif text-base italic text-[#57534E]">{book.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {book.editions.map((ed) => (
                      <span
                        key={ed}
                        className="border border-[#1B1917]/15 px-3 py-1 font-mono text-xs uppercase"
                      >
                        {ed}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to={`/read/${book.slug}/0`}
                  className="inline-flex shrink-0 items-center gap-2 self-start bg-[#1B1917] px-6 py-3 text-xs font-semibold tracking-wider text-[#FCF9F2] uppercase hover:bg-[#9A7B3E]"
                >
                  <BookOpen className="h-4 w-4" />
                  Open Book
                </Link>
              </div>
              <div className="mt-6 border-t border-[#1B1917]/10 pt-4">
                  <p className="font-mono text-xs tracking-widest text-[#78716C] uppercase">
                    Chapter Index
                  </p>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#1B1917]/10 font-mono text-xs tracking-wider text-[#78716C] uppercase">
                          <th className="py-2.5 pr-4 font-normal whitespace-nowrap">Chapter</th>
                          <th className="py-2.5 pr-4 font-normal">Name</th>
                          <th className="py-2.5 pr-4 font-normal">Description</th>
                          <th className="py-2.5 font-normal whitespace-nowrap">Date &amp; Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1B1917]/5">
                        {[...book.chapters].sort((a, b) => a.number - b.number).map((ch) => {
                          const meta = CHAPTER_META[ch.number]
                          const parts = ch.title.split(' — ')
                          const chLabel = parts.length > 1 ? parts[0] : ch.number === 0 ? 'Genesis I' : 'Genesis II'
                          const chName = parts.length > 1 ? parts.slice(1).join(' — ') : ch.title
                          const partDivider =
                            ch.number === 0
                              ? 'Genesis'
                              : ch.number === 2
                                ? 'Part I — The Unspoken Ambition'
                                : ch.number === 7
                                  ? 'Part II — The Architecture of Thought'
                                  : ch.number === 15
                                    ? 'Part III — The Architecture of Creation'
                                    : ch.number === 24
                                      ? 'Part IV — The Living Ecosystem'
                                      : ch.number === 32
                                        ? 'Part V — The Architecture of Intelligence'
                                        : ch.number === 40
                                          ? 'Part VI — The Threshold of Possibility'
                                          : ch.number === 48
                                            ? 'Part VII — The Fuse'
                                    : null
                          return (
                            <>
                              {partDivider && (
                                <tr key={`part-${ch.number}`} className="bg-[#1B1917]/[0.03]">
                                  <td
                                    colSpan={4}
                                    className="px-2 py-2.5 font-mono text-xs font-semibold tracking-[0.22em] text-[#9A7B3E] uppercase"
                                  >
                                    {partDivider}
                                  </td>
                                </tr>
                              )}
                              <tr key={ch.number} className="group transition-colors hover:bg-[#1B1917]/[0.02]">
                                <td className="py-3.5 pr-4 font-mono text-xs tracking-wider text-[#9A7B3E] uppercase whitespace-nowrap">
                                  {chLabel}
                                </td>
                                <td className="py-3.5 pr-4">
                                  <Link
                                    to={`/read/${book.slug}/${ch.number}`}
                                    className="font-serif text-lg text-[#1B1917] underline decoration-[#9A7B3E]/40 underline-offset-4 group-hover:text-[#9A7B3E]"
                                  >
                                    {chName}
                                  </Link>
                                </td>
                                <td className="py-3.5 pr-4 font-serif text-base text-[#57534E]">
                                  {meta?.desc ?? 'Chapter'}
                                </td>
                                <td className="py-3.5 font-mono text-sm text-[#78716C] whitespace-nowrap">
                                  {meta?.date ?? '—'}
                                </td>
                              </tr>
                            </>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

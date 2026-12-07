export interface ReadingEntry {
  slug: string;
  bookTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  updatedAt: string;
}

const KEY = 'rql_press_history';

export function getReadingHistory(): ReadingEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ReadingEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveReadingProgress(entry: Omit<ReadingEntry, 'updatedAt'>) {
  try {
    const list = getReadingHistory().filter((item) => item.slug !== entry.slug);
    const updated: ReadingEntry = { ...entry, updatedAt: new Date().toLocaleDateString() };
    localStorage.setItem(KEY, JSON.stringify([updated, ...list].slice(0, 20)));
  } catch {
    // ignore storage errors
  }
}

export function removeHistoryItem(slug: string): ReadingEntry[] {
  const next = getReadingHistory().filter((item) => item.slug !== slug);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function clearReadingHistory() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

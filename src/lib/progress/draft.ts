import { bookLength, getBook, locateChapter } from './books'
import { FIRST_CHAPTER } from './bounds'
import {
  absoluteEpisodeOf,
  type Bookmark,
  type BookmarkMode,
  within,
} from './episode'
import {
  getSeason,
  locateEpisode,
  seasonLength,
  type SeasonPosition,
} from './seasons'
import type { BookmarkSeries } from './series'

/** Pulls a number into `1 … ceiling`. */
export function clampIndex(value: number, ceiling: number): number {
  if (!Number.isFinite(value)) {
    return 1
  }

  return Math.min(ceiling, Math.max(1, Math.trunc(value)))
}

/**
 * What the dialog holds while the reader is typing: a mode, the group the
 * number counts within as the `<select>` value (empty until one is chosen),
 * and the number as typed. The group is the season of a season draft, and
 * the book of a chapter draft on a series with books.
 */
export interface Draft {
  group: string
  mode: BookmarkMode
  number: string
}

/**
 * Why a draft is not usable yet. `season` and `book` mean that group has not
 * been chosen.
 */
export type DraftProblem = 'book' | 'empty' | 'range' | 'season'

/**
 * A graded draft carries both halves at once: the bookmark it would save and
 * the reason it cannot be saved yet. The dialog needs the second to decide
 * whether the button is live, and the first the moment it is.
 */
export interface GradedDraft {
  bookmark: Bookmark
  problem: DraftProblem | null
}

/**
 * The draft a dialog opens with: the current bookmark, spelled back out. A
 * chapter on a series with books is spelled as its book and the chapter in
 * it; one past the last book leaves the draft empty, as the dialog could not
 * save it.
 */
export function draftOf(bookmark: Bookmark, series: BookmarkSeries): Draft {
  if (bookmark === null) {
    // A series with films opens on its books: it offers no plain episode.
    const mode = series.films === undefined ? 'episode' : 'chapter'
    return { mode, group: '', number: '' }
  }

  switch (bookmark.mode) {
    case 'chapter': {
      return chapterDraft(bookmark.chapter, series)
    }
    case 'episode': {
      return series.films === undefined ?
          { mode: 'episode', group: '', number: String(bookmark.episode) }
        : seasonTwin(locateEpisode(bookmark.episode, series))
    }
    case 'film': {
      return { mode: 'film', group: '', number: String(bookmark.film) }
    }
    case 'season': {
      return {
        mode: 'season',
        group: String(bookmark.season),
        number: String(bookmark.episode),
      }
    }
  }
}

function chapterDraft(chapter: number, series: BookmarkSeries): Draft {
  if (series.books === undefined) {
    return { mode: 'chapter', group: '', number: String(chapter) }
  }

  const at = locateChapter(chapter, series.books)
  return at === null ?
      { mode: 'chapter', group: '', number: '' }
    : { mode: 'chapter', group: String(at.book), number: String(at.chapter) }
}

/**
 * The same point in the other anime unit, the one conversion that is exact:
 * an episode draft as its season and the episode in it, a season draft as the
 * absolute episode, both through the season table. An episode the table does
 * not reach gives an empty season draft rather than a guess. A chapter, or a
 * draft that is not a bookmark yet, has no twin: `null`, and the other unit
 * keeps what it held.
 */
export function twinDraft(draft: Draft, series: BookmarkSeries): Draft | null {
  const { bookmark } = gradeDraft(draft, series)
  switch (bookmark?.mode) {
    case 'episode': {
      return seasonTwin(locateEpisode(bookmark.episode, series))
    }
    case 'season': {
      const episode = absoluteEpisodeOf(bookmark, series)
      return { mode: 'episode', group: '', number: String(episode ?? '') }
    }
    default: {
      return null
    }
  }
}

function seasonTwin(at: null | SeasonPosition): Draft {
  const [group, number] = at === null ? ['', ''] : [at.season, at.episode]
  return { mode: 'season', group: String(group), number: String(number) }
}

/**
 * The largest number the draft's field accepts, given its mode and group, or
 * `null` while the group it needs has not been chosen.
 */
export function ceilingOf(draft: Draft, series: BookmarkSeries): null | number {
  switch (draft.mode) {
    case 'chapter': {
      return chapterCeilingOf(draft, series)
    }
    case 'episode': {
      return series.episodeCeiling
    }
    case 'film': {
      return series.films?.ceiling ?? null
    }
    case 'season': {
      const season = getSeason(Number(draft.group), series)
      return season === undefined ? null : seasonLength(season, series)
    }
  }
}

/** The last chapter of the draft's book, or of the series without books. */
function chapterCeilingOf(draft: Draft, series: BookmarkSeries): null | number {
  if (series.books === undefined) {
    return series.chapterCeiling
  }
  const book = getBook(Number(draft.group), series.books)
  return book === undefined ? null : bookLength(book)
}

/**
 * What the two steppers beside the number field need to know: the range in
 * force, whether either end has been reached, and the value one step away.
 * An empty or unreadable field steps from zero, so the first press lands on
 * 1 rather than on NaN.
 */
export interface Stepper {
  atCeiling: boolean
  atFloor: boolean
  ceiling: null | number
  stepped: (delta: number) => string
}

/**
 * Wires the two steppers to the field as it currently reads, rather than to a
 * parsed number: the reader may be mid-edit with an empty or nonsense field,
 * and the buttons still have to say something sensible about the next press.
 */
export function stepperOf(draft: Draft, series: BookmarkSeries): Stepper {
  const ceiling = ceilingOf(draft, series)
  const current = parseWhole(draft.number)
  const base = current ?? 0

  return {
    ceiling,
    atFloor: current !== null && current <= 1,
    atCeiling: ceiling !== null && current !== null && current >= ceiling,
    stepped: (delta) => {
      return ceiling === null ?
          draft.number
        : String(clampIndex(base + delta, ceiling))
    },
  }
}

function parseWhole(raw: string): null | number {
  if (raw.trim() === '') {
    return null
  }
  const value = Number(raw)
  return Number.isSafeInteger(value) ? value : null
}

/**
 * Grades what the reader has typed. Kept out of the component so the rules
 * can be tested directly, and so the component is left deciding only *when*
 * to show a message — which depends on whether the field has been blurred.
 */
export function gradeDraft(draft: Draft, series: BookmarkSeries): GradedDraft {
  const ceiling = ceilingOf(draft, series)
  if (ceiling === null) {
    return {
      bookmark: null,
      problem: draft.mode === 'season' ? 'season' : 'book',
    }
  }

  if (draft.number.trim() === '') {
    return { bookmark: null, problem: 'empty' }
  }

  const value = parseWhole(draft.number)
  if (value === null || !within(value, 1, ceiling)) {
    return { bookmark: null, problem: 'range' }
  }

  return { bookmark: bookmarkAt(draft, value, series), problem: null }
}

/**
 * The validated number in the unit chosen by the draft. A chapter within a
 * book is stored as the absolute chapter, so the cookie keeps one grammar.
 */
function bookmarkAt(
  draft: Draft,
  value: number,
  series: BookmarkSeries,
): NonNullable<Bookmark> {
  switch (draft.mode) {
    case 'chapter': {
      // Without books, chapters count from the first.
      const book = getBook(Number(draft.group), series.books)
      return {
        mode: 'chapter',
        chapter: (book?.first ?? FIRST_CHAPTER) + value - 1,
      }
    }
    case 'episode': {
      return { mode: 'episode', episode: value }
    }
    case 'film': {
      return { mode: 'film', film: value }
    }
    case 'season': {
      return { mode: 'season', season: Number(draft.group), episode: value }
    }
  }
}

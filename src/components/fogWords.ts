import type { FogTitles } from '~/components/FogBand'
import type { SeriesSlug, Translate } from '~/i18n/types'
import { locateChapter } from '~/lib/progress/books'
import {
  type Bookmark,
  type BookmarkMode,
  episodeValue,
} from '~/lib/progress/episode'
import type { BookmarkSeries } from '~/lib/progress/series'

/**
 * What a listing says about its covered records: the band's heading, its
 * hint, and the same two as one note where the band is folded away. Apart
 * from `FogBand` because a file that exports a component and something else
 * loses fast refresh.
 */

/** None, one and many are three sentences rather than one with a hole in it. */
export function fogTitle<S extends SeriesSlug>(
  t: Translate<S>,
  count: number,
  words: FogTitles<S>,
): string {
  if (count === 0) {
    return t(words.allOpen)
  }
  if (count === 1) {
    return t(words.one)
  }

  return t(words.many, { count })
}

/**
 * How the reader gets to see what is under fog. With no bookmark there is
 * nothing to move forward, so the sentence says to set one (#1376).
 */
export function fogHint<S extends SeriesSlug>(
  t: Translate<S>,
  words: FogTitles<S>,
  bookmark: Bookmark,
): string {
  return t(bookmark === null ? words.hintUnset : words.hint)
}

/** The reader's bookmark, and how many records are under fog. */
export interface FogNoteOptions {
  bookmark: Bookmark
  count: number
}

/**
 * The band in one line, for a search with no match: how many records are
 * under fog and why the search does not find them. `undefined` with nothing
 * covered. The count is every covered record in the listing, which can be
 * more than one band's heading prints (the characters' band counts the main
 * ones only).
 */
export function fogNote<S extends SeriesSlug>(
  t: Translate<S>,
  words: FogTitles<S>,
  { bookmark, count }: FogNoteOptions,
): string | undefined {
  return count === 0 ? undefined : (
      `${fogTitle(t, count, words)}. ${fogHint(t, words, bookmark)}`
    )
}

/** How many of a run's thresholds its block names. */
const NEXT_SHOWN = 3

/** A run of covered entries, as its block says it. */
export interface FogRunOptions {
  /** How many entries the run holds. */
  count: number
  /**
   * The unit the run's rows print their thresholds in, which is the
   * reader's on a list and episodes in the tour.
   */
  mode: BookmarkMode
  /** The series whose seasons and books a threshold is said in, if any. */
  series: BookmarkSeries | null
  /**
   * Each entry's threshold in `mode`'s unit, the number its row would print:
   * absolute episodes for an episode or a season reader, chapters for a
   * chapter one. Any order, repeats allowed.
   */
  thresholds: number[]
}

/**
 * One run of covered entries in a line: how many, and the next few distinct
 * thresholds among them (#1827). "108 more entries later in the story · next
 * at episodes 5, 9, 18". It names only the thresholds the entries' own rows
 * printed before they were collapsed, so it says nothing they did not. With no
 * threshold to name (a filler entry with no number, one no film tells), the
 * count alone.
 */
export function fogRun(
  t: Translate,
  { count, mode, series, thresholds }: FogRunOptions,
): string {
  const run = count === 1 ? t('fog.runOne') : t('fog.run', { count })
  const next = [...new Set(thresholds.filter((at) => Number.isFinite(at)))]
    .toSorted((a, b) => a - b)
    .slice(0, NEXT_SHOWN)
  const [first] = next
  if (first === undefined) {
    return run
  }
  const books = mode === 'chapter' ? series?.books : undefined
  const inBooks = locateChapter(first, books) !== null
  const list = next.map((threshold) => {
    const book = inBooks ? locateChapter(threshold, books) : null
    if (book !== null) {
      return t('fog.at.book', { ...book })
    }
    // A season code needs the series' seasons; the tour has no series and
    // counts in plain episodes.
    return series === null || mode === 'chapter' ?
        String(threshold)
      : episodeValue(threshold, mode, series)
  })
  const form = inBooks ? 'book' : mode
  const key =
    next.length === 1 ?
      (`fog.nextOne.${form}` as const)
    : (`fog.next.${form}` as const)
  const said = t(key, { list: list.join(inBooks ? '; ' : ', ') })

  return `${run} · ${said}`
}

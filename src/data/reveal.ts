import {
  absoluteEpisodeOf,
  type Bookmark,
  type BookmarkMode,
  modeOf,
} from '~/lib/progress/episode'
import type { BookmarkSeries } from '~/lib/progress/series'
import {
  type Gated,
  type Medium,
  mediumOf,
  thresholdIn,
} from '~/lib/progress/spoiler'

/**
 * What a reader at one bookmark may see, decided once.
 *
 * Every question the archive asks of a bookmark goes through here: whether a
 * record, or anything gated like one, may be shown, and in which unit its
 * threshold is printed. A dated fact is gated like a record too, by
 * `~/data/dated`, which works out the gate from the entry and the record it
 * belongs to and asks `sees` of it.
 *
 * A `null` bookmark sees nothing. That asymmetry is the product: a reader who
 * has not told the site where they are must not be shown anything, whereas a
 * reader who has is shown exactly as much as they asked for. A page they land
 * on is the one exception, and a narrow one: it is drawn at a point the page
 * picks (`revealAt`), never at one the request names.
 */
export interface Reveal {
  /**
   * Whether a record exists for this reader at all: a record or a fact of one
   * source only (`Gated.source`) does not for a reader of the other, nor for
   * one with no bookmark, who counts in neither. Nothing this answers `false`
   * for is sent, covered, counted or handed a handle (`~/data/source`).
   */
  has: (gated: Gated) => boolean
  /** The unit the reader counts in, and so the one thresholds are printed in. */
  mode: BookmarkMode
  /**
   * Whether a record may be shown. A chapter bookmark is read against the
   * chapter threshold and nothing else; an episode or season bookmark against
   * the episode one. Never a record the reader does not have (`has`).
   */
  sees: (gated: Gated) => boolean
  /** A record's threshold in the reader's unit. */
  threshold: (gated: Gated) => number
  /**
   * The unit the reader counts in, as a source: a season reader, and one
   * with no bookmark, count episodes. Not `sourceOf(bookmark)`: a page drawn
   * for a record of one source only has no bookmark and may count chapters.
   */
  unit: Medium
}

/** Whether a record may be shown at this bookmark; see `Reveal.sees`. */
function isRevealed(
  gated: Gated,
  bookmark: Bookmark,
  series: BookmarkSeries,
): boolean {
  if (bookmark === null) {
    return false
  }
  if (bookmark.mode === 'chapter') {
    return bookmark.chapter >= gated.revealedAtChapter
  }
  if (bookmark.mode === 'film') {
    return bookmark.film >= thresholdIn(gated, 'film')
  }

  const episode = absoluteEpisodeOf(bookmark, series)
  return episode !== null && episode >= gated.revealedAtEpisode
}

/**
 * The source a bookmark counts in: chapters for a chapter bookmark, films for
 * a film one, episodes for an episode or a season one. `null` for no bookmark,
 * which counts in none.
 */
export function sourceOf(bookmark: Bookmark): Medium | null {
  if (bookmark === null) {
    return null
  }

  return mediumOf(bookmark.mode)
}

/**
 * Whether a reader of this source, or of none, has this record at all. A film
 * viewer has only what names its film: a missing number fails closed.
 */
export function toldIn(
  gated: Pick<Gated, 'revealedAtFilm' | 'source' | 'untold'>,
  source: Medium | null,
): boolean {
  if (source === 'film' && gated.revealedAtFilm === undefined) {
    return false
  }

  // A reader who counts in no source has only what every source tells.
  if (gated.untold !== undefined && (source ?? gated.untold) === gated.untold) {
    return false
  }

  return gated.source === undefined || gated.source === source
}

/** The reader at this bookmark. */
export function reveal(bookmark: Bookmark, series: BookmarkSeries): Reveal {
  const mode = modeOf(bookmark)
  const source = sourceOf(bookmark)
  const has = (gated: Gated): boolean => toldIn(gated, source)

  return {
    has,
    mode,
    sees: (gated) => has(gated) && isRevealed(gated, bookmark, series),
    threshold: (gated) => thresholdIn(gated, mode),
    unit: mediumOf(mode),
  }
}

/**
 * A reader with no bookmark, on a page drawn at one point (#1430): a record
 * page at the record's own first appearance, a list at the end of the demo.
 *
 * It sees what a reader at the point's episode and one at its chapter would
 * both see, so the page is as safe for an anime viewer as for a manga reader.
 * Everything else is `reveal(null)`'s: it has no record of one source only,
 * and it counts in episodes, as the browser does for a reader with no
 * bookmark.
 */
export function revealAt(point: Gated, series: BookmarkSeries): Reveal {
  const visitor = reveal(null, series)

  return {
    ...visitor,
    sees: (gated) =>
      visitor.has(gated)
      && gated.revealedAtEpisode <= point.revealedAtEpisode
      && gated.revealedAtChapter <= point.revealedAtChapter
      && (point.revealedAtFilm === undefined
        || thresholdIn(gated, 'film') <= point.revealedAtFilm),
  }
}

/**
 * A whole gate as one string: every number and medium in it, so two entries
 * share it only when they open together for every reader.
 */
export function gateKey(gate: Gated): string {
  const { revealedAtChapter, revealedAtEpisode, revealedAtFilm } = gate
  const film =
    revealedAtFilm === undefined ? '' : `:film-${String(revealedAtFilm)}`
  const untold = gate.untold === undefined ? '' : `:not-${gate.untold}`

  return `${String(revealedAtEpisode)}:${String(revealedAtChapter)}:${gate.source ?? ''}${film}${untold}`
}

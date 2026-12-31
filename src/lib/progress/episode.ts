import { FIRST_CHAPTER, FIRST_EPISODE } from './bounds'
import { formatSeasonCode, locateEpisode, resolveEpisode } from './seasons'
import type { BookmarkSeries } from './series'
import { type Gated, thresholdIn } from './spoiler'

/**
 * The ways a reader may count where they have got to. There is no
 * conversion between them: a reader picks one, and every threshold on the
 * site is then read in that unit.
 */
export type BookmarkMode = 'chapter' | 'episode' | 'film' | 'season'

/**
 * The reader's bookmark. `null` means none has been set, and it is not the
 * same as episode 0 — the chart says so out loud, because a reader who never
 * set one should be told why everything is covered.
 *
 * A season bookmark keeps the season and the episode within it as the reader
 * typed them, so the chip can show `S02E03` back; the absolute episode it
 * stands for is derived through `~/lib/progress/seasons` when the fog is decided.
 */
export type Bookmark =
  | null
  | { chapter: number; mode: 'chapter' }
  | { episode: number; mode: 'episode' }
  | { episode: number; mode: 'season'; season: number }
  | { film: number; mode: 'film' }

/**
 * The cookie grammar. A bare integer is an anime episode — that is what the
 * site wrote before it counted anything else, so a bookmark set last year
 * still works. `s2e3` is a season and an episode within it; `c1044` is a
 * chapter; `f3` is a film, on a series that has films. Anchored, lower-case, digits only: anything else fails closed.
 */
const EPISODE_FORM = /^(?<episode>\d{1,4})$/u
const SEASON_FORM = /^s(?<season>\d{1,2})e(?<episode>\d{1,4})$/u
const CHAPTER_FORM = /^c(?<chapter>\d{1,4})$/u
const FILM_FORM = /^f(?<film>\d{1,2})$/u

/** Whether a whole number lies in a range, both ends included. */
export function within(value: number, first: number, ceiling: number): boolean {
  return Number.isSafeInteger(value) && value >= first && value <= ceiling
}

// Each of these returns `undefined` for "not my grammar" and `null` for
// "my grammar, and out of range". Keeping those apart is what makes `c9999`
// fail closed instead of falling through to a grammar that would read it as
// something else.

/**
 * The one number a single-count form captures: `undefined` when `raw` is not
 * that form, `null` when it is but the number falls outside `range`.
 */
function countIn(
  form: RegExp,
  raw: string,
  [first, ceiling]: [number, number],
): null | number | undefined {
  const match = form.exec(raw)
  if (match === null) {
    return undefined
  }

  const count = Number(match[1])
  return within(count, first, ceiling) ? count : null
}

/** The legacy bare integer. */
function readEpisodeForm(
  raw: string,
  series: BookmarkSeries,
): Bookmark | undefined {
  const episode = countIn(EPISODE_FORM, raw, [
    FIRST_EPISODE,
    series.episodeCeiling,
  ])
  return typeof episode === 'number' ? { mode: 'episode', episode } : episode
}

/** `s2e3`, checked against the season table rather than a flat range. */
function readSeasonForm(
  raw: string,
  series: BookmarkSeries,
): Bookmark | undefined {
  const match = SEASON_FORM.exec(raw)
  if (match === null) {
    return undefined
  }

  const season = Number(match.groups?.['season'])
  const episode = Number(match.groups?.['episode'])
  return resolveEpisode(season, episode, series) === null ? null : (
      { mode: 'season', season, episode }
    )
}

/** `c1044`. */
function readChapterForm(
  raw: string,
  series: BookmarkSeries,
): Bookmark | undefined {
  const chapter = countIn(CHAPTER_FORM, raw, [
    FIRST_CHAPTER,
    series.chapterCeiling,
  ])
  return typeof chapter === 'number' ? { mode: 'chapter', chapter } : chapter
}

/** `f3`: no film of a series without films is in range. */
function readFilmForm(
  raw: string,
  series: BookmarkSeries,
): Bookmark | undefined {
  const film = countIn(FILM_FORM, raw, [1, series.films?.ceiling ?? 0])
  return typeof film === 'number' ? { mode: 'film', film } : film
}

// In order, and the order is the grammar's: the bare integer is tried first
// because it is the oldest form and the only ambiguous-looking one.
const FORMS = [
  readEpisodeForm,
  readSeasonForm,
  readChapterForm,
  readFilmForm,
] as const

/** Parses a raw cookie value into a valid bookmark, or `null`. */
export function parseBookmark(
  raw: null | string | undefined,
  series: BookmarkSeries,
): Bookmark {
  if (raw === null || raw === undefined) {
    return null
  }

  for (const read of FORMS) {
    const bookmark = read(raw, series)
    if (bookmark !== undefined) {
      return bookmark
    }
  }

  return null
}

/** The cookie value for a bookmark; `parseBookmark` reads it back. */
export function serialiseBookmark(bookmark: NonNullable<Bookmark>): string {
  switch (bookmark.mode) {
    case 'chapter': {
      return `c${String(bookmark.chapter)}`
    }
    case 'episode': {
      return String(bookmark.episode)
    }
    case 'film': {
      return `f${String(bookmark.film)}`
    }
    case 'season': {
      return `s${String(bookmark.season)}e${String(bookmark.episode)}`
    }
  }
}

/**
 * The anime episode a bookmark stands for, or `null` for a chapter or a film
 * bookmark, which stands for no episode at all.
 */
export function absoluteEpisodeOf(
  bookmark: NonNullable<Bookmark>,
  series: BookmarkSeries,
): null | number {
  switch (bookmark.mode) {
    case 'chapter':
    case 'film': {
      return null
    }
    case 'episode': {
      return bookmark.episode
    }
    case 'season': {
      return resolveEpisode(bookmark.season, bookmark.episode, series)
    }
  }
}

/**
 * Whether a bookmark stands at the show's last episode: the last episode of
 * its last season, once that season has one. A season still airing has no
 * last episode, so no bookmark is at the end; a chapter or a film bookmark
 * stands for no episode.
 */
export function atLastEpisode(
  bookmark: Bookmark,
  series: BookmarkSeries,
): boolean {
  const last = series.seasons.at(-1)?.last ?? null
  return (
    bookmark !== null
    && last !== null
    && absoluteEpisodeOf(bookmark, series) === last
  )
}

/** The unit thresholds are read in. With no bookmark, episodes. */
export function modeOf(bookmark: Bookmark): BookmarkMode {
  return bookmark === null ? 'episode' : bookmark.mode
}

/** `650`, `S02E03` or `1044`: the bookmark as the chip shows it. */
export function bookmarkValue(bookmark: NonNullable<Bookmark>): string {
  switch (bookmark.mode) {
    case 'chapter': {
      return String(bookmark.chapter)
    }
    case 'episode': {
      return String(bookmark.episode)
    }
    case 'film': {
      return String(bookmark.film)
    }
    case 'season': {
      return formatSeasonCode(bookmark.season, bookmark.episode)
    }
  }
}

/**
 * A record's threshold in the reader's unit: `130`, `S04E38` or `218`. An
 * episode past the season table (which cannot happen while the table runs to
 * the ceiling) falls back to the bare number rather than to nothing.
 */
export function thresholdValue(
  gated: Gated,
  mode: BookmarkMode,
  series: BookmarkSeries,
): string {
  return episodeValue(thresholdIn(gated, mode), mode, series)
}

/**
 * An absolute episode as the reader counts: `S04E38` for a season reader,
 * the bare number for anyone else. A chapter reader has no episode of their
 * own, so they are shown the absolute one.
 */
export function episodeValue(
  episode: number,
  mode: BookmarkMode,
  series: BookmarkSeries,
): string {
  const at = mode === 'season' ? locateEpisode(episode, series) : null

  return at === null ? String(episode) : formatSeasonCode(at.season, at.episode)
}

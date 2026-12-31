import type { BookmarkMode } from './episode'

/**
 * Anything the archive can hide carries the episode and the chapter from
 * which it is safe to read. Both thresholds are inclusive: a character who
 * first appears in episode 45 is readable by someone who has watched episode
 * 45, and one who first appears in chapter 8 by someone who has read it.
 *
 * Whether a reader may see one is decided on the server, by `reveal` in
 * `~/data/reveal`; this side of the seam only says what the thresholds are.
 */
export interface Gated {
  revealedAtChapter: number
  revealedAtEpisode: number
  /**
   * The first film after which this is safe to read, on a series with films.
   * A film counts once it is finished. Never derived from the other two:
   * absent, a film reader is never told it exists (`~/data/reveal`).
   */
  revealedAtFilm?: number
  /**
   * The one source that tells this, for a record or a fact the other source
   * never does: an anime-original character, a scene only the manga draws.
   * Absent means both. A reader who counts in the other source is never told
   * it exists (`~/data/reveal`), and its threshold in that source is kept
   * only to order it, never shown.
   */
  source?: Source
  /**
   * The one source that has not told this, on a series with three: a
   * character the books and the films tell and the show has not reached. Its
   * reader is never told it exists, as for `source`, and its threshold there
   * only orders it.
   */
  untold?: Source
}

/**
 * The unit a reader counts in, and so the source they follow: `episode` for
 * an episode or a season bookmark, `chapter` for a chapter one.
 */
export type Source = 'chapter' | 'episode'

/**
 * What a bookmark counts in: a source, or the films of a series that has
 * them. Apart from `Source`, because no record is told by the films alone: a
 * record names its film (`Gated.revealedAtFilm`) or has none.
 */
export type Medium = 'film' | Source

/** The medium a unit counts in: a season is counted in episodes. */
export function mediumOf(mode: BookmarkMode): Medium {
  return mode === 'season' ? 'episode' : mode
}

/** A gate's film alone, or nothing where no film tells it. */
export function filmGate(
  gate: Gated | undefined,
): Pick<Gated, 'revealedAtFilm'> {
  return gate?.revealedAtFilm === undefined ?
      {}
    : { revealedAtFilm: gate.revealedAtFilm }
}

/**
 * A record's threshold in the unit the reader counts in: the chapter for a
 * manga reader, the film for a film viewer, the episode for anyone else. What
 * no film tells opens at no film.
 */
export function thresholdIn(gated: Gated, mode: BookmarkMode): number {
  switch (mode) {
    case 'chapter': {
      return gated.revealedAtChapter
    }
    case 'episode':
    case 'season': {
      return gated.revealedAtEpisode
    }
    case 'film': {
      return gated.revealedAtFilm ?? Infinity
    }
  }
}

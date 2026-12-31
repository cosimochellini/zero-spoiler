import type { Gated, Source } from '~/lib/progress/spoiler'

import type { Dated, Entity } from './types'

/**
 * How far into the anime a manga chapter reaches, as far as the archive can
 * vouch for it.
 *
 * The dossier timelines and the chronicle are dated in anime episodes, and
 * only some entries say which chapter tells them; a reader who counts in
 * chapters reads every other entry at the first chapter that reaches its
 * episode (`datedOf` on the archive). There is no chapter-to-episode table to read
 * that from, so it is derived. A chapter reaches the episode that is below
 * both of:
 *
 * - the latest episode of a record the chapter has reached, because past it
 *   the archive has nothing that says the chapter got that far; and
 * - the episode before the earliest record, or the earliest entry with a
 *   chapter of its own, that the chapter has not reached, because from there
 *   on a timeline entry could name it or be it.
 *
 * The second bound is what keeps an anime that reorders the manga honest:
 * Shanks is in chapter 1 but episode 4, and Zoro in chapter 3 but episode 2,
 * so chapter 1 reaches episode 1 and not 4. Both bounds err towards fog,
 * which is the direction the archive always rounds in.
 *
 * Where the records are sparse a chapter would still reach episodes the
 * manga tells chapters later. The fix is a `chapter` on the entry that was
 * seen too early: it opens the entry at that chapter and, through the second
 * bound, holds every earlier chapter below its episode.
 *
 * Three kinds of record are left out. A fruit, because its chapter is read off
 * this table (One Piece's `entities`) and would otherwise bound itself: the table
 * is built from the records as they are filed (a series' sagas), before the
 * fruits are added, though a fruit's redrawings still anchor it like any
 * other entry. A record marked `unanchored`, whose two thresholds are too
 * far apart to say anything about the chapters between them. And a record or
 * an entry one source alone tells (`source`), whose threshold in the other
 * source only orders it and vouches for nothing (`vouches`).
 */

/**
 * Whether a record or an entry vouches for its (episode, chapter) pair: not
 * when one source alone tells it, and not when it is marked `unanchored`.
 */
export function vouches(
  dated: Pick<Entity, 'unanchored'> & Pick<Gated, 'source' | 'untold'>,
): boolean {
  return (
    dated.source === undefined
    && dated.untold === undefined
    && dated.unanchored !== true
  )
}

/** What a series builds its chapter table from. */
export interface TableSource {
  /**
   * The (episode, chapter) pairs the entries vouch for themselves: every
   * entry with a `chapter` of its own whose entry and record both vouch.
   */
  anchors: [number, number][]
  chapterCeiling: number
  episodeCeiling: number
  /** The records as they are filed; those that do not vouch are left out. */
  records: Entity[]
}

/** One series' chapter table, worked out once. */
export interface ChapterTable {
  /**
   * The first chapter that reaches this episode, or one past the ceiling when
   * none does — which `isRevealed` reads as never.
   */
  chapterAtEpisode: (episode: number) => number
  /** The episode a reader at this chapter has reached; 0 for none. */
  episodeAtChapter: (chapter: number) => number
  /**
   * When a dated entry may be shown: from its episode, and from the chapter it
   * declares or, without one, the first chapter that reaches its episode — and
   * never before its record, whichever is later in each unit. A record of one
   * source only gives its entries its source; an entry of its own one source
   * keeps it (`Dated.source`), so a reader of the other never reaches either.
   */
  gateOf: (entry: Dated<unknown>, owner: Gated) => Gated
}

/** The first chapter at or past this one, or one past the ceiling for none. */
function firstAtOrPast(chapter: number, chapterCeiling: number): number {
  if (chapter <= 0) {
    return 0
  }

  return chapter <= chapterCeiling ? Math.ceil(chapter) : chapterCeiling + 1
}

/** Each value picked with every one before it, in order. */
function carried(
  values: number[],
  pick: (carry: number, value: number) => number,
): number[] {
  let carry = values[0] ?? 0

  return values.map((value) => {
    carry = pick(carry, value)
    return carry
  })
}

/**
 * The episode each chapter reaches, from 0 to the ceiling, in one sweep: each
 * pair is filed under the first chapter that reaches it, then the latest
 * episode reached is carried up the chapters, and the earliest one not yet
 * reached down them.
 */
function episodesAt({
  anchors,
  chapterCeiling,
  records,
}: TableSource): number[] {
  // By the first chapter that reaches them, one past the ceiling for none:
  // the latest episode of the records, the earliest of every pair.
  const latest = Array.from({ length: chapterCeiling + 2 }, () => 0)
  const earliest = Array.from({ length: chapterCeiling + 2 }, () => Infinity)
  for (const [episode, chapter] of anchors) {
    const from = firstAtOrPast(chapter, chapterCeiling)
    earliest[from] = Math.min(earliest[from] ?? Infinity, episode)
  }
  for (const entity of records) {
    if (!vouches(entity)) {
      continue
    }
    const from = firstAtOrPast(entity.revealedAtChapter, chapterCeiling)
    latest[from] = Math.max(latest[from] ?? 0, entity.revealedAtEpisode)
    earliest[from] = Math.min(
      earliest[from] ?? Infinity,
      entity.revealedAtEpisode,
    )
  }
  const reached = carried(latest, (carry, value) => Math.max(carry, value))
  const unreached = carried(earliest.toReversed(), (carry, value) =>
    Math.min(carry, value),
  ).toReversed()

  return Array.from({ length: chapterCeiling + 1 }, (_, chapter) =>
    Math.max(
      0,
      Math.min(reached[chapter] ?? 0, (unreached[chapter + 1] ?? Infinity) - 1),
    ),
  )
}

/**
 * The first chapter from 1 that reaches each episode, from 0 to the ceiling,
 * or one past the chapter ceiling when none does. A chapter reaches every
 * episode up to its own, so the episodes are handed out in order, each to the
 * first chapter that reaches it, whether or not the chapters rise.
 */
function chaptersAt(
  episodeAt: number[],
  { chapterCeiling, episodeCeiling }: TableSource,
): number[] {
  const chapterAt = Array.from(
    { length: episodeCeiling + 1 },
    () => chapterCeiling + 1,
  )
  let episode = 0
  for (let chapter = 1; chapter < episodeAt.length; chapter += 1) {
    const reached = Math.min(episodeAt[chapter] ?? 0, episodeCeiling)
    for (; episode <= reached; episode += 1) {
      chapterAt[episode] = chapter
    }
  }

  return chapterAt
}

/** The later film of an entry and its record; none unless both name one. */
function filmOf(owner: Gated, entry: Dated<unknown>): number | undefined {
  return owner.revealedAtFilm === undefined || entry.film === undefined ?
      undefined
    : Math.max(owner.revealedAtFilm, entry.film)
}

/**
 * The one source that has not told an entry yet, its record's or its own.
 * Throws when the two differ: a gate holds one, so the other would be lost
 * and the entry would open to the reader it was kept from.
 */
export function soleUntold(
  label: string,
  gates: Pick<Gated, 'untold'>[],
): Gated['untold'] {
  const untold = new Set(gates.flatMap((gate) => gate.untold ?? []))
  if (untold.size > 1) {
    throw new Error(`${label} is untold by two different sources`)
  }

  return [...untold][0]
}

/**
 * Throws for an entry the show has not told, by its own mark or its record's, that gives no chapter of its own:
 * its episode only orders it, so no chapter can be read off it.
 */
function assertChapter(
  { chapter }: Dated<unknown>,
  untold: Source | undefined,
): void {
  if (untold === 'episode' && chapter === undefined) {
    throw new Error('An entry the show has not told needs its own chapter')
  }
}

/** A series' chapter table, from its records and anchors. */
export function chapterTable(source: TableSource): ChapterTable {
  const { chapterCeiling } = source
  const episodeAt = episodesAt(source)
  // The inverse, worked out once: every timeline entry a chapter reader is
  // shown is looked up here.
  const chapterAt = chaptersAt(episodeAt, source)
  const chapterAtEpisode = (episode: number): number =>
    chapterAt[Math.max(episode, 0)] ?? chapterCeiling + 1

  return {
    chapterAtEpisode,
    episodeAtChapter: (chapter) =>
      episodeAt[Math.min(Math.max(chapter, 0), chapterCeiling)] ?? 0,
    gateOf: (entry, owner) => {
      const told = owner.source ?? entry.source
      const untold = soleUntold('A dated entry', [owner, entry])
      const film = filmOf(owner, entry)
      assertChapter(entry, untold)
      // An entry the books alone tell, of a record both media tell, keeps
      // its own episode, which only orders it: the record's show gate does
      // not reach a book reader (#2599).
      const revealedAtEpisode =
        owner.source === undefined && entry.source === 'chapter' ?
          entry.episode
        : Math.max(owner.revealedAtEpisode, entry.episode)

      return {
        revealedAtEpisode,
        revealedAtChapter: Math.max(
          owner.revealedAtChapter,
          entry.chapter ?? chapterAtEpisode(revealedAtEpisode),
        ),
        ...(film !== undefined && { revealedAtFilm: film }),
        ...(told !== undefined && { source: told }),
        ...(untold !== undefined && { untold }),
      }
    },
  }
}

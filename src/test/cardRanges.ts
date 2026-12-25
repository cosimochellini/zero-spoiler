import { isDeepStrictEqual } from 'node:util'

import type { Relationship, SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { relationshipsPage } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, type Unit } from '~/test/gates'

/** One relationship card, over the counts in a row the page shows it unchanged. */
export interface CardRange {
  card: Relationship
  /** The later snapshots, by the count each opens at, that repeat the card. */
  carried: number[]
  from: number
  through: number
}

/** The last count of a unit in a series. */
export function lastCountOf({ series }: SeriesArchive, unit: Unit): number {
  return unit === 'episode' ? series.episodeCeiling : series.chapterCeiling
}

/** The cards an owner's page shows at a bookmark, in both languages. */
function cardsAt(
  archive: SeriesArchive,
  owner: string,
  bookmark: Bookmark,
): Relationship[] {
  const italian = relationshipsPage(owner, readerFor(archive, bookmark, 'it'))

  return relationshipsPage(owner, readerFor(archive, bookmark, 'en')).map(
    ({ person, type, summary }, index) => ({
      character: person.id,
      type: { en: type, it: italian[index]?.type ?? '' },
      summary: { en: summary, it: italian[index]?.summary ?? '' },
    }),
  )
}

/**
 * How long each card stays on an owner's page in one medium, in the order the
 * cards open. It reads the page at every count, so it holds what a reader
 * sees. A card that changes a word in either language, or leaves and comes
 * back, starts a new range. `npm run archive:cards` prints the ranges, and
 * the Game of Thrones relationship tests check hand-written rows over them.
 */
export function cardRanges(
  archive: SeriesArchive,
  owner: string,
  unit: Unit,
): CardRange[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character of ${archive.series.slug}`)
  }
  const last = lastCountOf(archive, unit)
  const ranges: CardRange[] = []
  let open: CardRange[] = []
  let reached = 0

  for (let count = 1; count <= last; count += 1) {
    const bookmark = bookmarkAt(unit, count)
    const snapshots = archive.reachedOf(
      readerFor(archive, bookmark, 'en'),
      entity,
      'relationships',
    ).length
    const before = open
    open = cardsAt(archive, owner, bookmark).map((card) => {
      const same = before.find((range) => isDeepStrictEqual(range.card, card))

      return {
        card,
        from: same?.from ?? count,
        through: count,
        carried: [
          ...(same?.carried ?? []),
          ...(same !== undefined && snapshots > reached ? [count] : []),
        ],
      }
    })
    ranges.push(
      ...before.filter(({ card }) =>
        open.every((range) => !isDeepStrictEqual(range.card, card)),
      ),
    )
    reached = snapshots
  }

  return [...ranges, ...open].toSorted((a, b) => a.from - b.from)
}

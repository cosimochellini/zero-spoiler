import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { sourceOf } from '~/data/reveal'
import type { Entity, SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { readsPage } from '~/lib/progress/series'
import { thresholdIn } from '~/lib/progress/spoiler'
import { loadedSeries } from '~/test/series'

import { arcIndex, arcPage } from './arcs.server'
import { debutOf } from './debut.server'
import { homePage } from './home.server'
import { pageReader, readerFor } from './reader.server'

/**
 * The links to arc pages (#2003): the bar, the home's fold and a record's
 * debut decide in the browser, from the public description and the bookmark
 * alone (`readsPage`), whether the reader gets arc pages. These hold that
 * answer to the server's: the pages exist for exactly those readers, and the
 * arc each link names is one with a page, open to the reader who follows it.
 */

const SERIES = ['one-piece', 'hunter-x-hunter', 'game-of-thrones'].map(
  (slug) => loadedSeries(slug).archive,
)

const EACH = SERIES.map((archive) => [archive.series.slug, archive] as const)

/** About forty of a list, evenly spread, its last included. */
function sample<T>(list: T[]): T[] {
  const step = Math.max(1, Math.ceil(list.length / 40))
  return list.filter((_, at) => at % step === 0 || at === list.length - 1)
}

/**
 * No bookmark, a sample of the series' own sweep, and the third episode of
 * each season for a series that counts in seasons: every unit it counts in.
 */
function bookmarksOf(archive: SeriesArchive): Bookmark[] {
  const { seasons, units } = archive.series
  return [
    null,
    ...sample(archive.bookmarks),
    ...(units.includes('season') ?
      seasons.map(({ number }) => ({
        mode: 'season' as const,
        season: number,
        episode: 3,
      }))
    : []),
  ]
}

const where = (bookmark: Bookmark): string => JSON.stringify(bookmark)

/** Whether a reader at `bookmark` gets the series' arc pages. */
const linksArcs = (archive: SeriesArchive, bookmark: Bookmark): boolean =>
  readsPage(archive.series, 'arcs', bookmark)

/**
 * The arc a record's debut names at `bookmark`, and whether its page is open
 * to the reader who follows the link: `undefined` for a covered record or a
 * debut with no arc.
 */
function debutLink(
  archive: SeriesArchive,
  bookmark: Bookmark,
  entity: Entity,
): string | undefined {
  const r = pageReader(archive, bookmark, { id: entity.id, locale: 'en' })
  const arc = r.sees(entity) ? debutOf(entity, r).debut?.arc : undefined
  if (arc === undefined) {
    return undefined
  }
  const follower = pageReader(archive, bookmark, { id: arc.id, locale: 'en' })
  const open = arcPage(arc.id, follower)?.detail.slot.open === true
  return `${entity.id} → ${arc.id} at ${where(bookmark)}: ${open ? 'open' : 'not open'}`
}

/** The debut links of a sample of records at `bookmark` (`debutLink`). */
function debutLinks(archive: SeriesArchive, bookmark: Bookmark): string[] {
  return sample([...archive.characters, ...archive.places]).flatMap(
    (entity) => debutLink(archive, bookmark, entity) ?? [],
  )
}

/** The home's arc at a bookmark: linked or not, and open to the reader. */
interface HomeLinkResult {
  bookmark: Bookmark
  linked: boolean
  open: boolean
}

/** The home's arc at `bookmark` (`HomeLinkResult`). */
function homeLink(
  archive: SeriesArchive,
  bookmark: NonNullable<Bookmark>,
): HomeLinkResult {
  const r = readerFor(archive, bookmark, 'en')
  const { id } = homePage(r).saga
  const open = arcPage(id, r)?.detail.slot.open === true
  return { bookmark, linked: linksArcs(archive, bookmark), open }
}

/**
 * The arcs a debut can name at `bookmark` whose having a page disagrees
 * with `readsPage`. What `at` answers at each arc's own start is every arc
 * it can answer: two that start together give the later.
 */
function unpaged(archive: SeriesArchive, bookmark: Bookmark): string[] {
  const table = arcTableOf(readerFor(archive, bookmark, 'en').archive)
  const unit = sourceOf(bookmark) ?? 'episode'
  const named = new Set(
    table.route[unit].flatMap(
      (arc) => table.at(unit, thresholdIn(arc, unit))?.id ?? [],
    ),
  )
  return [...named]
    .filter((id) => table.byId.has(id) !== linksArcs(archive, bookmark))
    .map((id) => `${id} at ${where(bookmark)}`)
}

describe('links to arc pages', () => {
  it.each(EACH)(
    '%s: the bar shows the arcs exactly where the index answers',
    (_, archive) => {
      const bookmarks = bookmarksOf(archive)

      expect(
        bookmarks.filter(
          (bookmark) =>
            linksArcs(archive, bookmark)
            !== (arcIndex(readerFor(archive, bookmark, 'en')) !== undefined),
        ),
      ).toStrictEqual([])
      // Every unit the series counts in was asked.
      expect(
        new Set(bookmarks.map((bookmark) => bookmark?.mode ?? 'none')),
      ).toStrictEqual(new Set(['none', ...archive.series.units]))
    },
  )

  it('hides the seasons from a reader of the books alone', () => {
    const books: Bookmark = { mode: 'chapter', chapter: 100 }

    expect(SERIES.map((archive) => linksArcs(archive, books))).toStrictEqual([
      true,
      true,
      false,
    ])
  })

  it.each(EACH)(
    '%s: the home links the arc it names, open to its reader',
    (_, archive) => {
      const homes = bookmarksOf(archive)
        .filter((bookmark) => bookmark !== null)
        .map((bookmark) => homeLink(archive, bookmark))

      // A link where the reader gets arc pages, to a page open to them;
      // none, and no page, for a reader of Game of Thrones' books.
      expect(
        homes
          .filter(({ linked, open }) => linked !== open)
          .map(({ bookmark }) => where(bookmark)),
      ).toStrictEqual([])
      expect(homes.filter(({ linked }) => linked).length).toBeGreaterThan(5)
    },
  )

  it.each(EACH)(
    '%s: every arc a debut can name has a page, but in the books',
    (_, archive) => {
      const wrong = bookmarksOf(archive).flatMap((bookmark) =>
        unpaged(archive, bookmark),
      )

      expect(wrong).toStrictEqual([])
    },
  )

  it.each(EACH)(
    '%s: a debut links an arc page open to the reader who follows it',
    (_, archive) => {
      const links = bookmarksOf(archive)
        .filter((bookmark) => linksArcs(archive, bookmark))
        .flatMap((bookmark) => debutLinks(archive, bookmark))

      expect(links.filter((link) => !link.endsWith(': open'))).toStrictEqual([])
      expect(links.length).toBeGreaterThan(20)
    },
  )
})

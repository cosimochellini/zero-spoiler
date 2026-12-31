import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { archiveIn } from '~/data/source'
import type { SeriesArchive } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcIndexView, ArcSpan } from '~/lib/view/arcs'
import { loadedSeries } from '~/test/series'

import { arcPage, arcIndex as indexOrNone } from './arcs.server'
import { handleOf } from './handle.server'
import { peekArc } from './peek.server'
import { placePage } from './placePage.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * The arcs' index and an arc's own page (#1997), against pins: the arcs that
 * have a page, written out per series, and the stretches read off the
 * wikis' arc boxes, not off the records.
 */

const ONE_PIECE = loadedSeries('one-piece').archive
const HUNTER = loadedSeries('hunter-x-hunter').archive
const THRONES = loadedSeries('game-of-thrones').archive

const byText = (a: string, b: string): number => a.localeCompare(b)

const episode = (count: number): NonNullable<Bookmark> => ({
  mode: 'episode',
  episode: count,
})
const chapter = (count: number): NonNullable<Bookmark> => ({
  mode: 'chapter',
  chapter: count,
})

/** The index of a reader with arcs, which every reader here is. */
function arcIndex(r: Reader): ArcIndexView {
  const index = indexOrNone(r)
  if (index === undefined) {
    throw new Error('This reader has no arc')
  }
  return index
}

/** The ids of an index's open arcs, in its order. */
const openIn = (index: ArcIndexView): string[] =>
  index.sagas.flatMap(({ arcs }) => arcs.map(({ id }) => id))

/** The reader at a bookmark of one series, in English. */
const at = (archive: SeriesArchive, bookmark: Bookmark): Reader =>
  readerFor(archive, bookmark, 'en')

/**
 * Every arc with a page, in the order the anime reaches them. Game of
 * Thrones files no arc record: its seasons have the pages (#2002).
 */
const PAGED: Record<string, string[]> = {
  'one-piece': [
    'romance-dawn',
    'orange-town-arc',
    'syrup-village-arc',
    'baratie-arc',
    'arlong-park',
    'loguetown-arc',
    'reverse-mountain',
    'whisky-peak-arc',
    'little-garden-arc',
    'drum-island-arc',
    'alabasta',
    'jaya-arc',
    'skypiea',
    'long-ring-long-land-arc',
    'water-seven-arc',
    'enies-lobby-arc',
    'post-enies-lobby',
    'thriller-bark-arc',
    'sabaody',
    'amazon-lily-arc',
    'impel-down-arc',
    'marineford-arc',
    'post-war',
    'return-to-sabaody',
    'fish-man-island-arc',
    'punk-hazard-arc',
    'dressrosa-arc',
    'zou-arc',
    'whole-cake-island-arc',
    'reverie',
    'wano',
    'egghead',
    'elbaf',
  ],
  'hunter-x-hunter': [
    'hunter-exam-arc',
    'heavens-arena-arc',
    'yorknew-city-arc',
    'greed-island-arc',
    'chimera-ant-arc',
    'election-arc',
    'kakin-arc',
  ],
  'game-of-thrones': [
    'season-1',
    'season-2',
    'season-3',
    'season-4',
    'season-5',
    'season-6',
    'season-7',
    'season-8',
  ],
}

describe('the arcs with a page', () => {
  it.each([ONE_PIECE, HUNTER, THRONES])(
    'are every arc record or season of $series.slug',
    (archive) => {
      expect(arcTableOf(archive).arcs.map(({ arc }) => arc.id)).toStrictEqual(
        PAGED[archive.series.slug],
      )
    },
  )

  it.each([episode(1), chapter(1)])(
    'open One Piece on Romance Dawn, under the East Blue Saga’s name, at $mode 1 (#2037)',
    (bookmark) => {
      expect(arcIndex(at(ONE_PIECE, bookmark)).sagas).toMatchObject([
        { arcs: [{ id: 'romance-dawn' }], title: 'East Blue Saga' },
      ])
    },
  )
})

/**
 * Where an arc runs, from the arc boxes of the One Piece Wiki and the Hunter
 * x Hunter Wiki (checked 2026-12-13), filler included: Enies Lobby is
 * chapters 375–430 and episodes 264–312, with fillers between; Romance Dawn
 * chapters 1–7 and episodes 1–4; the Election chapters 319–339 and episodes
 * 137–148, the anime's last; Kakin (the Succession Contest) from chapter
 * 340, which the anime never reaches. An arc the unit tells last runs on.
 */
const STRETCHES: {
  bookmark: NonNullable<Bookmark>
  id: string
  series: string
  span: ArcSpan | undefined
}[] = [
  {
    series: 'one-piece',
    id: 'enies-lobby-arc',
    bookmark: episode(400),
    span: { first: 264, last: 312 },
  },
  {
    series: 'one-piece',
    id: 'enies-lobby-arc',
    bookmark: { mode: 'season', season: 11, episode: 19 },
    span: { first: 264, last: 312 },
  },
  {
    series: 'one-piece',
    id: 'enies-lobby-arc',
    bookmark: chapter(500),
    span: { first: 375, last: 430 },
  },
  {
    series: 'one-piece',
    id: 'romance-dawn',
    bookmark: episode(10),
    span: { first: 1, last: 4 },
  },
  {
    series: 'one-piece',
    id: 'romance-dawn',
    bookmark: chapter(10),
    span: { first: 1, last: 7 },
  },
  {
    series: 'hunter-x-hunter',
    id: 'election-arc',
    bookmark: chapter(400),
    span: { first: 319, last: 339 },
  },
  {
    series: 'hunter-x-hunter',
    id: 'election-arc',
    bookmark: episode(148),
    span: { first: 137 },
  },
  {
    series: 'hunter-x-hunter',
    id: 'kakin-arc',
    bookmark: chapter(400),
    span: { first: 340 },
  },
]

/** Enies Lobby's page title for a reader at episode 400. */
const eniesTitleIn = (locale: Locale): string | undefined =>
  arcPage('enies-lobby-arc', readerFor(ONE_PIECE, episode(400), locale))?.head
    .title

/** The social pictures of Enies Lobby's page, or none under fog (#2038). */
const eniesImageAt = (bookmark: Bookmark): unknown =>
  arcPage('enies-lobby-arc', readerFor(ONE_PIECE, bookmark, 'en'))?.head.image

/** Heavens Arena's page title for a reader at episode 40. */
const heavensTitleIn = (locale: Locale): string | undefined =>
  arcPage('heavens-arena-arc', readerFor(HUNTER, episode(40), locale))?.head
    .title

/** Season 2's title at the end of the season, for a show reader (#2002). */
const seasonTitleIn = (locale: Locale): string | undefined =>
  arcPage('season-2', readerFor(THRONES, episode(20), locale))?.head.title

describe('an arc page', () => {
  it.each(STRETCHES)(
    '$id in $series runs as its wiki says at $bookmark',
    ({ bookmark, id, series, span }) => {
      const page = arcPage(
        id,
        readerFor(loadedSeries(series).archive, bookmark, 'en'),
      )

      expect(page?.detail.slot.open).toBe(true)
      expect(
        page?.detail.slot.open === true ? page.detail.slot.record.span : null,
      ).toStrictEqual(span)
    },
  )

  it('names its saga and says its sentence once open', () => {
    const page = arcPage(
      'enies-lobby-arc',
      readerFor(ONE_PIECE, episode(400), 'it'),
    )

    expect(
      page?.detail.slot.open === true && page.detail.slot.record.saga,
    ).toBe('Saga di Water Seven')
    expect(page?.head.title).toContain('Enies Lobby')
    // Its own social pictures, the card in the reader's language (#2038).
    expect(page?.head.image).toStrictEqual({
      card: '/og/one-piece/it/enies-lobby-arc.png',
      square: '/og/one-piece/enies-lobby-arc.png',
      alt: 'Enies Lobby',
    })
  })

  it('keeps the site’s card one unit before the arc opens (#2038)', () => {
    expect(eniesImageAt(episode(263))).toBeUndefined()
    expect(eniesImageAt(episode(264))).toBeDefined()
    expect(eniesImageAt(chapter(374))).toBeUndefined()
    expect(eniesImageAt(chapter(375))).toBeDefined()
  })

  it.each(LOCALES)(
    'names no saga that is the arc alone under its own name, in %s (#2001)',
    (locale) => {
      const r = readerFor(HUNTER, chapter(430), locale)
      const sagas = arcTableOf(HUNTER).arcs.map(({ arc }) => {
        const slot = arcPage(arc.id, r)?.detail.slot
        return slot?.open === true ? slot.record.saga : undefined
      })

      expect(sagas).toStrictEqual(PAGED['hunter-x-hunter']?.map(() => null))
    },
  )

  it.each(LOCALES)(
    'names no saga on One Piece’s Wano, its saga’s one arc, in %s (#2063)',
    (locale) => {
      // Wano is filed under the Wano Country Saga's own name; Enies Lobby
      // shares its saga with other arcs and keeps it (owner, #2063).
      const r = readerFor(ONE_PIECE, episode(1100), locale)
      const sagaOf = (id: string): null | string | undefined => {
        const slot = arcPage(id, r)?.detail.slot
        return slot?.open === true ? slot.record.saga : undefined
      }

      expect(sagaOf('wano')).toBeNull()
      expect(sagaOf('enies-lobby-arc')).toBe(
        locale === 'en' ? 'Water Seven Saga' : 'Saga di Water Seven',
      )
    },
  )

  it.each([
    { id: 'alabasta', name: 'Alabasta', gate: 92 },
    { id: 'skypiea', name: 'Skypiea', gate: 153 },
    { id: 'water-seven-arc', name: 'Water Seven', gate: 229 },
  ])(
    'names $id apart from the saga that holds it (#2070)',
    ({ gate, id, name }) => {
      const pageIn = (locale: Locale, point: number): unknown => {
        const page = arcPage(id, readerFor(ONE_PIECE, episode(point), locale))
        const slot = page?.detail.slot
        return slot?.open === true ?
            [slot.record.name, slot.record.saga, page?.head.title]
          : null
      }

      expect(pageIn('en', gate)).toStrictEqual([
        name,
        `${name} Saga`,
        `${name} | Arcs | One Piece | Zero Spoiler`,
      ])
      expect(pageIn('it', gate)).toStrictEqual([
        name,
        `Saga di ${name}`,
        `${name} | Saghe | One Piece | Zero Spoiler`,
      ])
      expect(pageIn('en', gate - 1)).toBeNull()
    },
  )

  it('names the index in its title, as One Piece words it (#2000)', () => {
    expect(eniesTitleIn('en')).toBe(
      'Enies Lobby | Arcs | One Piece | Zero Spoiler',
    )
    expect(eniesTitleIn('it')).toBe(
      'Enies Lobby | Saghe | One Piece | Zero Spoiler',
    )
  })

  it('names the season alone in its title, as Game of Thrones words it (#2002)', () => {
    expect(seasonTitleIn('en')).toBe(
      'Season 2 | Game of Thrones | Zero Spoiler',
    )
    expect(seasonTitleIn('it')).toBe(
      'Stagione 2 | Il Trono di Spade | Zero Spoiler',
    )
  })

  it('names the index in its title, as Hunter x Hunter words it (#2001)', () => {
    expect(heavensTitleIn('en')).toBe(
      'Heavens Arena | Arcs | Hunter x Hunter | Zero Spoiler',
    )
    expect(heavensTitleIn('it')).toBe(
      'Arena Celeste | Saghe | Hunter x Hunter | Zero Spoiler',
    )
  })

  it.each(
    LOCALES.flatMap((locale) => [
      { archive: ONE_PIECE, locale },
      { archive: HUNTER, locale },
      { archive: THRONES, locale },
    ]),
  )(
    'shares no title with a place or a ship page, in $archive.series.slug $locale (#2000)',
    ({ archive, locale }) => {
      // The last point of each unit, where every arc and place is open.
      for (const source of ['episode', 'chapter'] as const) {
        const { chapterCeiling, episodeCeiling } = archive.series
        const bookmark =
          source === 'episode' ?
            episode(episodeCeiling)
          : chapter(chapterCeiling)
        const r = readerFor(archive, bookmark, locale)
        const { places, ships } = archiveIn(archive, source)
        const placeTitles = new Set(
          [...places, ...ships].map(({ id }) => placePage(id, r)?.head.title),
        )
        const arcTitles = arcTableOf(archiveIn(archive, source)).arcs.map(
          ({ arc }) => arcPage(arc.id, r)?.head.title,
        )

        // A book reader of Game of Thrones has no season page (#2002).
        expect(arcTitles).not.toContain(undefined)
        expect(
          arcTitles.filter((title) => placeTitles.has(title)),
        ).toStrictEqual([])
      }
    },
  )

  it('is a covered page before its arc opens, its name nowhere in it', () => {
    for (const locale of LOCALES) {
      const page = arcPage(
        'enies-lobby-arc',
        readerFor(ONE_PIECE, episode(263), locale),
      )

      expect(page?.detail.slot.open).toBe(false)
      expect(JSON.stringify(page)).not.toMatch(/enies|water seven/iu)
    }
  })

  it('is not there for a reader whose medium does not tell the arc', () => {
    const r = at(HUNTER, episode(148))

    expect(arcPage('kakin-arc', r)).toBeUndefined()
    // A chapter reader has it, covered until chapter 340 (#2001).
    const before = arcPage('kakin-arc', at(HUNTER, chapter(339)))
    const opened = arcPage('kakin-arc', at(HUNTER, chapter(340)))

    expect(before?.detail.slot.open).toBe(false)
    expect(opened?.detail.slot.open).toBe(true)
  })

  it('is not found for a record that is no arc, or a season for a book reader', () => {
    const visitor = at(ONE_PIECE, null)
    const show = at(THRONES, episode(73))
    const books = at(THRONES, chapter(344))

    expect(arcPage('nami', visitor)).toBeUndefined()
    expect(arcPage('jon-snow', show)).toBeUndefined()
    expect(arcPage('season-1', books)).toBeUndefined()
  })

  it('is drawn with no bookmark at the arc’s own first appearance', () => {
    const page = arcPage(
      'enies-lobby-arc',
      pageReader(ONE_PIECE, null, { id: 'enies-lobby-arc', locale: 'en' }),
    )

    expect(page?.detail.slot.open).toBe(true)
  })

  it('lifts a covered arc by its handle, and nothing else', () => {
    const r = readerFor(ONE_PIECE, episode(100), 'en')
    const told = archiveIn(ONE_PIECE, 'episode')

    expect(peekArc(handleOf('enies-lobby-arc', told), r)?.name).toBe(
      'Enies Lobby',
    )
    expect(peekArc(handleOf('nami', told), r)).toBeUndefined()
  })
})

/** A reader at each bookmark the saga sweep reads, the demo first. */
const SWEPT: Bookmark[] = [
  null,
  episode(1),
  episode(100),
  episode(400),
  episode(1100),
  chapter(1),
  chapter(400),
  chapter(1100),
]

/**
 * What is wrong with an index's saga titles, as strings: a run of arcs of
 * more than one saga, or a title that is not its one saga's name (or not
 * left out for a saga that is only its arc). Every run holds an open arc,
 * so no saga is titled before one of its arcs opens.
 */
function titleFaults(r: Reader): string[] {
  const { byId } = arcTableOf(r.archive)
  const faults: string[] = []
  for (const { arcs, title } of arcIndex(r).sagas) {
    const runOf = arcs.map(({ id }) => byId.get(id))
    const sagas = new Set(runOf.map((paged) => paged?.saga))
    const [paged] = runOf
    if (paged === undefined || sagas.size !== 1) {
      faults.push(`${String(title)}: ${String(sagas.size)} sagas`)
      continue
    }
    const name = paged.saga.name[r.locale]
    const alone = paged.sagaArcs === 1 && name === paged.arc.name[r.locale]
    const expected = alone ? null : name
    if (title !== expected) {
      faults.push(`${String(title)} ≠ ${String(expected)}`)
    }
  }
  return faults
}

/** The readers of the sweep, for one series in one locale. */
const sweptReaders = (archive: SeriesArchive, locale: Locale): Reader[] =>
  SWEPT.map((bookmark) =>
    bookmark === null ?
      pageReader(archive, null, { locale })
    : readerFor(archive, bookmark, locale),
  )

describe('the arcs’ index', () => {
  it('opens the arcs up to the bookmark, saga by saga, and covers the rest', () => {
    // Alabasta starts at episode 92 and Jaya at 144.
    const index = arcIndex(at(ONE_PIECE, episode(100)))

    expect(openIn(index)).toStrictEqual(PAGED['one-piece']?.slice(0, 11))
    expect(index.sagas.map(({ title }) => title)).toStrictEqual([
      'East Blue Saga',
      'Alabasta Saga',
    ])
    expect(index.current).toBe('alabasta')
    expect(index.filed).toBe(33)
    expect(index.covered).toHaveLength(22)
  })

  it('says only a handle and two thresholds of a covered arc', () => {
    for (const locale of LOCALES) {
      const index = arcIndex(readerFor(ONE_PIECE, episode(100), locale))

      for (const covered of index.covered) {
        expect(Object.keys(covered).toSorted(byText)).toStrictEqual([
          'handle',
          'kind',
          'revealedAtChapter',
          'revealedAtEpisode',
        ])
      }
      // Nor names a saga none of whose arcs is open.

      expect(JSON.stringify(index)).not.toMatch(/skypiea|jaya|water seven/iu)
    }
  })

  it('opens the demo with no bookmark, and marks no arc as the reader’s', () => {
    const index = arcIndex(pageReader(ONE_PIECE, null, { locale: 'en' }))

    // The demo runs through Enies Lobby (episode 336, chapter 441).
    expect(openIn(index).at(-1)).toBe('post-enies-lobby')
    expect(index.current).toBeUndefined()
    expect(index.covered).toHaveLength(16)
  })

  it.each(LOCALES)(
    'titles a saga only once one of its arcs is open, in %s',
    (locale) => {
      for (const archive of [ONE_PIECE, HUNTER]) {
        const faults = sweptReaders(archive, locale).flatMap((r) =>
          titleFaults(r),
        )

        expect(faults).toStrictEqual([])
      }
    },
  )

  it('leaves Hunter x Hunter’s sagas untitled in Italian too', () => {
    const index = arcIndex(readerFor(HUNTER, chapter(400), 'it'))

    expect(index.sagas.map(({ title }) => title)).toStrictEqual(
      PAGED['hunter-x-hunter']?.map(() => null),
    )
  })

  it('marks the arc a chapter reader is in', () => {
    // Enies Lobby runs from chapter 375 to 430.
    const r = at(ONE_PIECE, chapter(400))

    expect(arcIndex(r).current).toBe('enies-lobby-arc')
  })

  it('names no saga apart from an arc of the same name', () => {
    const index = arcIndex(at(HUNTER, chapter(400)))

    expect(index.sagas.map(({ title }) => title)).toStrictEqual(
      PAGED['hunter-x-hunter']?.map(() => null),
    )
  })

  it('counts only the arcs the reader’s medium tells', () => {
    const anime = at(HUNTER, episode(148))
    const manga = at(HUNTER, chapter(400))

    expect(arcIndex(anime).filed).toBe(6)
    expect(arcIndex(manga).filed).toBe(7)
  })

  it('is not there for a book reader of Game of Thrones (#2002)', () => {
    const books = at(THRONES, chapter(344))
    const show = at(THRONES, episode(73))

    expect(indexOrNone(books)).toBeUndefined()
    expect(arcIndex(show).filed).toBe(8)
  })
})

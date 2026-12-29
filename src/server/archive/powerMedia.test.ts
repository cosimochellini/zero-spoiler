import { describe, expect, it } from 'vitest'

import type { Holding, PowerBody, Seat } from '~/data/features'
import type { SeriesArchive } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Gated, Source } from '~/lib/progress/spoiler'
import type { PowerPageView } from '~/lib/view/power'
import { leaksOf } from '~/test/fog'
import { bodyFaults } from '~/test/power'
import { LOADED_SERIES, loadedSeries } from '~/test/series'

import { factionBands } from './factions.server'
import { powerPage, seatsHeldBy } from './power.server'
import { readerFor } from './reader.server'

/**
 * A seat the show and the books change apart (#2505), on Game of Thrones'
 * own archive: the ranks page is the first with two media that tell a seat
 * differently (epic #2504). A holding one medium alone tells carries its
 * `source`, and a reader of the other medium never reaches it: the holder
 * before it stays, on the ranks page and on the holder's own page.
 *
 * Eddard Stark holds the seat from the start in both media. The show alone
 * hands it to Barristan Selmy at episode 25 (its chapter, the books' last,
 * only orders it); the books alone hand it to Jaime Lannister at chapter
 * 140, filed after the show's change though its episode is earlier, since
 * no reader gets both. A second seat only the books tell stands vacant.
 */

const THRONES = loadedSeries('game-of-thrones')

/** The Kingsguard's own gate, the faction record whose name the body prints. */
const BOTH: Gated = { revealedAtEpisode: 1, revealedAtChapter: 5 }
const SHOW_ONLY: Holding = {
  episode: 25,
  chapter: 344,
  source: 'episode',
  value: 'barristan-selmy',
}
const BOOKS_ONLY: Holding = {
  episode: 20,
  chapter: 140,
  source: 'chapter',
  value: 'jaime-lannister',
}

const SPLIT: Seat = {
  told: BOTH,
  title: { en: 'Fixture Seat', it: 'Seggio di prova' },
  holders: [
    { episode: 1, chapter: 5, value: 'eddard-stark' },
    SHOW_ONLY,
    BOOKS_ONLY,
  ],
}

/** A seat the books alone tell, vacant from the start. */
const BOOKS_SEAT: Seat = {
  told: { ...BOTH, source: 'chapter' },
  title: { en: 'Fixture Bench', it: 'Panca di prova' },
  holders: [{ episode: 1, chapter: 5, value: null }],
}

const BODY: PowerBody = {
  ...BOTH,
  id: 'kingsguard',
  kind: 'council',
  description: [
    {
      episode: 1,
      chapter: 5,
      value: {
        en: 'Fixture group of two media. A fixture text long enough to pass the floor on length.',
        it: 'Gruppo di prova in due media. Un testo di prova abbastanza lungo da superare il minimo.',
      },
    },
  ],
  seats: [SPLIT, BOOKS_SEAT],
}

/** Game of Thrones' archive with these bodies as its only ones. */
function withBodies(...bodies: PowerBody[]): SeriesArchive {
  return {
    ...THRONES.archive,
    features: { ...THRONES.archive.features, power: { bodies } },
  }
}

const ARCHIVE = withBodies(BODY)

/** Which archive a page is drawn from, and in which language. */
interface PageOptions {
  archive?: SeriesArchive
  locale?: Locale
}

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })
/** The ranks page at a bookmark, of `ARCHIVE` unless another is given. */
const pageOf = (
  bookmark: Bookmark,
  { archive = ARCHIVE, locale = 'en' }: PageOptions = {},
): PowerPageView => powerPage(readerFor(archive, bookmark, locale))
const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })

/** Each seat of the first body listed: holder id, `vacant` or `unknown`. */
function seatsAt(bookmark: Bookmark, archive = ARCHIVE): string[] | undefined {
  return pageOf(bookmark, { archive }).bodies[0]?.seats.map((seat) =>
    seat.state === 'held' ? seat.holder.id : seat.state,
  )
}

/** The seat titles a character's own page lists at a bookmark. */
function heldAt(id: string, bookmark: Bookmark): string[] {
  const r = readerFor(ARCHIVE, bookmark, 'en')
  const character = r.archive.getCharacter(id)

  return character === undefined ?
      []
    : seatsHeldBy(character, r).map(({ title }) => title)
}

/** Whether the Kingsguard's faction page links the ranks page (#2032). */
function ranksAt(
  bookmark: Bookmark,
  archive: SeriesArchive,
): boolean | undefined {
  return factionBands('kingsguard', readerFor(archive, bookmark, 'en'))?.ranks
}

describe('a seat the show and the books change apart', () => {
  it('is sound, though the show’s change is filed before an earlier one of the books', () => {
    expect(bodyFaults([BODY], ARCHIVE)).toStrictEqual([])
  })

  it('hands a show reader the show’s holder at its episode, and never the books’', () => {
    expect(seatsAt(episode(SHOW_ONLY.episode - 1))).toStrictEqual([
      'eddard-stark',
    ])
    expect(seatsAt(episode(SHOW_ONLY.episode))).toStrictEqual([
      'barristan-selmy',
    ])
    // Past the books' change in episodes: it never happened for the show.
    for (const at of [BOOKS_ONLY.episode, 60, 73]) {
      expect(seatsAt(episode(at)), String(at)).not.toContain('jaime-lannister')
    }
  })

  it('hands a book reader the books’ holder at its chapter, and never the show’s', () => {
    expect(seatsAt(chapter(BOOKS_ONLY.chapter - 1))).toStrictEqual([
      'eddard-stark',
      'vacant',
    ])
    expect(seatsAt(chapter(BOOKS_ONLY.chapter))).toStrictEqual([
      'jaime-lannister',
      'vacant',
    ])
    // At the show's change in chapters, the books' last.
    expect(seatsAt(chapter(SHOW_ONLY.chapter))).toStrictEqual([
      'jaime-lannister',
      'vacant',
    ])
  })

  it('names each holder on their own page in their medium alone', () => {
    expect(heldAt('barristan-selmy', episode(SHOW_ONLY.episode))).toStrictEqual(
      ['Fixture Seat'],
    )
    expect(heldAt('barristan-selmy', chapter(SHOW_ONLY.chapter))).toStrictEqual(
      [],
    )
    expect(
      heldAt('jaime-lannister', chapter(BOOKS_ONLY.chapter)),
    ).toStrictEqual(['Fixture Seat'])
    expect(heldAt('jaime-lannister', episode(73))).toStrictEqual([])
    expect(heldAt('eddard-stark', episode(SHOW_ONLY.episode))).toStrictEqual([])
    expect(heldAt('eddard-stark', chapter(BOOKS_ONLY.chapter))).toStrictEqual(
      [],
    )
  })

  it('leaks nothing on either side of each change, in either medium', () => {
    const leaks = leaksOf(THRONES, LOADED_SERIES)
    const points = [
      null,
      ...[1, 4, 5, BOOKS_ONLY.chapter - 1, BOOKS_ONLY.chapter, 344].map((at) =>
        chapter(at),
      ),
      ...[1, BOOKS_ONLY.episode, SHOW_ONLY.episode - 1, SHOW_ONLY.episode].map(
        (at) => episode(at),
      ),
    ]

    for (const bookmark of points) {
      for (const locale of LOCALES) {
        expect(
          leaks(pageOf(bookmark, { locale }), bookmark),
          JSON.stringify(bookmark),
        ).toStrictEqual([])
      }
    }
  })

  it('still holds each medium’s own holders in order', () => {
    const [eddard = SHOW_ONLY] = SPLIT.holders
    const seat = (...holders: Holding[]): PowerBody => ({
      ...BODY,
      seats: [{ ...SPLIT, holders }],
    })

    expect(
      bodyFaults(
        [seat(eddard, SHOW_ONLY, { ...SHOW_ONLY, episode: 24, value: null })],
        ARCHIVE,
      ),
    ).toStrictEqual(['kingsguard seat 0 holders are out of order'])
    expect(
      bodyFaults(
        [
          seat(eddard, BOOKS_ONLY, {
            ...BOOKS_ONLY,
            chapter: 139,
            value: null,
          }),
        ],
        ARCHIVE,
      ),
    ).toStrictEqual(['kingsguard seat 0 holders are out of order'])
    // A change both media tell after a books-only one comes after it in the
    // books, and after the change before that in the show.
    expect(
      bodyFaults(
        [seat(eddard, BOOKS_ONLY, { episode: 21, chapter: 139, value: null })],
        ARCHIVE,
      ),
    ).toStrictEqual(['kingsguard seat 0 holders are out of order'])
    // The show's changes past the books share the books' last chapter.
    expect(
      bodyFaults(
        [seat(eddard, SHOW_ONLY, { ...SHOW_ONLY, episode: 26, value: null })],
        ARCHIVE,
      ),
    ).toStrictEqual([])
  })
})

/**
 * Each medium, with a bookmark of its reader and one of the other's, and the
 * holding of the split seat that this medium alone tells.
 */
const MEDIA = [
  {
    source: 'episode',
    own: (at: number): Bookmark => episode(at),
    other: (at: number): Bookmark => chapter(at),
    holding: SHOW_ONLY,
    at: SHOW_ONLY.episode,
    otherHolding: BOOKS_ONLY,
  },
  {
    source: 'chapter',
    own: (at: number): Bookmark => chapter(at),
    other: (at: number): Bookmark => episode(at),
    holding: BOOKS_ONLY,
    at: BOOKS_ONLY.chapter,
    otherHolding: SHOW_ONLY,
  },
] as const

/** The counts at which a reader of the other medium is asked. */
const OTHER_COUNTS = [1, 5, 25, 60, 140, 344]

/** A body both media tell, with a seat this medium alone tells, vacant. */
function withLoneSeat(source: Source): SeriesArchive {
  const [eddard = SHOW_ONLY] = SPLIT.holders

  return withBodies({
    ...BODY,
    seats: [
      { ...SPLIT, holders: [eddard] },
      { ...BOOKS_SEAT, told: { ...BOTH, source } },
    ],
  })
}

/** A body this medium alone tells, its seat changed by this medium's holding. */
function loneBody(source: Source, holding: Holding): PowerBody {
  const [eddard = holding] = SPLIT.holders

  return { ...BODY, source, seats: [{ ...SPLIT, holders: [eddard, holding] }] }
}

describe.each(MEDIA)(
  'a seat the $source alone tells',
  ({ source, own, other }) => {
    const archive = withLoneSeat(source)

    it('is counted for its own medium’s reader', () => {
      expect(seatsAt(own(5), archive)).toStrictEqual(['eddard-stark', 'vacant'])
    })

    it('never reaches the other medium’s reader, not even its count', () => {
      // From the gate both seats share: the other reader meets the body then.
      for (const at of OTHER_COUNTS.slice(1)) {
        for (const locale of LOCALES) {
          const served = JSON.stringify(pageOf(other(at), { archive, locale }))

          expect(served, String(at)).not.toContain(BOOKS_SEAT.title[locale])
          expect(served, String(at)).not.toContain('vacant')
        }
      }
    })
  },
)

describe.each(MEDIA)(
  'a body the $source alone tells',
  ({ source, own, other, holding, at, otherHolding }) => {
    const archive = withBodies(loneBody(source, holding))

    it('is listed for its own medium’s reader, with its holder', () => {
      expect(seatsAt(own(at), archive)).toStrictEqual([holding.value])
    })

    it('is no body at all for the other medium’s reader, not even a fogged one', () => {
      for (const count of OTHER_COUNTS) {
        expect(pageOf(other(count), { archive }), String(count)).toStrictEqual({
          bodies: [],
        })
      }
    })

    // The faction page links the body's section only where the ranks page
    // lists it (#2032): for this medium's reader, never the other's.
    it('links the faction page to the ranks for its own medium’s reader alone', () => {
      expect(ranksAt(own(at), archive)).toBe(true)
      for (const count of OTHER_COUNTS) {
        expect(ranksAt(other(count), archive), String(count)).toBeUndefined()
      }
    })

    it('may not seat a holding only the other medium tells', () => {
      const mixed = withBodies(loneBody(source, otherHolding))

      expect(() => pageOf(own(1), { archive: mixed })).toThrow(
        'two different sources',
      )
    })
  },
)

describe('a body both media tell', () => {
  it('links the faction page to the ranks for either medium’s reader', () => {
    expect(ranksAt(episode(SHOW_ONLY.episode), ARCHIVE)).toBe(true)
    expect(ranksAt(chapter(100), ARCHIVE)).toBe(true)
  })
})

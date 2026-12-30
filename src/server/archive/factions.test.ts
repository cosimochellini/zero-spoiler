import { describe, expect, it } from 'vitest'

import type { Entity, SeriesArchive } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Source } from '~/lib/progress/spoiler'
import type { CharacterView, CoveredRecord } from '~/lib/view/records'
import {
  FACTION_ARCHIVE as ARCHIVE,
  chapterOf,
  FACTION_LOADED,
  FAMILY,
  TROUPE,
} from '~/test/factions'
import { leaksOf } from '~/test/fog'
import { LOADED_SERIES } from '~/test/series'
import { drawnFor, heldTo } from '~/test/visitor'

import {
  factionBands,
  factionIndex,
  factionMembers,
  factionPage,
} from './factions.server'
import { entityForHandle, handleOf } from './handle.server'
import { characterPage, drawingsFor } from './pages.server'
import { type Payload, payloadsFor } from './payloads.server'
import { peekRecord } from './peek.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * The factions' index, a faction's page and members and a character's links to
 * their factions (#2005), against pins, on the fixture (`~/test/factions`).
 * Hunter x Hunter's own are pinned in `./hunterFactions.test`.
 */

const UNITS: Source[] = ['episode', 'chapter']

/** The reader at the point an episode tells, in either medium. */
function readerAt(
  unit: Source,
  episode: number,
  archive: SeriesArchive = ARCHIVE,
): Reader {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: chapterOf(episode) }
    : { mode: 'episode', episode }
  return readerFor(archive, bookmark, 'en')
}

/** The ids behind the handles of covered records. */
function liftedIds(
  covered: CoveredRecord[],
  r: Reader,
): (string | undefined)[] {
  return covered.map(({ handle }) => entityForHandle(handle, r.archive)?.id)
}

const leaksIn = leaksOf(FACTION_LOADED)

type Standing = 'absent' | 'covered' | 'current' | 'former'
type Pins = [from: number, standing: Standing][]

/** Where each character stands in the troupe, from its gate (10) on. */
const PINS: Record<string, Pins> = {
  bystander: [[10, 'absent']],
  joiner: [
    [10, 'absent'],
    [20, 'current'],
  ],
  leaver: [
    [10, 'current'],
    [25, 'former'],
  ],
  captain: [
    [10, 'current'],
    [30, 'former'],
  ],
  deputy: [[10, 'current']],
  fallen: [
    [10, 'covered'],
    [12, 'current'],
    [28, 'former'],
  ],
  returned: [
    [10, 'covered'],
    [12, 'current'],
    [28, 'former'],
    [50, 'current'],
  ],
  lost: [
    [10, 'covered'],
    [12, 'current'],
  ],
  reader: [[10, 'absent']],
  mole: [
    [10, 'absent'],
    [45, 'current'],
  ],
  heir: [
    [10, 'covered'],
    [33, 'current'],
    [60, 'former'],
  ],
  usurper: [
    [10, 'absent'],
    [38, 'current'],
    [60, 'former'],
  ],
  recruit: [
    [10, 'covered'],
    [35, 'current'],
  ],
  split: [
    [10, 'covered'],
    [36, 'current'],
  ],
  twist: [
    [10, 'absent'],
    [41, 'current'],
  ],
  exile: [[10, 'absent']],
  elder: [
    [10, 'absent'],
    [46, 'former'],
  ],
  legend: [[10, 'absent']],
  veteran: [
    [10, 'absent'],
    [47, 'former'],
    [51, 'current'],
    [55, 'former'],
  ],
}

/** Those the manga tells otherwise. */
const MANGA_PINS: Record<string, Pins> = {
  reader: [
    [10, 'absent'],
    [22, 'current'],
  ],
  split: [
    [10, 'absent'],
    [38, 'current'],
  ],
  twist: [
    [10, 'covered'],
    [36, 'current'],
  ],
  exile: [
    [10, 'covered'],
    [37, 'current'],
  ],
  legend: [
    [10, 'absent'],
    [46, 'former'],
  ],
}

/** Every point from the troupe's gate to one past the last pin. */
const POINTS = Array.from({ length: 52 }, (_, at) => at + 10)

/** The pinned ids of one standing, in the order the characters are met. */
function pinned(unit: Source, point: number, wanted: Standing): string[] {
  const pins = unit === 'chapter' ? { ...PINS, ...MANGA_PINS } : PINS
  return Object.entries(pins)
    .filter(
      ([, steps]) => steps.findLast(([from]) => from <= point)?.[1] === wanted,
    )
    .map(([id]) => id)
}

/** This archive with the troupe a faction one medium alone tells. */
function troupeToldIn(
  source: Source,
  archive: SeriesArchive = ARCHIVE,
): SeriesArchive {
  const troupe: Entity = { ...TROUPE, source }
  return {
    ...archive,
    entities: archive.entities.map((entity) =>
      entity.id === troupe.id ? troupe : entity,
    ),
    getEntity: (id) => (id === troupe.id ? troupe : archive.getEntity(id)),
  }
}

/** Whether the one told to have left is a current member, and a former one. */
function veteranIn(r: Reader): [current: boolean, former: boolean] {
  const { current, former } = factionMembers(TROUPE, r)
  return [
    current.some(({ id }) => id === 'veteran'),
    former.some(({ id }) => id === 'veteran'),
  ]
}

describe('the members of a faction', () => {
  it('pins every character of the fixture', () => {
    expect(ARCHIVE.characters.map(({ id }) => id)).toStrictEqual(
      Object.keys(PINS),
    )
  })

  it.each(UNITS)('stand where each point tells them (%s)', (unit) => {
    for (const point of POINTS) {
      const r = readerAt(unit, point)
      const { covered, current, former } = factionMembers(TROUPE, r)

      expect(
        {
          covered: liftedIds(covered, r),
          current: current.map(({ id }) => id),
          former: former.map(({ id }) => id),
        },
        `${unit} of ${String(point)}`,
      ).toStrictEqual({
        covered: pinned(unit, point, 'covered'),
        current: pinned(unit, point, 'current'),
        former: pinned(unit, point, 'former'),
      })
    }
  })

  it.each(UNITS)(
    'are current again by a seat alone, for one told to have left (%s)',
    (unit) => {
      const seated = withOneSeat('veteran', 49)
      const standing = [48, 49, 55].map((episode) =>
        veteranIn(readerAt(unit, episode, seated)),
      )

      expect(standing).toStrictEqual([
        [false, true],
        [true, false],
        // The tag of 51 ends here; the seat does not.
        [true, false],
      ])
    },
  )

  it.each(UNITS)('name no character not reached yet (%s)', (unit) => {
    for (const point of POINTS) {
      const r = readerAt(unit, point)

      expect(
        leaksIn(factionMembers(TROUPE, r), r.bookmark),
        String(point),
      ).toStrictEqual([])
    }
  })

  it('cover, with no bookmark, only who is a member from the start in both media', () => {
    const r = pageReader(ARCHIVE, null, { id: TROUPE.id, locale: 'en' })
    const { covered, current } = factionMembers(TROUPE, r)

    expect(current.map(({ id }) => id)).toStrictEqual([
      'leaver',
      'captain',
      'deputy',
    ])
    expect(liftedIds(covered, r)).toStrictEqual([
      'fallen',
      'returned',
      'lost',
      'heir',
      'recruit',
    ])
  })

  it.each(UNITS)(
    'cover, on the page of a faction told in one medium, whom its own reader sees covered (%s)',
    (source) => {
      const archive = troupeToldIn(source)
      const page = { id: TROUPE.id, locale: 'en' } as const
      const { bookmark } = readerAt(source, 10)

      for (const r of [
        pageReader(archive, bookmark, page),
        pageReader(archive, null, page),
      ]) {
        const { covered, current } = factionMembers({ ...TROUPE, source }, r)

        expect(liftedIds(covered, r)).toStrictEqual(
          pinned(source, 10, 'covered'),
        )
        expect(current.map(({ id }) => id)).toStrictEqual(
          pinned(source, 10, 'current'),
        )
      }
    },
  )

  it('are none for a faction nobody is tagged with', () => {
    expect(factionMembers(FAMILY, readerAt('episode', 60))).toStrictEqual({
      covered: [],
      current: [],
      former: [],
    })
  })
})

/** The fixture with the family opening here, and its recruit in both groups. */
function recruitedBy(factions: string[], family: number): SeriesArchive {
  const moved: Entity = {
    ...FAMILY,
    revealedAtChapter: chapterOf(family),
    revealedAtEpisode: family,
  }
  return {
    ...ARCHIVE,
    dossierOf: (entity) => {
      const dossier = ARCHIVE.dossierOf(entity)
      return dossier === undefined || entity.id !== 'recruit' ?
          dossier
        : {
            ...dossier,
            affiliation: dossier.affiliation.map((entry) => ({
              ...entry,
              factions,
            })),
          }
    },
    entities: ARCHIVE.entities.map((entity) =>
      entity.id === moved.id ? moved : entity,
    ),
    getEntity: (id) => (id === moved.id ? moved : ARCHIVE.getEntity(id)),
  }
}

const factionsOf = ({ entities }: SeriesArchive): Entity[] =>
  entities.filter(({ kind }) => kind === 'faction')

/**
 * The factions that cover each character for one reader: the id behind each
 * tile's handle, and the factions it is under. Their members and not their
 * pages, which send no covered one alone (#2008).
 */
function pagesCovering(
  archive: SeriesArchive,
  bookmark: Bookmark,
): Map<string | undefined, string[]> {
  const pages = new Map<string | undefined, string[]>()
  for (const { id } of factionsOf(archive)) {
    const r = pageReader(archive, bookmark, { id, locale: 'en' })
    const faction = r.archive.getEntity(id)
    const covered =
      faction !== undefined && r.sees(faction) ?
        factionMembers(faction, r).covered
      : []
    for (const held of liftedIds(covered, r)) {
      pages.set(held, [...(pages.get(held) ?? []), id])
    }
  }
  return pages
}

/** One medium of the series' own sweep, and the count that opens each faction. */
function factionPoints(archive: SeriesArchive, medium: string): Bookmark[] {
  const gates = factionsOf(archive).flatMap((faction): Bookmark[] => [
    { mode: 'episode', episode: faction.revealedAtEpisode },
    { mode: 'chapter', chapter: faction.revealedAtChapter },
  ])
  const points = [...archive.bookmarks, ...gates].filter(
    (bookmark) => (bookmark?.mode ?? 'none') === medium,
  )
  // A faction often opens where the sweep already stops: read it once.
  const byPoint = new Map(
    points.map((bookmark) => [JSON.stringify(bookmark), bookmark]),
  )
  return [...byPoint].map(([, bookmark]) => bookmark)
}

/** One reader's point, and who each page covers there. */
interface Covering {
  bookmark: Bookmark
  pages: ReturnType<typeof pagesCovering>
}

/** Every page that ever covers each character, over these points. */
function homesAcross(
  coverings: Covering[],
): Map<string | undefined, Set<string>> {
  const homes = new Map<string | undefined, Set<string>>()
  for (const { pages: covering } of coverings) {
    for (const [id, pages] of covering) {
      const known = homes.get(id) ?? new Set<string>()
      homes.set(id, known)
      for (const page of pages) {
        known.add(page)
      }
    }
  }
  return homes
}

/** Where a page is open and somebody it covers at another point is not on it. */
function gapsIn(archive: SeriesArchive, coverings: Covering[]): string[] {
  const homes = homesAcross(coverings)
  const gaps: string[] = []
  for (const { bookmark, pages: covering } of coverings) {
    const { archive: told, sees } = readerFor(archive, bookmark, 'en')
    const isOpen = (id = ''): boolean => {
      const entity = told.getEntity(id)
      return entity !== undefined && sees(entity)
    }
    for (const [id, [page]] of homes) {
      if (!covering.has(id) && isOpen(page) && !isOpen(id)) {
        gaps.push(`${String(id)} on ${String(page)}`)
      }
    }
  }
  return gaps
}

describe('the fog of every series’ factions', () => {
  // The same handle and threshold on two pages would tell that one character,
  // still under fog, is in both; so would a tile that moves from one to the
  // other, or leaves, as another faction opens.
  it.each(
    LOADED_SERIES.flatMap(({ archive, slug }) =>
      [...UNITS, 'none'].map((medium) => ({
        archive,
        medium,
        points: factionPoints(archive, medium),
        slug,
      })),
    ),
  )(
    'covers each character of $slug on one page, and never moves them ($medium)',
    ({ archive, points }) => {
      // The slow part, so read once for both checks.
      const coverings = points.map((bookmark) => ({
        bookmark,
        pages: pagesCovering(archive, bookmark),
      }))
      const moved = [...homesAcross(coverings)]
        .filter(([, pages]) => pages.size > 1)
        .map(([id, pages]) => [id, ...pages])

      expect(moved).toStrictEqual([])
      expect(gapsIn(archive, coverings)).toStrictEqual([])
    },
  )

  it.each([
    { family: 10, tags: [TROUPE.id, FAMILY.id], covered: TROUPE.id },
    { family: 10, tags: [FAMILY.id, TROUPE.id], covered: FAMILY.id },
    { family: 11, tags: [TROUPE.id, FAMILY.id], covered: FAMILY.id },
    // The family opens after the recruit is met, at 35.
    { family: 40, tags: [TROUPE.id, FAMILY.id], covered: undefined },
  ])(
    'covers a member of $tags on $covered alone, the family opening at $family',
    ({ covered, family, tags }) => {
      const archive = recruitedBy(tags, family)

      for (const unit of UNITS) {
        const bookmark = readerAt(unit, 34).bookmark

        expect(pagesCovering(archive, bookmark).get('recruit')).toStrictEqual(
          covered === undefined ? undefined : [covered],
        )
      }
    },
  )
})

describe('the factions’ index', () => {
  it.each(UNITS)('opens each faction at its own gate (%s)', (unit) => {
    const opened = (point: number): string[] =>
      factionIndex(readerAt(unit, point)).open.map(({ id }) => id)

    expect(opened(9)).toStrictEqual([])
    expect(opened(10)).toStrictEqual(['phantom-troupe'])
    expect(opened(39)).toStrictEqual(['phantom-troupe'])
    expect(opened(40)).toStrictEqual(['phantom-troupe', 'zoldyck-family'])
    expect(factionIndex(readerAt(unit, 9))).toMatchObject({ filed: 2 })
    expect(factionIndex(readerAt(unit, 9)).covered).toHaveLength(2)
  })

  it.each(LOCALES)('says nothing of a covered faction (%s)', (locale) => {
    const r = readerFor(ARCHIVE, { mode: 'episode', episode: 39 }, locale)
    const index = factionIndex(r)
    const sent = JSON.stringify(index)

    expect(index.covered).toStrictEqual([
      {
        handle: handleOf(FAMILY.id, r.archive),
        kind: 'faction',
        revealedAtChapter: 80,
        revealedAtEpisode: 40,
      },
    ])
    expect(sent).toContain(TROUPE.name[locale])
    expect(sent).not.toContain(FAMILY.id)
    expect(sent).not.toContain(FAMILY.name[locale])
  })

  it('covers a faction under a handle that lifts it', () => {
    const r = readerAt('episode', 9)
    const handles = factionIndex(r).covered.map(({ handle }) => handle)

    expect(handles.map((handle) => peekRecord(handle, r)?.id)).toStrictEqual([
      TROUPE.id,
      FAMILY.id,
    ])
  })
})

/** The fixture with a demo that ends at this episode, and the chapter of it. */
function withDemo(episode: number): SeriesArchive {
  return {
    ...ARCHIVE,
    series: {
      ...ARCHIVE.series,
      demoLastEpisode: episode,
      demoLastChapter: chapterOf(episode),
    },
  }
}

/** The reader a page of this faction, or its bands, is drawn for. */
const visitorTo = (archive: SeriesArchive, id?: string): Reader =>
  pageReader(archive, null, { locale: 'en', ...(id !== undefined && { id }) })

describe('a faction’s page', () => {
  it.each(UNITS)('opens at the faction’s own gate (%s)', (unit) => {
    expect(factionPage(FAMILY.id, readerAt(unit, 40))).toStrictEqual({
      detail: {
        slot: {
          open: true,
          record: {
            id: FAMILY.id,
            kind: 'faction',
            name: 'Zoldyck family',
            revealedAtChapter: 80,
            revealedAtEpisode: 40,
            summary: 'Filed for the tests.',
            visual: { strokes: ARCHIVE.drawings[FAMILY.id], tint: 'green' },
          },
        },
      },
      head: {
        description: 'Filed for the tests.',
        image: {
          alt: 'Zoldyck family',
          card: `/og/${ARCHIVE.series.slug}/en/${FAMILY.id}.png`,
          square: `/og/${ARCHIVE.series.slug}/${FAMILY.id}.png`,
        },
        title: 'Zoldyck family | Factions | Hunter x Hunter | Zero Spoiler',
      },
    })
  })

  it('says under fog only where it opens, and sends no bands', () => {
    const r = readerAt('episode', 39)

    expect(factionPage(FAMILY.id, r)).toStrictEqual({
      detail: {
        slot: {
          covered: {
            handle: handleOf(FAMILY.id, r.archive),
            kind: 'faction',
            revealedAtChapter: 80,
            revealedAtEpisode: 40,
          },
          open: false,
        },
      },
      head: {
        description:
          'A Hunter x Hunter faction first named in episode 40. Set your bookmark to read this page.',
        title: 'A faction under fog | Hunter x Hunter | Zero Spoiler',
      },
    })
    expect(factionBands(FAMILY.id, r)).toBeUndefined()
  })

  it.each(['captain', 'test-arc', 'no-such-record'])('is none for %s', (id) => {
    const r = readerAt('episode', 60)

    expect(factionPage(id, r)).toBeUndefined()
    expect(factionBands(id, r)).toBeUndefined()
  })

  it('stands, with no bookmark, at the first appearance, its bands at the demo’s end', () => {
    // The demo ends at episode 26 and chapter 43: 'joiner' is in from 20, and
    // no reader of the chapter has seen 'leaver' leave (chapter 50).
    const page = factionPage(TROUPE.id, visitorTo(ARCHIVE, TROUPE.id))
    const bands = factionBands(TROUPE.id, visitorTo(ARCHIVE))

    expect(page?.detail.slot.open).toBe(true)
    expect(bands).toMatchObject({ demo: true, former: [], ranks: true })
    expect(bands?.current.map(({ id }) => id)).toStrictEqual([
      'joiner',
      'leaver',
      'captain',
      'deputy',
      'fallen',
      'returned',
      'lost',
    ])
  })

  it('stands, past the demo, at the first appearance, bands and all', () => {
    const archive = withDemo(9)
    const r = visitorTo(archive, TROUPE.id)
    const bands = factionBands(TROUPE.id, r)

    expect(factionPage(TROUPE.id, r)?.detail.slot.open).toBe(true)
    expect(bands?.current.map(({ id }) => id)).toStrictEqual([
      'leaver',
      'captain',
      'deputy',
    ])
    expect(bands).not.toHaveProperty('demo')
    // The ranks page stands at the demo's end, where the body is not open.
    expect(bands).not.toHaveProperty('ranks')
  })

  it('has no member, no fog and no way to the ranks for a faction with none', () => {
    expect(factionBands(FAMILY.id, readerAt('episode', 60))).toStrictEqual({
      covered: [],
      current: [],
      former: [],
    })
  })

  // One threshold under a faction's name dates its next member (#2008).
  it.each(UNITS)(
    'sends two covered members or more, and never one, whoever else is listed (%s)',
    (unit) => {
      const sentWith = (members: Record<string, number>): unknown => {
        const r = readerAt(unit, 42, familyOf(members))
        const bands = factionBands(FAMILY.id, r)
        return {
          covered: liftedIds(bands?.covered ?? [], r),
          current: bands?.current.map(({ id }) => id),
        }
      }

      expect(sentWith({ joiner: 45, leaver: 46 })).toStrictEqual({
        covered: ['joiner', 'leaver'],
        current: [],
      })
      expect(sentWith({ joiner: 41, leaver: 46, captain: 47 })).toStrictEqual({
        covered: ['leaver', 'captain'],
        current: ['joiner'],
      })
      expect(sentWith({ joiner: 41, leaver: 46 })).toStrictEqual({
        covered: [],
        current: ['joiner'],
      })
      expect(sentWith({ joiner: 45 })).toStrictEqual({
        covered: [],
        current: [],
      })
    },
  )

  it.each(UNITS)(
    'links the ranks page once it lists the faction (%s)',
    (unit) => {
      const archive = withOneSeat('heir', 10)
      const ranksAt = (point: number): boolean | undefined =>
        factionBands(
          TROUPE.id,
          readerFor(archive, readerAt(unit, point).bookmark, 'en'),
        )?.ranks

      expect(ranksAt(32)).toBeUndefined()
      expect(ranksAt(33)).toBe(true)
      // The body ends at 60: its section stays on the ranks page.
      expect(ranksAt(60)).toBe(true)
    },
  )

  // A series with no ranks page (`features.power` off): a body would link
  // nowhere.
  it.each(UNITS)(
    'links no ranks page in a series that has none (%s)',
    (unit) => {
      const archive = withOneSeat('heir', 10)
      const { series } = archive
      const unranked = {
        ...archive,
        series: { ...series, features: { ...series.features, power: false } },
      }

      const { bookmark } = readerAt(unit, 33)

      expect(
        factionBands(TROUPE.id, readerFor(unranked, bookmark, 'en'))?.ranks,
      ).toBeUndefined()
    },
  )

  // With no bookmark and a demo that ends at 45, `loadDrawings` stands where
  // the bands do, at the demo's end.
  it.each([
    { reader: 'a bookmark', r: readerAt('episode', 45) },
    { reader: 'no bookmark, in the demo', r: visitorTo(withDemo(45)) },
  ])(
    'leaves the drawings past the first few to a call that answers them: $reader',
    ({ r }) => {
      const bands = factionBands(TROUPE.id, r)

      expect(leftOf(bands?.current)).toStrictEqual({
        first: 8,
        left: ['twist'],
      })
      expect(leftOf(bands?.former)).toStrictEqual({
        first: 3,
        left: ['returned'],
      })
      expect(drawingsFor(['returned', 'twist'], r)).toStrictEqual({
        returned: ARCHIVE.drawings['returned'],
        twist: ARCHIVE.drawings['twist'],
      })
    },
  )

  // Past the demo that call would answer nothing (#2385).
  it('carries every drawing with no bookmark past the demo', () => {
    const archive = crowded(withDemo(9))
    const bands = factionBands(TROUPE.id, visitorTo(archive, TROUPE.id))

    expect(bands?.current.map(({ id }) => id)).toStrictEqual(
      charactersIn('episode'),
    )
    expect(leftOf(bands?.current).left).toStrictEqual([])
  })

  it('is drawn, for a faction the manga alone tells, at its own chapter with no bookmark', () => {
    // The demo ends past the faction's chapter, and the troupe has a body.
    const archive = crowded(troupeToldIn('chapter', withDemo(45)))
    const asked = (name: string, bookmark: Bookmark): unknown =>
      payloadsFor(archive)
        .find((payload) => payload.name === name)
        ?.run(bookmark, 'en', TROUPE.id)

    expect(asked('loadFaction', null)).toMatchObject({
      detail: { slot: { open: true }, unit: 'chapter' },
    })
    // Neither `demo` nor `ranks`, and no drawing left behind.
    expect(asked('loadFactionBands', null)).toStrictEqual({
      covered: [],
      current: charactersIn('chapter').map((id): unknown =>
        expect.objectContaining({
          id,
          visual: { strokes: ARCHIVE.drawings[id], tint: 'green' },
        }),
      ),
      former: [],
    })

    const viewer: Bookmark = { mode: 'episode', episode: 60 }
    expect(asked('loadFaction', viewer)).toBeNull()
    expect(asked('loadFactionBands', viewer)).toBeNull()
  })
})

/** Every character this medium's reader has. */
const charactersIn = (source: Source): string[] =>
  ARCHIVE.characters
    .filter((entity) => (entity.source ?? source) === source)
    .map(({ id }) => id)

/** The fixture with only these characters, in the family from their gates. */
function familyOf(members: Record<string, number>): SeriesArchive {
  return {
    ...ARCHIVE,
    characters: ARCHIVE.characters.flatMap((entity) => {
      const at = members[entity.id]
      return at === undefined ?
          []
        : { ...entity, revealedAtChapter: chapterOf(at), revealedAtEpisode: at }
    }),
    dossierOf: ({ id }) => {
      const at = members[id] ?? 0
      return {
        affiliation: [
          {
            chapter: chapterOf(at),
            episode: at,
            factions: [FAMILY.id],
            value: { en: 'A line.', it: 'Una riga.' },
          },
        ],
        log: { en: 'A log.', it: 'Un diario.' },
        role: { en: 'Fighter', it: 'Combattente' },
      }
    },
  }
}

/** An archive whose characters are all met at 10, all in the troupe. */
function crowded(archive: SeriesArchive): SeriesArchive {
  return {
    ...archive,
    characters: archive.characters.map((entity) => ({
      ...entity,
      revealedAtChapter: 20,
      revealedAtEpisode: 10,
    })),
    dossierOf: () => ({
      affiliation: [
        {
          chapter: 20,
          episode: 10,
          factions: [TROUPE.id],
          value: { en: 'A line.', it: 'Una riga.' },
        },
      ],
      log: { en: 'A log.', it: 'Un diario.' },
      role: { en: 'Fighter', it: 'Combattente' },
    }),
  }
}

/** The fixture with one seat in all, told at 10, and who holds it from when. */
function withOneSeat(value: string, episode: number): SeriesArchive {
  const body = ARCHIVE.features.power?.bodies[0]
  const told = body?.seats[0]?.told
  if (body === undefined || told === undefined) {
    throw new Error('The fixture files no body')
  }
  return {
    ...ARCHIVE,
    features: {
      ...ARCHIVE.features,
      power: {
        bodies: [
          {
            ...body,
            seats: [
              {
                told,
                title: { en: 'Test Head', it: 'Capo di prova' },
                holders: [{ chapter: chapterOf(episode), episode, value }],
              },
            ],
          },
        ],
      },
    },
  }
}

interface LeftOfResult {
  first: number
  left: string[]
}

/** How many tiles of a band carry their drawing, and which leave it behind. */
function leftOf(list: CharacterView[] = []): LeftOfResult {
  const left = list.flatMap(({ id, visual }) =>
    visual.deferred === true ? id : [],
  )
  return { first: list.length - left.length, left }
}

/** A character's factions and seats, as their page's facts say them. */
function factsAt(
  id: string,
  episode: number,
  archive: SeriesArchive = ARCHIVE,
): unknown {
  const facts = characterPage(
    id,
    readerFor(archive, { mode: 'episode', episode }, 'en'),
  )?.detail.facts
  return { factions: facts?.factions, seats: facts?.seats }
}

const TROUPE_LINK = { id: 'phantom-troupe', name: 'Phantom Troupe' }
const HEAD = { id: 'phantom-troupe', title: 'Test Head' }

/** The fixture with 'heir' tagged with both factions from 33 on. */
const DOUBLE: SeriesArchive = {
  ...ARCHIVE,
  dossierOf: (entity) => {
    const dossier = ARCHIVE.dossierOf(entity)
    return dossier === undefined || entity.id !== 'heir' ?
        dossier
      : {
          ...dossier,
          affiliation: [
            {
              chapter: 66,
              episode: 33,
              factions: ['phantom-troupe', 'zoldyck-family'],
              value: { en: 'A line.', it: 'Una riga.' },
            },
          ],
        }
  },
}

describe('a character’s links to their factions', () => {
  it.each([
    { id: 'joiner', at: 19, factions: undefined },
    { id: 'joiner', at: 20, factions: [TROUPE_LINK] },
    { id: 'leaver', at: 24, factions: [TROUPE_LINK] },
    { id: 'leaver', at: 25, factions: undefined },
    { id: 'fallen', at: 27, factions: [TROUPE_LINK] },
    { id: 'fallen', at: 28, factions: undefined },
  ])('are the ones $id is in at episode $at', ({ id, at, factions }) => {
    expect(factsAt(id, at)).toStrictEqual({ factions, seats: undefined })
  })

  it('leave a seat to name its body only beside more factions than one', () => {
    // By seat alone: the faction's row says the name, the seat its title.
    expect(factsAt('captain', 10)).toStrictEqual({
      factions: [TROUPE_LINK],
      seats: [HEAD],
    })
    // The Zoldyck family opens at 40.
    expect(factsAt('heir', 39, DOUBLE)).toStrictEqual({
      factions: [TROUPE_LINK],
      seats: [HEAD],
    })
    expect(factsAt('heir', 40, DOUBLE)).toStrictEqual({
      factions: [TROUPE_LINK, { id: 'zoldyck-family', name: 'Zoldyck family' }],
      seats: [{ ...HEAD, body: 'Phantom Troupe' }],
    })
  })

  it('are none in a series that has not opened the pages', () => {
    const { features } = ARCHIVE.series
    const shut = {
      ...ARCHIVE,
      series: {
        ...ARCHIVE.series,
        features: { ...features, factionPages: false },
      },
    }

    expect(factsAt('captain', 10, shut)).toStrictEqual({
      factions: undefined,
      seats: [{ ...HEAD, body: 'Phantom Troupe' }],
    })
  })
})

/** The payloads that name a faction, a member or a seat of the fixture. */
const SWEPT = new Set([
  'liftFaction',
  'liftRecord',
  'loadCharacter',
  'loadDrawings',
  'loadFaction',
  'loadFactionBands',
  'loadFactions',
  'loadPower',
])

/** Every bookmark of the fixture, in both locales. */
const ASKS = FACTION_LOADED.bookmarks.flatMap((bookmark) =>
  LOCALES.map((locale) => ({ bookmark, locale })),
)

/** What a payload names past the bookmark at one ask. */
function leaksAt(
  payload: Payload,
  key: string,
  { bookmark, locale }: (typeof ASKS)[number],
): string[] {
  const ask = { bookmark, key, payload }
  const { archive } = readerFor(ARCHIVE, bookmark, locale)
  const sent = payload.run(bookmark, locale, key)
  // A peek is the reader lifting the fog on one record.
  const lifted =
    payload.name.startsWith('lift') ?
      entityForHandle(key, archive)?.id
    : undefined
  const options = {
    drawnFor: drawnFor(ARCHIVE, ask),
    excused: ({ id }: Entity) => id === lifted,
  }

  return heldTo(ARCHIVE, ask).flatMap((held) =>
    leaksIn(sent, held, options).map(
      (id) => `${id} via '${key}' @ ${JSON.stringify(bookmark)}`,
    ),
  )
}

/** What a payload names past the bookmark at every ask, for every key. */
function leaksAcross(payload: Payload): string[] {
  const keys = payload.keys?.() ?? ['']
  return ASKS.flatMap((ask) =>
    keys.flatMap((key) => leaksAt(payload, key, ask)),
  )
}

describe('every payload of the fixture', () => {
  const payloads = payloadsFor(ARCHIVE).filter(({ name }) => SWEPT.has(name))

  it('is asked', () => {
    expect(new Set(payloads.map(({ name }) => name))).toStrictEqual(SWEPT)
  })

  // Each copy numbers its own records, and 'bystander' is in one alone.
  it.each([
    { copy: 'no bookmark', bookmark: null },
    { copy: 'an episode', bookmark: { mode: 'episode', episode: 9 } },
    { copy: 'a chapter', bookmark: { mode: 'chapter', chapter: 19 } },
  ] as const)('lifts every faction in the copy of $copy', ({ bookmark }) => {
    const lift = payloads.find(({ name }) => name === 'liftFaction')
    const lifted = lift?.keys?.().map((key) => lift.run(bookmark, 'en', key))

    expect(lifted?.filter((record) => record !== null)).toMatchObject([
      { id: TROUPE.id },
      { id: FAMILY.id },
    ])
  })

  it.each(payloads)('$name names nothing not reached', (payload) => {
    expect(leaksAcross(payload)).toStrictEqual([])
  })
})

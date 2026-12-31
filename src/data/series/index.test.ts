import { readdirSync } from 'node:fs'
import { byNumber, byString } from 'sort-es'
import { describe, expect, it, vi } from 'vitest'

import type { Redrawings } from '~/data/art/stroke'
import type { PowerBody } from '~/data/features'
import { toldIn } from '~/data/reveal'
import { SEASON_DRAWINGS } from '~/data/series/game-of-thrones/art/seasons'
import type { Dated, Entity, SeriesArchive, Timeline } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { FIRST_CHAPTER, FIRST_EPISODE } from '~/lib/progress/bounds'
import type { Gated, Source } from '~/lib/progress/spoiler'
import type { Stroke } from '~/lib/view/records'
import { ACCENT_EXCEPTIONS } from '~/test/accents'
import { LOADED_SERIES, loadedSeries } from '~/test/series'

import { SERIES } from '.'

/** The folders under `src/data/series/`, one per series. */
const FOLDERS = readdirSync(import.meta.dirname, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

describe('the series list', () => {
  it('lists every series folder once, and nothing else', () => {
    // A folder left off the list would be swept by nothing below, nor by
    // the payload sweep, the leak scan, the archive gate or the counts.
    const slugs = new Set(SERIES.map(({ slug }) => slug))

    expect(
      SERIES.map(({ folder }) => folder).toSorted(byString()),
    ).toStrictEqual(FOLDERS.toSorted(byString()))
    expect(slugs.size).toBe(SERIES.length)
  })

  it('draws the world map only for a series whose map can label every place', () => {
    // The map's peeks print a place's region and form, and its regions'
    // names. A series its copy labels prints its forms from the copy and
    // its seas from the names the page came with (`seas`). A series with
    // words of its own prints them from the labels the page came with
    // (`words`, #1736), and names the regions the server sends from them:
    // it needs a label in every locale for every word its places use, or
    // the map would print a raw id.
    const mapped = SERIES.filter(({ description }) => {
      return description.features.worldMap
    })

    expect(mapped.length).toBeGreaterThan(0)

    for (const { placeWords, slug } of mapped) {
      if (placeWords.dictionary) {
        continue
      }
      const { archive } = loadedSeries(slug)

      expect(archive.places.length, slug).toBeGreaterThan(0)

      for (const place of archive.places) {
        const dossier = archive.placeDossierOf(place)
        const region = placeWords.regions[dossier?.region ?? '']
        const form = placeWords.forms[dossier?.form ?? '']

        expect(
          LOCALES.flatMap((locale) => [region?.[locale], form?.[locale]]),
          `${slug} ${place.id}`,
        ).not.toContainEqual(undefined)
      }
    }
  })
})

/**
 * The rules every drawing on the site obeys, in every series, first or redrawn.
 * `id` is `series/record@stage`, which is also how an exception to the one
 * accent is keyed in `~/test/accents`.
 */
function isADrawing(id: string, strokes: Stroke[]): void {
  // Fewer than four strokes is an icon, not a drawing.
  expect(strokes.length, id).toBeGreaterThan(3)

  // One accent, on the one mark that identifies the record (#1300).
  const accents = strokes.filter((stroke) => stroke.role === 'accent')

  const listed = ACCENT_EXCEPTIONS[id]?.[0]

  // An entry lists a drawing with more than one accent; at one, delete it.
  if (listed !== undefined) {
    expect(listed, id).toBeGreaterThan(1)
  }

  expect(accents, id).toHaveLength(listed ?? 1)

  for (const stroke of strokes) {
    expect(stroke.d.length, id).toBeGreaterThan(0)
  }

  // The renderer keys each path by its `d` and transform, so the same shape
  // may repeat only under another transform; a true duplicate is a React key
  // clash and a line drawn over itself.
  const keys = strokes.map((stroke) => `${stroke.d}|${stroke.transform ?? ''}`)
  const distinct = new Set(keys)

  expect(distinct.size, id).toBe(keys.length)
}

// Empty seasons have no archive entry for the drawing checks below.
describe('unfiled Game of Thrones seasons', () => {
  it.each(['season-8'] as const)('checks the drawing for %s', (id) => {
    expect.hasAssertions()
    isADrawing(`game-of-thrones/${id}@first`, SEASON_DRAWINGS[id])
  })
})
interface StageAtOptions {
  chapter?: number
  episode: number
  told: string | undefined
}

/**
 * A stage's name in `~/test/accents`: its episode, or its chapter when only
 * the manga tells it, since several such stages may share one episode.
 */
function stageAt({ chapter, episode, told }: StageAtOptions): string {
  return told === 'chapter' ? `c${String(chapter)}` : String(episode)
}

interface IsLateEnoughOptions extends StageAtOptions {
  source?: Source | undefined
}

/**
 * Whether a stage comes late enough, in the units of the medium that tells
 * it. A stage both media tell comes after the record's episode; a
 * manga-only one after its chapter, at or after its episode. An anime-only
 * stage of a record both media tell may sit at the record's episode: there
 * the anime already shows what the manga shows later, and a chapter reader
 * keeps the first drawing (#1683, the Okuchi-no-Makami fruit). A record one
 * medium alone tells has no other reader, so its stages stay strictly later.
 */
function isLateEnough(
  { chapter = 0, episode, source, told }: IsLateEnoughOptions,
  record: Pick<Entity, 'revealedAtChapter' | 'revealedAtEpisode' | 'source'>,
): boolean {
  if (told === 'chapter') {
    return (
      chapter > record.revealedAtChapter && episode >= record.revealedAtEpisode
    )
  }
  const atTheThreshold = source === 'episode' && record.source === undefined

  return atTheThreshold ?
      episode >= record.revealedAtEpisode
    : episode > record.revealedAtEpisode
}

/** A dated fact or a later visit, with the record whose gate it shares. */
interface Told {
  entry: Dated<unknown>
  label: string
  owner: Gated
}

/**
 * Every description and holding of these bodies, with its body: a seat
 * changing hands past the anime's last chapter is the manga's as much as a
 * dossier's fact is (#1443).
 */
function powerToldOf(bodies: PowerBody[]): Told[] {
  return bodies.flatMap((owner) => [
    ...owner.description.map((entry, at) => ({
      entry,
      label: `${owner.id}.description ${String(at)}`,
      owner,
    })),
    ...owner.seats.flatMap(({ holders }, place) =>
      holders.map((entry) => ({
        entry,
        label: `${owner.id} seat ${String(place)} @${String(entry.episode)}`,
        owner,
      })),
    ),
  ])
}

/**
 * Every timeline's entries, every place's later visits and every body's
 * descriptions and holdings, with their records.
 */
function toldOf(archive: SeriesArchive): Told[] {
  const facts = archive.timelines.flatMap(({ label, owner, timeline }) =>
    timeline.map((entry) => ({
      entry,
      label: `${label} @${String(entry.episode)}`,
      owner,
    })),
  )
  const visits = archive.places.flatMap((owner) =>
    (archive.placeDossierOf(owner)?.visits ?? []).map((entry) => ({
      entry,
      label: `${owner.id}.visits @${String(entry.episode)}`,
      owner,
    })),
  )

  return [
    ...facts,
    ...visits,
    ...powerToldOf(archive.features.power?.bodies ?? []),
  ]
}

/** How a series gates a fact, and where its anime ends. */
interface MangaOnlyRules {
  /** The last episode of the dial. */
  ceiling: number
  gateOf: (entry: Dated<unknown>, owner: Gated) => Gated
  /** The last chapter the anime adapts, for a series whose anime has ended. */
  last?: number
}

/**
 * What breaks the manga-only rules, read on the gate a reader is held to,
 * not on the chapter as written. A fact the manga alone tells declares its
 * chapter wherever it is filed: derived, its chapter would follow the
 * anime's last episode down to the last adapted chapter. At the last
 * episode only an anime-only fact may go without one. With an anime that
 * has ended, a fact past its last chapter is the manga's, at the last
 * episode.
 */
function mangaOnlyBreaches(
  told: Told[],
  { ceiling, gateOf, last = Infinity }: MangaOnlyRules,
): string[] {
  return told.flatMap(({ entry, label, owner }) => {
    const gate = gateOf(entry, owner)
    const breaches = [
      ...(gate.revealedAtChapter > last ?
        pastTheAnime(entry, gate, ceiling)
      : []),
      ...(entry.chapter === undefined ? unpinned(entry, gate, ceiling) : []),
    ]

    return breaches.map((breach) => `${label}: ${breach}`)
  })
}

/** What a fact past the anime's last chapter lacks. */
function pastTheAnime(
  entry: Dated<unknown>,
  gate: Gated,
  ceiling: number,
): string[] {
  return [
    gate.source !== 'chapter' && "past the anime, not the manga's",
    entry.episode !== ceiling && 'past the anime, not at its last episode',
  ].filter((breach) => breach !== false)
}

/** What a fact with no chapter of its own may not be. */
function unpinned(
  entry: Dated<unknown>,
  gate: Gated,
  ceiling: number,
): string[] {
  return [
    gate.source === 'chapter' && "the manga's, with no chapter",
    entry.episode === ceiling
      && gate.source === undefined
      && 'at the last episode with no chapter',
  ].filter((breach) => breach !== false)
}

/** A record as the manga-only rules read it. */
type Filed = Pick<
  Entity,
  'id' | 'revealedAtChapter' | 'revealedAtEpisode' | 'source'
>

/** Where a series' dial ends, and where its anime does. */
interface RecordRules {
  /** The last episode of the dial. */
  ceiling: number
  /** The last chapter of the dial. */
  chapterCeiling: number
  /** The last chapter the anime adapts, for a series whose anime has ended. */
  last?: number
}

/**
 * What breaks the manga-only rules for records: one past the anime's last
 * chapter is the manga's alone, filed at the last episode; and a last
 * adapted chapter, when there is one, sits below the dial with some record
 * past it, or the rule guards nothing.
 */
function recordBreaches(records: Filed[], rules: RecordRules): string[] {
  const { ceiling, last = Infinity } = rules
  const past = records.filter((record) => record.revealedAtChapter > last)

  return [
    ...past.flatMap(({ id, revealedAtEpisode, source }) =>
      [
        source !== 'chapter' && `${id}: past the anime, not the manga's`,
        revealedAtEpisode !== ceiling
          && `${id}: past the anime, not at its last episode`,
      ].filter((breach) => breach !== false),
    ),
    ...deadRule(past, rules),
  ]
}

/** Why a last adapted chapter would guard nothing. */
function deadRule(
  past: Filed[],
  { chapterCeiling, last }: RecordRules,
): string[] {
  if (last === undefined) {
    return []
  }

  return [
    last >= chapterCeiling && 'the last adapted chapter is not below the dial',
    past.every(({ source }) => source !== 'chapter')
      && 'no record of the manga alone past the last adapted chapter',
  ].filter((breach) => breach !== false)
}

describe('the manga-only rules', () => {
  // Episode 10 is the last; the anime adapts up to chapter 5, and a chapter
  // left out follows the episode at half its number.
  const rules: MangaOnlyRules = {
    ceiling: 10,
    last: 5,
    gateOf: (entry, owner) => ({
      revealedAtEpisode: Math.max(owner.revealedAtEpisode, entry.episode),
      revealedAtChapter: Math.max(
        owner.revealedAtChapter,
        entry.chapter ?? entry.episode / 2,
      ),
      ...((owner.source ?? entry.source) !== undefined && {
        source: owner.source ?? entry.source,
      }),
    }),
  }
  const both: Gated = { revealedAtEpisode: 1, revealedAtChapter: 1 }
  const told = (
    label: string,
    entry: Omit<Dated<unknown>, 'value'>,
    owner: Gated = both,
  ): Told => ({ entry: { ...entry, value: null }, label, owner })

  it('names each breach, and nothing in a clean entry', () => {
    expect(
      mangaOnlyBreaches(
        [
          told('visit', { episode: 10, chapter: 7 }),
          told('bare', { episode: 10 }),
          told('early', { episode: 4, chapter: 7, source: 'chapter' }),
          told('unpinned', { episode: 10, source: 'chapter' }),
          told('clean', { episode: 10, chapter: 8, source: 'chapter' }),
          told('episode', { episode: 10, source: 'episode' }),
          told('adapted', { episode: 6, chapter: 3 }),
          told('off', { episode: 4, source: 'chapter' }),
          // The source is the record's, so the gate's, not the entry's.
          told('owned', { episode: 6 }, { ...both, source: 'chapter' }),
        ],
        rules,
      ),
    ).toStrictEqual([
      "visit: past the anime, not the manga's",
      'bare: at the last episode with no chapter',
      'early: past the anime, not at its last episode',
      "unpinned: the manga's, with no chapter",
      "off: the manga's, with no chapter",
      "owned: the manga's, with no chapter",
    ])
  })

  it('names a holding or a description past the anime that is not the manga’s', () => {
    const body: PowerBody = {
      ...both,
      id: 'fixture',
      kind: 'council',
      description: [
        { episode: 1, chapter: 1, value: { en: '', it: '' } },
        { episode: 9, chapter: 7, value: { en: '', it: '' } },
      ],
      seats: [
        {
          told: both,
          title: { en: '', it: '' },
          holders: [
            { episode: 1, chapter: 1, value: 'early' },
            { episode: 10, chapter: 7, value: null },
            { episode: 10, chapter: 8, source: 'chapter', value: 'clean' },
          ],
        },
      ],
    }

    expect(mangaOnlyBreaches(powerToldOf([body]), rules)).toStrictEqual([
      "fixture.description 1: past the anime, not the manga's",
      'fixture.description 1: past the anime, not at its last episode',
      "fixture seat 0 @10: past the anime, not the manga's",
    ])
  })

  it('holds a series whose anime runs on to the chapter rules alone', () => {
    const { ceiling, gateOf } = rules

    expect(
      mangaOnlyBreaches([told('free', { episode: 4 })], { ceiling, gateOf }),
    ).toStrictEqual([])
  })

  it('names each record that breaks them, and nothing in a clean one', () => {
    expect(
      recordBreaches(
        [
          { id: 'unsourced', revealedAtEpisode: 10, revealedAtChapter: 7 },
          {
            id: 'early',
            revealedAtEpisode: 4,
            revealedAtChapter: 7,
            source: 'chapter',
          },
          {
            id: 'clean',
            revealedAtEpisode: 10,
            revealedAtChapter: 7,
            source: 'chapter',
          },
          { id: 'adapted', revealedAtEpisode: 6, revealedAtChapter: 3 },
        ],
        { ceiling: 10, chapterCeiling: 9, last: 5 },
      ),
    ).toStrictEqual([
      "unsourced: past the anime, not the manga's",
      'early: past the anime, not at its last episode',
    ])
  })

  it('finds a last adapted chapter that guards nothing', () => {
    const adapted = [
      { id: 'adapted', revealedAtEpisode: 6, revealedAtChapter: 3 },
    ]

    expect(
      recordBreaches(adapted, { ceiling: 10, chapterCeiling: 5, last: 5 }),
    ).toStrictEqual([
      'the last adapted chapter is not below the dial',
      'no record of the manga alone past the last adapted chapter',
    ])
    expect(
      recordBreaches(
        [{ id: 'unsourced', revealedAtEpisode: 10, revealedAtChapter: 7 }],
        { ceiling: 10, chapterCeiling: 9, last: 5 },
      ),
    ).toStrictEqual([
      "unsourced: past the anime, not the manga's",
      'no record of the manga alone past the last adapted chapter',
    ])
    expect(
      recordBreaches(adapted, { ceiling: 10, chapterCeiling: 5 }),
    ).toStrictEqual([])
  })
})

/** Whether a record is an arc. */
function isArc(entity: Entity): boolean {
  return entity.kind === 'arc'
}

/**
 * When the show tells each entry it has, as one number. A series the show
 * retells in few episodes (one with films) tells several stories of a
 * chronicle in one: there the chapter keeps them apart.
 */
function datesOf(
  timeline: Timeline<unknown>,
  label: string,
  { films }: SeriesArchive['series'],
): number[] {
  const shown = timeline.filter((entry) => toldIn(entry, 'episode'))

  const paired = films !== undefined && label.endsWith('.chronicle')

  return shown.map(
    ({ chapter = 0, episode }) => episode * 1000 + (paired ? chapter : 0),
  )
}

describe.each(LOADED_SERIES)(
  'the archive of $slug',
  ({ archive, description, folder, lastAdaptedChapter, open }) => {
    it('uses the same public description as its registry entry', () => {
      expect(archive.series).toBe(description)
    })

    const { drawings, entities, timelines } = archive

    it('gives every record a unique id', () => {
      const ids = entities.map((entity) => entity.id)
      const unique = new Set(ids)

      expect(unique.size).toBe(ids.length)
    })

    it('files every record at an episode the dialog can actually reach', () => {
      // A record filed above the ceiling could never be revealed, and one filed
      // below the first episode would be revealed to a reader who has seen
      // nothing.
      for (const entity of entities) {
        expect(entity.revealedAtEpisode).toBeGreaterThanOrEqual(FIRST_EPISODE)
        expect(entity.revealedAtEpisode).toBeLessThanOrEqual(
          archive.series.episodeCeiling,
        )
        expect(Number.isSafeInteger(entity.revealedAtEpisode)).toBe(true)
      }
    })

    it('files every record at a chapter the dialog can actually reach', () => {
      for (const entity of entities) {
        expect(entity.revealedAtChapter).toBeGreaterThanOrEqual(FIRST_CHAPTER)
        expect(entity.revealedAtChapter).toBeLessThanOrEqual(
          archive.series.chapterCeiling,
        )
        expect(Number.isSafeInteger(entity.revealedAtChapter)).toBe(true)
      }
    })

    it('translates every record into every published locale', () => {
      for (const entity of entities) {
        for (const locale of LOCALES) {
          expect(entity.name[locale].length).toBeGreaterThan(0)
          expect(entity.summary[locale].length).toBeGreaterThan(0)
        }
      }
    })

    it('gives every record the drawing made for it', () => {
      // The drawing ids are the record ids on purpose: a record pointing at
      // another record's drawing would put the wrong object beside a name.
      for (const entity of entities) {
        expect(entity.visual.art).toBe(entity.id)
      }
    })

    // A closed series files its records before their drawings (owner,
    // #852): no reader sees it, so the drawing rules wait for it to open.
    it.skipIf(!open)(
      'has a drawing for every record, and none that no record uses',
      () => {
        // A season's heading (`Saga.heading`) is an arc with no record, and
        // Game of Thrones draws its seasons for the home page's frame (#1601).
        const ids = new Set(
          [...entities, ...archive.arcs].map((entity) => entity.id),
        )
        const drawn = new Set(Object.keys(drawings))

        for (const id of ids) {
          expect(drawn.has(id), id).toBe(true)
        }
        for (const id of drawn) {
          expect(ids.has(id), id).toBe(true)
        }
      },
    )

    // A series with no record or no drawing yet has nothing to draw.
    it.skipIf(!open || entities.length === 0)(
      'draws every record with at least four strokes and one accent',
      () => {
        expect.hasAssertions()

        for (const [id, strokes] of Object.entries(drawings)) {
          isADrawing(`${folder}/${id}@first`, strokes)
        }
      },
    )

    it('redraws a record as the pages read it: pinned, later, ascending, in the house style', () => {
      // Read the way every page does (`datedOf`, behind `latestOf`,
      // `reachedOf` and `redrawn`). A series that files `REDRAWINGS` without
      // wiring them is caught by the next test but one.
      // A stage one medium alone tells (its record's `source`, else its
      // own, as `chapterTable.gateOf` reads it) is walked in that medium's
      // units alone, as every other one-medium entry is: in every series, a
      // manga-only stage is held in chapters, where the anime has ended and a
      // record filed at its last episode can still change.
      for (const entity of entities) {
        const stages = archive.datedOf(entity, 'redrawing').map((stage) => ({
          ...stage,
          // One the show has not told yet is walked in chapters too.
          told:
            entity.source
            ?? stage.source
            ?? (stage.gate.untold === 'episode' ? 'chapter' : undefined),
        }))
        const episodes = stages
          .filter((stage) => stage.told !== 'chapter')
          .map((stage) => stage.episode)
        const told = stages
          .filter((stage) => stage.told === 'chapter')
          .map((stage) => stage.chapter ?? 0)
        const chapters = stages.map((stage) => stage.chapter ?? 0)

        expect(episodes, entity.id).toStrictEqual(
          [...new Set(episodes)].toSorted(byNumber()),
        )
        expect(told, entity.id).toStrictEqual([...new Set(told)])
        expect(chapters, entity.id).toStrictEqual(chapters.toSorted(byNumber()))

        // That the pin is within the record's chapter and the dial is held
        // with every declared chapter in `~/data/archive.test.ts`.
        for (const stage of stages) {
          const { chapter, value } = stage

          expect(chapter, entity.id).toBeDefined()
          expect(isLateEnough(stage, entity), entity.id).toBe(true)

          isADrawing(`${folder}/${entity.id}@${stageAt(stage)}`, value)
        }
      }
    })

    it('marks everything told past the last chapter its anime adapts as the manga’s', () => {
      // An anime viewer who has finished reaches the last episode, so a
      // record, a fact or a visit filed there with no source would show them
      // a chapter the anime never adapts. A series whose anime runs on has
      // no last adapted chapter, and only the chapter rules apply to it.
      const { chapterCeiling, episodeCeiling: ceiling } = archive.series
      const last = lastAdaptedChapter !== undefined && {
        last: lastAdaptedChapter,
      }

      expect(
        recordBreaches(entities, { ceiling, chapterCeiling, ...last }),
      ).toStrictEqual([])
      expect(
        mangaOnlyBreaches(toldOf(archive), {
          ceiling,
          gateOf: archive.gateOf,
          ...last,
        }),
      ).toStrictEqual([])
    })

    it('reads every redrawing its art module files', async () => {
      // An exported `REDRAWINGS` the archive does not read would be tested by
      // nothing above and shown to nobody.
      // `importActual` takes a type argument; a bare dynamic import is `any`,
      // and `import.meta.glob` makes fallow read the two art modules as
      // duplicate exports.
      const art = await vi.importActual<{ REDRAWINGS?: Redrawings }>(
        `./${folder}/art/index.ts`,
      )
      const filed = art.REDRAWINGS ?? {}

      for (const [id, timeline] of Object.entries(filed)) {
        const entity = archive.getEntity(id)

        expect(entity, id).toBeDefined()
        expect(Object.keys(drawings), id).toContain(id)
        expect(timeline.length, id).toBeGreaterThan(0)
        expect(
          entity === undefined ? [] : archive.datedOf(entity, 'redrawing'),
          id,
        ).toHaveLength(timeline.length)
      }
    })

    it('files every timeline in order, from the threshold on, within the dial', () => {
      // What every timeline obeys, a character's, a ship's or a drawing's: at
      // least one entry, strictly ascending in the anime, none before the
      // record's own threshold and none past the dial. A series with
      // characters has timelines; one with arcs alone may have none yet.
      expect(timelines.length > 0 || archive.characters.length === 0).toBe(true)

      for (const { label, owner, timeline } of timelines) {
        const dates = datesOf(timeline, label, archive.series)
        const distinct = new Set(dates)

        expect(timeline.length, label).toBeGreaterThan(0)
        // Sorted and all distinct is the same statement as strictly ascending,
        // without a look back at the previous entry inside the loop.
        expect(dates, label).toStrictEqual(dates.toSorted(byNumber()))
        expect(distinct.size, label).toBe(dates.length)

        // The manga-only entries a chapter reader walks obey the same rule in
        // chapters, where one names its chapter.
        const chapters = timeline
          .filter((entry) => entry.source === 'chapter')
          .flatMap((entry) => entry.chapter ?? [])

        expect(chapters, label).toStrictEqual(chapters.toSorted(byNumber()))
        expect(chapters, label).toStrictEqual([...new Set(chapters)])

        for (const { chapter, episode, source } of timeline) {
          expect(Number.isSafeInteger(episode), label).toBe(true)
          // An entry the books alone tell, of a record both media tell,
          // starts from the record's chapter: its episode only orders it
          // (#2599).
          const booksOnly = source === 'chapter' && owner.source === undefined

          expect(
            booksOnly ? (chapter ?? owner.revealedAtChapter) : episode,
            label,
          ).toBeGreaterThanOrEqual(
            booksOnly ? owner.revealedAtChapter : owner.revealedAtEpisode,
          )
          expect(episode, label).toBeLessThanOrEqual(
            archive.series.episodeCeiling,
          )
        }
      }
    })

    it('has a feature slice exactly where its description declares one', () => {
      // `fruit` and `ship`, the bounty, the factions and the filler guide
      // are One Piece's (owner, 2026-10-23); the Nen type is Hunter x
      // Hunter's (#922); the ranks page is both's (#1441). A series'
      // archive carries a slice for each it has (`~/data/features`), and its
      // description says so: the two are one fact, held together here.
      const { features, kinds } = archive.series
      const slices = archive.features
      const dossiers = archive.characters.flatMap(
        (entity) => archive.dossierOf(entity) ?? [],
      )
      const bounties = dossiers.filter(({ bounty }) => bounty !== undefined)
      const eaters = dossiers.filter(
        ({ devilFruit }) => devilFruit !== undefined,
      )
      const nenUsers = dossiers.filter(({ nen }) => nen !== undefined)
      // A series tags its affiliations for its fruit album's groups or for
      // its faction records (#2005); until then its groups are the ranks
      // page's alone (Hunter x Hunter, #1441) and it tags none.
      const tagged = dossiers
        .flatMap(({ affiliation }) => affiliation)
        .filter(({ factions }) => (factions?.length ?? 0) > 0)

      expect(
        entities.filter((entity) => !kinds.includes(entity.kind)),
      ).toStrictEqual([])
      expect(slices.fruits !== undefined).toBe(features.fruits)
      expect(slices.fruits !== undefined).toBe(kinds.includes('fruit'))
      expect(slices.ships !== undefined).toBe(kinds.includes('ship'))
      expect(slices.abilities !== undefined).toBe(kinds.includes('ability'))
      expect(slices.filler !== undefined).toBe(features.filler)
      expect(slices.power !== undefined).toBe(features.power)
      expect(bounties.length > 0).toBe(features.bounty)
      expect(eaters.length > 0).toBe(features.fruits)
      expect(nenUsers.length > 0).toBe(features.nen)
      expect(tagged.length > 0).toBe(
        features.factions || kinds.includes('faction'),
      )
    })

    it('declares the factions exactly where it files one, and opens their index no sooner', () => {
      const { features, kinds } = archive.series

      expect(entities.some(({ kind }) => kind === 'faction')).toBe(
        kinds.includes('faction'),
      )
      expect(features.factionPages && !kinds.includes('faction')).toBe(false)
    })

    it('groups its chapters into books without a gap, inside its ceiling', () => {
      // The dialog counts a chapter within its book, so a gap would leave
      // chapters nobody can enter, and a book past the ceiling would save a
      // bookmark the cookie reader refuses.
      const { books = [], chapterCeiling } = archive.series

      for (const [index, book] of books.entries()) {
        expect(book.number).toBe(index + 1)
        expect(book.first).toBe(
          (books[index - 1]?.last ?? FIRST_CHAPTER - 1) + 1,
        )
        expect(book.last).toBeGreaterThanOrEqual(book.first)
        expect(book.last).toBeLessThanOrEqual(chapterCeiling)
      }
    })

    // The saga after the demo: the first whose arcs open past its last
    // episode. A series whose records stop at its first saga (Game of
    // Thrones, #852) has none for its demo to end before.
    // A next saga with no arc record (a Game of Thrones season) opens with
    // its heading instead, tested below.
    const nextSaga =
      archive.sagas
        .slice(1)
        .find(({ entries }) =>
          entries.some(
            (entry) =>
              isArc(entry)
              && entry.revealedAtEpisode > archive.series.demoLastEpisode,
          ),
        ) ?? archive.sagas[1]
    const second = nextSaga?.entries.filter((entry) => isArc(entry)) ?? []
    const heading = archive.arcs.filter(
      ({ id }) => id === nextSaga?.heading?.id,
    )

    it.skipIf(second.length === 0)(
      'ends its demo the episode and the chapter before a saga',
      () => {
        // The demo is whole sagas (One Piece's run through Water Seven, owner
        // 2026-11-28): a visitor with no bookmark is sent all of them and
        // nothing of the next.
        expect(Math.min(...second.map((arc) => arc.revealedAtEpisode))).toBe(
          archive.series.demoLastEpisode + 1,
        )
        expect(Math.min(...second.map((arc) => arc.revealedAtChapter))).toBe(
          archive.series.demoLastChapter + 1,
        )
      },
    )

    // The heading opens at the season's first episode in the show's table
    // (`Saga.headingEpisode`) and at its first record in the books
    // (`headingOf` in `~/data/shelves`), which a stage still being filed may
    // hold past the demo's next chapter, never before it.
    it.skipIf(second.length > 0 || heading.length === 0)(
      'opens its second season’s heading after its demo',
      () => {
        const [first] = heading

        expect(first?.revealedAtEpisode).toBeGreaterThan(
          archive.series.demoLastEpisode,
        )
        expect(first?.revealedAtChapter).toBeGreaterThan(
          archive.series.demoLastChapter,
        )
      },
    )
  },
)

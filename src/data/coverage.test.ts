import { readdirSync } from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { describe, expect, it, vi } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { CharacterDossier, Entity, SeriesArchive } from '~/data/types'
import type { Source } from '~/lib/progress/spoiler'
import { markedIds } from '~/lib/prose/markers'
import { FIXTURE_BODY, THRONE } from '~/test/power'
import { LOADED_SERIES } from '~/test/series'

// eslint-disable-next-line no-restricted-imports -- The waivers live in docs, beside the other provenance ledgers.
import coverage from '../../docs/content-provenance/coverage.json' with { type: 'json' }

/**
 * What a series files that its siblings, or its own earlier arcs, file too
 * (#2086, epic #2071). Each rule returns the ids that break it, and a gap is
 * either filled or waived in `docs/content-provenance/coverage.json` by the
 * issue that fills it (`#N`) or the ruling that keeps it (`ruling:<where>`).
 * A waiver that waives nothing fails too, so the manifest only tightens. A
 * string in place of a rule's ids waives the whole rule for the series, and
 * is stale once nothing breaks it. Rules already held elsewhere stay there:
 * relationships (`provenance.test.ts`), drawings, dossiers, places and
 * counts.
 */

/** A series' waivers for one rule: by id, or the whole rule at once. */
type Waivers = Record<string, string> | string

/** A plain object of lists: a module's records keyed by id. */
type ById = Record<string, unknown[]>

/** What the rules read of a series: its archive and the modules it merges. */
interface Filed {
  archive: SeriesArchive
  /** Each map a `records/*.chronicle.ts` module exports: stories by character. */
  chronicles: ById[]
  /** Each map an art module exports: drawings or redrawings by record. */
  art: ById[]
}

const SERIES_DIR = path.join(import.meta.dirname, 'series')

function isById(value: unknown): value is ById {
  return (
    typeof value === 'object'
    && value !== null
    && !Array.isArray(value)
    && Object.values(value).every((each) => Array.isArray(each))
  )
}

/** The maps these modules of a series folder export. */
async function mapsIn(folder: string, modules: string[]): Promise<ById[]> {
  const loaded = await Promise.all(
    modules.map(async (module) => {
      // `importActual` takes a type argument; a bare dynamic import is
      // `any`, and `import.meta.glob` makes fallow read the modules as
      // duplicate exports.
      const exported = await vi.importActual<Record<string, unknown>>(
        `./series/${folder}/${module}`,
      )
      return Object.values(exported).filter((value) => isById(value))
    }),
  )

  return loaded.flat()
}

async function filedOf(folder: string, archive: SeriesArchive): Promise<Filed> {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a series folder of the registry.
  const chronicles = readdirSync(path.join(SERIES_DIR, folder, 'records'))
    .filter((file) => file.endsWith('.chronicle.ts'))
    .map((file) => `records/${file}`)
  // Each module the art index merges by spread: the saga modules beside it,
  // and a folder's own index (One Piece's fruits).
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a series folder of the registry.
  const art = readdirSync(path.join(SERIES_DIR, folder, 'art'), {
    withFileTypes: true,
  })
    .filter(
      (entry) =>
        entry.isDirectory()
        || (entry.name.endsWith('.ts')
          && !entry.name.endsWith('.test.ts')
          && entry.name !== 'index.ts'),
    )
    .map((entry) =>
      entry.isDirectory() ? `art/${entry.name}/index.ts` : `art/${entry.name}`,
    )

  return {
    archive,
    chronicles: await mapsIn(folder, chronicles),
    art: await mapsIn(folder, art),
  }
}

/** Whether a field holds something: set, and no empty list. */
function holds(value: unknown): boolean {
  return value !== undefined && (!Array.isArray(value) || value.length > 0)
}

/** The fields some record of an arc holds. */
function heldBy(records: object[]): Set<string> {
  return new Set(
    records.flatMap((record) =>
      Object.entries(record)
        .filter(([, value]) => holds(value))
        .map(([field]) => field),
    ),
  )
}

/** Each arc with records, in story order, and the fields its records hold. */
type Arcs = [string, Set<string>][]

/**
 * `arc:field` for each arc after the last that holds a field two or more
 * arcs hold: a field the series stopped filing.
 */
function stopped(arcs: Arcs): string[] {
  const fields = new Set(arcs.flatMap(([, held]) => [...held]))

  return [...fields].flatMap((field) => {
    const holding = arcs.map(([, held]) => held.has(field))
    if (holding.filter(Boolean).length < 2) {
      return []
    }

    return arcs
      .slice(holding.lastIndexOf(true) + 1)
      .map(([arc]) => `${arc}:${field}`)
  })
}

/**
 * `arc:field` for each arc that lacks a field two or more arcs hold. A
 * waived arc stays a gap until that arc files the field itself, so filling
 * a later arc never lifts an earlier arc's waiver.
 */
function lacking(arcs: Arcs): string[] {
  const fields = new Set(arcs.flatMap(([, held]) => [...held]))

  return [...fields].flatMap((field) =>
    arcs.filter(([, held]) => held.has(field)).length < 2 ?
      []
    : arcs
        .filter(([, held]) => !held.has(field))
        .map(([arc]) => `${arc}:${field}`),
  )
}

const DEAD = new Set(['deceased', 'presumed-dead'])
const UNITS: Source[] = ['episode', 'chapter']

/**
 * Whether a character's first change of status to deceased or presumed dead
 * in this medium, after their own gate, has no redrawing at or after it.
 * A status filed dead from its first entry is no change: the character is
 * dead when met, or dies in the episode they are met in.
 */
function undrawnDeath(
  archive: SeriesArchive,
  entity: Entity,
  unit: Source,
): boolean {
  if (!toldIn(entity, unit)) {
    return false
  }
  const key = unit === 'episode' ? 'revealedAtEpisode' : 'revealedAtChapter'
  const status = archive
    .datedOf(entity, 'status')
    .filter((entry) => toldIn(entry, unit))
  const death = status.find(
    (entry, at) =>
      at > 0
      && DEAD.has(entry.value)
      && !DEAD.has(status[at - 1]?.value ?? '')
      && entry.gate[key] > entity[key],
  )
  if (death === undefined) {
    return false
  }

  return archive
    .datedOf(entity, 'redrawing')
    .every((stage) => !toldIn(stage, unit) || stage.gate[key] < death.gate[key])
}

/** Whether a story a module files for a character is missing from their dossier. */
function unattached(
  archive: SeriesArchive,
  id: string,
  stories: unknown[],
): boolean {
  const entity = archive.getCharacter(id)
  const told =
    entity === undefined ? [] : (archive.dossierOf(entity)?.chronicle ?? [])

  return stories.some((story) =>
    told.every((each) => !isDeepStrictEqual(each, story)),
  )
}

/** An art module's dated entry: a redrawing's stage. */
interface Stage {
  value: unknown
}

function isStage(entry: unknown): entry is Stage {
  return typeof entry === 'object' && entry !== null && 'episode' in entry
}

/**
 * Whether a module's drawing or redrawing of a record is lost in the merge:
 * its drawing is not the archive's, or a stage of it is in no stage the
 * archive reads. A map keyed by anything but a record (a body's parts) is
 * no drawing.
 */
function lost(archive: SeriesArchive, id: string, entries: unknown[]): boolean {
  const entity = archive.getEntity(id)
  if (entries.some((entry) => !isStage(entry))) {
    // A season heading's drawing names no record but is one of the archive's.
    const drawing: unknown = archive.drawings[id]
    return (
      (entity !== undefined || Object.hasOwn(archive.drawings, id))
      && drawing !== entries
    )
  }
  if (entity === undefined) {
    return false
  }
  const merged = new Set<unknown>(
    archive.datedOf(entity, 'redrawing').map(({ value }) => value),
  )

  return entries
    .filter((entry) => isStage(entry))
    .some((stage) => !merged.has(stage.value))
}

/** The ids of a module map an entry test picks. */
function idsOf(
  modules: ById[],
  picks: (id: string, entries: unknown[]) => boolean,
): string[] {
  const ids = modules.flatMap((module) =>
    Object.entries(module)
      .filter(([id, entries]) => picks(id, entries))
      .map(([id]) => id),
  )

  return [...new Set(ids)]
}

/** The least stories a featured character's chronicle tells. */
const FEATURED_STORIES = 4

/**
 * Every character a story of the arc names, its subject included: in each
 * medium that tells the story, the stories from the arc's gate to the next
 * arc's. A medium orders a two-medium series' stories its own way.
 */
function namedIn(archive: SeriesArchive, id: string): Set<string> {
  const arc = archive.arcs.find((each) => each.id === id)

  return new Set(
    UNITS.flatMap((unit) => {
      const key = unit === 'episode' ? 'revealedAtEpisode' : 'revealedAtChapter'
      const start = arc?.[key] ?? Infinity
      const end = Math.min(
        Infinity,
        ...archive.arcs
          .map((each) => each[key])
          .filter((count) => count > start),
      )

      return archive.stories
        .filter(
          ({ gate }) =>
            toldIn(gate, unit) && gate[key] >= start && gate[key] < end,
        )
        .flatMap(({ character, story }) => [
          character.id,
          ...markedIds(story.body.en),
        ])
    }),
  )
}

/**
 * The series whose chronicle rule holds only an arc's leads and whoever
 * holds a seat on the Ranks page; its bit parts may go untold (owner,
 * 2026-12-16, #2073). Every other series tells every character.
 */
const LEADS_AND_SEATS = new Set(['one-piece'])

/** Every lead of an arc and every character a seat of power has held. */
function leadsAndSeats(archive: SeriesArchive): Set<string> {
  const holders = (archive.features.power?.bodies ?? []).flatMap((body) =>
    body.seats.flatMap((seat) =>
      seat.holders.flatMap(({ value }) => value ?? []),
    ),
  )
  const must = new Set(Object.values(archive.leads).flat())
  for (const id of holders) {
    must.add(id)
  }

  return must
}

/** The rules, each returning the ids that break it. */
const RULES: Record<string, (filed: Filed) => string[]> = {
  /** Every character the series must tell has at least one story. */
  chronicle: ({ archive }) => {
    const told =
      LEADS_AND_SEATS.has(archive.series.slug) ?
        leadsAndSeats(archive)
      : undefined

    return archive.characters
      .filter(
        (entity) =>
          (told?.has(entity.id) ?? true)
          && !holds(archive.dossierOf(entity)?.chronicle),
      )
      .map(({ id }) => id)
  },

  /**
   * Every story a chronicle module exports reaches its character's dossier;
   * the id is the module's key, which may name no character at all.
   */
  chronicleAttached: ({ archive, chronicles }) =>
    idsOf(chronicles, (id, stories) => unattached(archive, id, stories)),

  /**
   * In each medium that tells a character, a death after their gate changes
   * their drawing (owner, 2026-10-10). Status is a character's alone: a
   * place's or a ship's fate is prose, and no rule reads it.
   */
  deathDrawing: ({ archive }) =>
    archive.characters
      .filter((entity) =>
        UNITS.some((unit) => undrawnDeath(archive, entity, unit)),
      )
      .map(({ id }) => id),

  /**
   * No drawing or redrawing an art module files is lost when the index
   * merges the modules by spread: an id filed in two modules, or again in
   * the index, keeps one and drops the other without a word. A module that
   * spreads an earlier one's stages into its own, extending the timeline,
   * loses nothing.
   */
  artIds: ({ archive, art }) =>
    idsOf(art, (id, entries) => lost(archive, id, entries)),

  /**
   * A field two or more arcs file is filed in every arc after them: each
   * arc after the last that files it breaks the rule, as `arc:field`.
   */
  arcFields: (filed) => arcsOf(filed).flatMap((arcs) => stopped(arcs)),

  /**
   * Every featured character says what became of them and tells their story
   * in several stories: the chart puts them in evidence, so a chronicle
   * cannot be dropped by accident.
   */
  featured: ({ archive }) =>
    archive.featuredCharacters
      .filter((entity) => {
        const dossier = archive.dossierOf(entity)
        return (
          !holds(dossier?.status)
          || (dossier?.chronicle?.length ?? 0) < FEATURED_STORIES
        )
      })
      .map(({ id }) => id),

  /** Every lead of an arc is named in a story of that arc, as `arc:lead`. */
  leadsNamed: ({ archive }) =>
    Object.entries(archive.leads).flatMap(([arc, leads]) => {
      const named = namedIn(archive, arc)
      return leads.filter((id) => !named.has(id)).map((id) => `${arc}:${id}`)
    }),

  /** Every feature a series turns off has the issue or ruling that keeps it off. */
  features: ({ archive }) =>
    Object.entries(archive.series.features)
      .filter(([, on]) => on === false)
      .map(([feature]) => feature),
}
const RULE_NAMES = Object.keys(RULES)

/**
 * A rule whose waivers outlive its breakers: the ids still a gap, though
 * no longer a break. Any other rule's gaps are its breakers.
 */
const GAPS: Partial<Record<string, (filed: Filed) => string[]>> = {
  arcFields: (filed) => arcsOf(filed).flatMap((arcs) => lacking(arcs)),
}

/**
 * A character's dossier as its arc counts it. The arcs are shelved by
 * episode, so a story the books alone tell, of a record both media tell,
 * does not count toward its arc's chronicle (owner, 2026-12-30, #2599).
 */
function shownIn(
  dossier: CharacterDossier | undefined,
  entity: Entity,
): CharacterDossier[] {
  if (dossier?.chronicle === undefined || entity.source !== undefined) {
    return dossier === undefined ? [] : [dossier]
  }
  const chronicle = dossier.chronicle.filter((story) =>
    toldIn(story, 'episode'),
  )

  return [{ ...dossier, chronicle }]
}

/**
 * The arcs of a series with the fields their records hold: the cast by the
 * arc it is first met in, the places by their dossier's `arc` (Game of
 * Thrones' places name none).
 */
function arcsOf({ archive }: Filed): Arcs[] {
  const cast: Arcs = archive.bookSections.map(({ arc, characters }) => [
    arc.id,
    heldBy(
      characters.flatMap((entity) =>
        shownIn(archive.dossierOf(entity), entity),
      ),
    ),
  ])
  const dossiers = archive.places.flatMap(
    (entity) => archive.placeDossierOf(entity) ?? [],
  )
  const places: Arcs = archive.arcs
    .map(({ id }) => ({
      id,
      records: dossiers.filter(({ arc }) => arc === id),
    }))
    .filter(({ records }) => records.length > 0)
    .map(({ id, records }) => [id, heldBy(records)])

  return [cast, places]
}

/**
 * Whether a waived id names something the series has: a record, a feature,
 * or an arc's field (`arc:field`).
 */
function exists(archive: SeriesArchive, id: string): boolean {
  const [record = ''] = id.split(':', 1)

  return (
    archive.getEntity(record) !== undefined
    // A Game of Thrones season is a built heading, not a record.
    || archive.bookSections.some(({ arc }) => arc.id === record)
    || Object.keys(archive.series.features).includes(id)
  )
}

/**
 * What is wrong with a rule's waivers against what breaks it: a gap not
 * waived, a waived id the series lacks, and a waiver left with nothing to
 * waive.
 */
function faultsOf(
  archive: SeriesArchive,
  [breakers, gaps]: [string[], string[]],
  waivers: Waivers,
): string[] {
  if (typeof waivers === 'string') {
    return breakers.length > 0 ? [] : ['nothing breaks it: drop the waiver']
  }
  const waived = Object.keys(waivers)

  return [
    ...breakers
      .filter((id) => !waived.includes(id))
      .map((id) => `${id}: fill the gap, or waive it with its issue`),
    ...waived
      .filter((id) => !exists(archive, id))
      .map((id) => `${id}: not in the series`),
    ...waived
      .filter((id) => !gaps.includes(id))
      .map((id) => `${id}: complies, drop the waiver`),
  ]
}

const MANIFEST: Record<string, Record<string, Waivers>> = coverage
const WAIVER = /^(?:#\d+|ruling:\S+)$/u

/** The manifest's series and rule keys that name neither. */
function unknownKeys(): string[] {
  const slugs = new Set(LOADED_SERIES.map(({ slug }) => slug))

  return Object.entries(MANIFEST).flatMap(([slug, rules]) => [
    ...(slugs.has(slug) ? [] : [slug]),
    ...Object.keys(rules)
      .filter((rule) => !RULE_NAMES.includes(rule))
      .map((rule) => `${slug}.${rule}`),
  ])
}

/** The waivers of one series whose value is neither `#N` nor `ruling:…`. */
function malformed([slug, rules]: [string, Record<string, Waivers>]): string[] {
  return Object.entries(rules).flatMap(([rule, waivers]) =>
    Object.entries(typeof waivers === 'string' ? { '*': waivers } : waivers)
      .filter(([, value]) => !WAIVER.test(value))
      .map(([id, value]) => `${slug}.${rule}.${id}: ${value}`),
  )
}

const FILED = await Promise.all(
  LOADED_SERIES.map(async ({ folder, slug, archive }) => ({
    slug,
    filed: await filedOf(folder, archive),
  })),
)

describe('the coverage manifest', () => {
  it('names only series and rules that exist', () => {
    expect(unknownKeys()).toStrictEqual([])
  })

  it('gives every waiver an issue or a ruling', () => {
    expect(
      Object.entries(MANIFEST).flatMap((series) => malformed(series)),
    ).toStrictEqual([])
  })
})

/** The characters whose dossier holds more stories than the modules found. */
function undiscovered({ archive, chronicles }: Filed): string[] {
  return archive.characters
    .filter(
      (entity) =>
        (archive.dossierOf(entity)?.chronicle?.length ?? 0)
        > chronicles.reduce(
          (sum, module) => sum + (module[entity.id]?.length ?? 0),
          0,
        ),
    )
    .map(({ id }) => id)
}

describe.each(FILED)('$slug coverage', ({ slug, filed }) => {
  // The modules are found by name: a renamed or nested one would leave
  // chronicleAttached and artIds checking nothing.
  it('finds the modules behind every story and drawing', () => {
    expect(filed.art.length).toBeGreaterThan(0)
    expect(undiscovered(filed)).toStrictEqual([])
  })

  it.each(RULE_NAMES)('%s', (rule) => {
    const breakers = RULES[rule]?.(filed) ?? []
    const gaps = GAPS[rule]?.(filed) ?? breakers

    expect(
      faultsOf(filed.archive, [breakers, gaps], MANIFEST[slug]?.[rule] ?? {}),
    ).toStrictEqual([])
  })
})

// Positive controls: the real data is green, so without these a rule or a
// fault branch that stopped working would pass unseen.
describe('the checks themselves', () => {
  const filed = FILED.find(({ slug }) => slug === 'one-piece')?.filed
  if (filed === undefined) {
    throw new Error('One Piece is not loaded')
  }
  const first = filed.archive.stories.at(0)
  if (first === undefined) {
    throw new Error('One Piece has no story')
  }
  const luffy = 'monkey-d-luffy'

  /** The first character with no story that a test picks. */
  function untold(
    archive: SeriesArchive,
    picks: (entity: Entity) => boolean,
  ): Entity {
    const found = archive.characters.find(
      (entity) => picks(entity) && !holds(archive.dossierOf(entity)?.chronicle),
    )
    if (found === undefined) {
      throw new Error('One Piece tells every such character')
    }
    return found
  }

  it('reports a story that reaches no dossier', () => {
    const stray = { ...filed, chronicles: [{ [luffy]: [{ stray: true }] }] }

    expect(RULES['chronicleAttached']?.(stray)).toStrictEqual([luffy])
  })

  it('reports a featured character with too few stories', () => {
    const { archive } = filed
    const few = archive.characters.filter(
      (entity) =>
        (archive.dossierOf(entity)?.chronicle?.length ?? 0) < FEATURED_STORIES,
    )

    expect(
      RULES['featured']?.({
        ...filed,
        archive: { ...archive, featuredCharacters: few.slice(0, 1) },
      }),
    ).toStrictEqual(few.slice(0, 1).map(({ id }) => id))
  })

  it('reports a featured character who says nothing of what became of them', () => {
    const { archive } = filed
    const silent = {
      ...archive,
      featuredCharacters: archive.characters.filter(({ id }) => id === luffy),
      dossierOf: (entity: Parameters<typeof archive.dossierOf>[0]) => {
        const dossier = archive.dossierOf(entity)
        if (dossier === undefined) {
          return undefined
        }
        const mute = { ...dossier }
        delete mute.status
        return mute
      },
    }

    expect(RULES['featured']?.({ ...filed, archive: silent })).toStrictEqual([
      luffy,
    ])
  })

  it('counts a story only in a medium that tells it', () => {
    const { archive } = filed
    // Told in the manga alone, at a chapter far past the arc: its episode
    // ordering number falls in the arc's window, and must not count there.
    const mangaOnly = {
      ...first,
      character: { ...first.character, id: 'jaygarcia-saturn' },
      gate: {
        ...first.gate,
        revealedAtChapter: Number.MAX_SAFE_INTEGER,
        source: 'chapter' as const,
      },
    }
    const leads = { 'romance-dawn': ['jaygarcia-saturn'] }

    expect(
      RULES['leadsNamed']?.({
        ...filed,
        archive: { ...archive, leads, stories: [mangaOnly] },
      }),
    ).toStrictEqual(['romance-dawn:jaygarcia-saturn'])
  })

  it('reports a lead no story of the arc names', () => {
    const { archive } = filed
    const leads = { 'romance-dawn': ['jaygarcia-saturn'] }

    expect(
      RULES['leadsNamed']?.({ ...filed, archive: { ...archive, leads } }),
    ).toStrictEqual(['romance-dawn:jaygarcia-saturn'])
  })

  it("holds One Piece's chronicles to its leads and seat holders", () => {
    const { archive } = filed
    const must = leadsAndSeats(archive)
    const { id } = untold(archive, (entity) => !must.has(entity.id))
    const alone = { ...archive, leads: {}, features: {} }
    // A past holder counts: the seat passes on, and then falls vacant.
    const seat = {
      ...THRONE,
      holders: [
        { episode: 1, chapter: 1, value: id },
        { episode: 2, chapter: 2, value: luffy },
        { episode: 3, chapter: 3, value: null },
      ],
    }
    const seated = {
      ...alone,
      features: { power: { bodies: [{ ...FIXTURE_BODY, seats: [seat] }] } },
    }

    expect(RULES['chronicle']?.(filed)).not.toContain(id)
    expect(RULES['chronicle']?.({ ...filed, archive: alone })).toStrictEqual([])
    expect(
      RULES['chronicle']?.({
        ...filed,
        archive: { ...alone, leads: { 'romance-dawn': [id] } },
      }),
    ).toStrictEqual([id])
    expect(RULES['chronicle']?.({ ...filed, archive: seated })).toStrictEqual([
      id,
    ])
    // The other series keep every character.
    const as = (slug: string): string[] | undefined =>
      RULES['chronicle']?.({
        ...filed,
        archive: { ...alone, series: { ...archive.series, slug } },
      })
    expect(as('hunter-x-hunter')).toContain(id)
    expect(as('game-of-thrones')).toContain(id)
    expect(
      RULES['chronicle']?.({
        ...filed,
        archive: { ...alone, series: { ...archive.series, slug: 'other' } },
      }),
    ).toContain(id)
  })

  it('reports a drawing the merge drops', () => {
    const shadow = { ...filed, art: [{ [luffy]: [{ d: 'M0 0' }] }] }

    expect(RULES['artIds']?.(shadow)).toStrictEqual([luffy])
  })

  it('reports each kind of fault', () => {
    const { archive } = filed

    expect(
      faultsOf(archive, [[luffy], [luffy, 'nami']], {
        'nami': '#1',
        'nobody-at-all': '#1',
        'gold-roger': '#1',
      }),
    ).toStrictEqual([
      `${luffy}: fill the gap, or waive it with its issue`,
      'nobody-at-all: not in the series',
      'nobody-at-all: complies, drop the waiver',
      'gold-roger: complies, drop the waiver',
    ])
    expect(faultsOf(archive, [[], []], '#1')).toStrictEqual([
      'nothing breaks it: drop the waiver',
    ])
  })
})

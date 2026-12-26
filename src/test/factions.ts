import type { Holding, PowerBody } from '~/data/features'
import { sagaArchive } from '~/data/sagaArchive'
import type { CharacterDossier, Entity, SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { HUNTER_X_HUNTER_SERIES, type Series } from '~/lib/progress/series'
import type { Gated, Source } from '~/lib/progress/spoiler'
import type { CharacterStatus, EntityKind, Stroke } from '~/lib/view/records'

import { type LoadedSeries, loadedSeries } from './series'

/**
 * A small archive of its own with two factions (#2005), under Hunter x
 * Hunter's name so that its groups' labels print: the real factions show no
 * reader every rule. Every fact is told at episode `e` and chapter `2e`, so one number
 * names the point in both media (`chapterOf`).
 *
 * The Phantom Troupe opens at 10 with a crew of two seats, disbanded at 60;
 * the Zoldyck family opens at 40, with no member. Each character shows one
 * rule of who is a member.
 */

/** The chapter that tells what this episode does. */
export const chapterOf = (episode: number): number => episode * 2

const TROUPE_AT = 10
const FAMILY_AT = 40
const SEAT_LOST_AT = 30
const DISBANDED_AT = 60

const gate = (episode: number): Gated => ({
  revealedAtEpisode: episode,
  revealedAtChapter: chapterOf(episode),
})

/** A drawing no other record shares: four strokes, one the accent. */
const strokesOf = (at: number): Stroke[] => [
  { d: `M60 150 L${String(at)} 40 L140 150 Z` },
  { d: `M100 40 L${String(at)} 150`, role: 'soft' },
  { d: 'M70 120 H130', role: 'ambient' },
  { d: 'M92 96 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', role: 'accent' },
]

/** One record of the fixture, met at this episode. */
function recordAt(kind: EntityKind, id: string, episode: number): Entity {
  return {
    id,
    kind,
    name: { en: `Test ${id}`, it: `Prova ${id}` },
    ...gate(episode),
    summary: { en: 'Filed for the tests.', it: 'Solo per i test.' },
    visual: { art: id, tint: 'green' },
  }
}

export const TROUPE: Entity = {
  ...recordAt('faction', 'phantom-troupe', TROUPE_AT),
  name: { en: 'Phantom Troupe', it: 'Brigata Fantasma' },
}
export const FAMILY: Entity = {
  ...recordAt('faction', 'zoldyck-family', FAMILY_AT),
  name: { en: 'Zoldyck family', it: 'Famiglia Zoldick' },
}

/** One affiliation entry: whether it tags the troupe, and how it is told. */
interface Step {
  at: number
  /** The chapter that tells it, when not the episode's own (`chapterOf`). */
  chapter?: number
  /** Whether it tells that they had already left the troupe. */
  former?: true
  source?: Source
  tagged: boolean
}

/** One character: when they are met, and their dated facts. */
interface Member {
  at: number
  id: string
  /** The one medium that tells the character, if one alone does. */
  source?: Source
  status?: [episode: number, status: CharacterStatus][]
  steps: Step[]
}

/** A single entry that tags the troupe from here on. */
const taggedAt = (at: number): Step[] => [{ at, tagged: true }]

/** Met at the first, in the troupe from the second. */
const taggedLater = (at: number, later: number): Step[] => [
  { at, tagged: false },
  { at: later, tagged: true },
]

const MEMBERS: Member[] = [
  // Met in the manga alone, before every faction: only the chapter reader's
  // copy has them, so the later records' handles differ from copy to copy.
  { id: 'bystander', at: 3, source: 'chapter', steps: [] },
  // Met before the troupe is named, in it from 20.
  { id: 'joiner', at: 5, steps: taggedLater(5, 20) },
  // Tagged from the troupe's own gate, and gone at 25.
  { id: 'leaver', at: 10, steps: [...taggedAt(10), { at: 25, tagged: false }] },
  // The first seat until 30, never tagged.
  { id: 'captain', at: 10, steps: [] },
  // The second seat until 30, and a tag that stays.
  { id: 'deputy', at: 10, steps: taggedAt(10) },
  {
    id: 'fallen',
    at: 12,
    steps: taggedAt(12),
    status: [
      [12, 'alive'],
      [28, 'deceased'],
    ],
  },
  {
    id: 'returned',
    at: 12,
    steps: taggedAt(12),
    status: [
      [12, 'alive'],
      [28, 'deceased'],
      [50, 'alive'],
    ],
  },
  { id: 'lost', at: 12, steps: taggedAt(12), status: [[28, 'presumed-dead']] },
  // A member in the manga alone, from 22.
  {
    id: 'reader',
    at: 14,
    steps: [
      { at: 14, tagged: false },
      { at: 22, tagged: true, source: 'chapter' },
    ],
  },
  // Met at 32, revealed as a member at 45.
  { id: 'mole', at: 32, steps: taggedLater(32, 45) },
  // Takes the first seat at 30, before they are met at 33.
  { id: 'heir', at: 33, steps: [] },
  // Met at 34, takes the second seat at 38.
  { id: 'usurper', at: 34, steps: [] },
  // Met at 35, already a member.
  { id: 'recruit', at: 35, steps: taggedAt(35) },
  // A member when met in the anime; in the manga, four chapters later.
  { id: 'split', at: 36, steps: [{ at: 36, chapter: 76, tagged: true }] },
  // The other way round: in the anime, a member five episodes after.
  { id: 'twist', at: 36, steps: [{ at: 41, chapter: 72, tagged: true }] },
  // Met at 37 in both media, a member in the manga alone.
  { id: 'exile', at: 37, steps: [{ at: 37, tagged: true, source: 'chapter' }] },
  // Met at 38, told at 46 to have left long before; at 53 nothing of it.
  {
    id: 'elder',
    at: 38,
    steps: [
      { at: 38, tagged: false },
      { at: 46, former: true, tagged: false },
      { at: 53, tagged: false },
    ],
  },
  // The same, told in the manga alone.
  {
    id: 'legend',
    at: 39,
    steps: [
      { at: 39, tagged: false },
      { at: 46, former: true, source: 'chapter', tagged: false },
    ],
  },
  // Told to have left as they are met, back in it at 51, and out at 55.
  {
    id: 'veteran',
    at: 47,
    steps: [
      { at: 47, former: true, tagged: false },
      { at: 51, tagged: true },
      { at: 55, tagged: false },
    ],
  },
]

function dossierOf({ status, steps }: Member): CharacterDossier {
  return {
    affiliation: steps.map(({ at, chapter, former, source, tagged }) => ({
      episode: at,
      chapter: chapter ?? chapterOf(at),
      value: { en: 'A line.', it: 'Una riga.' },
      ...(tagged && { factions: [TROUPE.id] }),
      ...(former && { formerFactions: [TROUPE.id] }),
      ...(source !== undefined && { source }),
    })),
    log: { en: 'A log.', it: 'Un diario.' },
    role: { en: 'Fighter', it: 'Combattente' },
    ...(status !== undefined && {
      status: status.map(([episode, value]) => ({
        episode,
        chapter: chapterOf(episode),
        value,
      })),
    }),
  }
}

const holding = (episode: number, value: null | string): Holding => ({
  episode,
  chapter: chapterOf(episode),
  value,
})

const CREW: PowerBody = {
  ...gate(TROUPE_AT),
  id: TROUPE.id,
  kind: 'crew',
  description: [
    {
      episode: TROUPE_AT,
      chapter: chapterOf(TROUPE_AT),
      value: { en: 'A gang.', it: 'Una banda.' },
    },
  ],
  ended: gate(DISBANDED_AT),
  seats: [
    {
      told: gate(TROUPE_AT),
      title: { en: 'Test Head', it: 'Capo di prova' },
      holders: [holding(TROUPE_AT, 'captain'), holding(SEAT_LOST_AT, 'heir')],
    },
    {
      told: gate(TROUPE_AT),
      title: { en: 'Test Second', it: 'Secondo di prova' },
      holders: [
        holding(TROUPE_AT, 'deputy'),
        holding(SEAT_LOST_AT, null),
        holding(38, 'usurper'),
      ],
    },
  ],
}

const ENTRIES = [
  recordAt('arc', 'test-arc', 1),
  ...MEMBERS.map(({ at, id, source }) => ({
    ...recordAt('character', id, at),
    ...(source !== undefined && { source }),
  })),
  TROUPE,
  FAMILY,
]

const FACTION_SERIES: Series = {
  ...HUNTER_X_HUNTER_SERIES,
  kinds: ['arc', 'character', 'faction'],
}

/** Both sides of every point the fixture tells, in both media. */
const BOOKMARKS: Bookmark[] = [
  null,
  ...[
    1, 9, 10, 12, 14, 20, 22, 25, 28, 30, 33, 35, 38, 39, 40, 45, 46, 47, 50,
    51, 53, 55, 60,
  ].flatMap((episode): Bookmark[] => [
    { mode: 'episode', episode },
    { mode: 'chapter', chapter: chapterOf(episode) - 1 },
    { mode: 'chapter', chapter: chapterOf(episode) },
  ]),
]

const { core } = sagaArchive({
  featured: [],
  placeDossiers: {},
  redrawings: {},
  sagas: [
    {
      name: { en: 'Test Saga', it: 'Saga di prova' },
      entries: ENTRIES,
      dossiers: Object.fromEntries(
        MEMBERS.map((member) => [member.id, dossierOf(member)]),
      ),
    },
  ],
  series: FACTION_SERIES,
})

export const FACTION_ARCHIVE: SeriesArchive = {
  ...core,
  series: FACTION_SERIES,
  bookmarks: BOOKMARKS,
  drawings: Object.fromEntries(
    ENTRIES.map(({ id }, at) => [id, strokesOf(at)]),
  ),
  features: { ...core.features, power: { bodies: [CREW] } },
  leads: {},
}

/** The fixture as the leak scan reads a series (`leaksOf`). */
export const FACTION_LOADED: LoadedSeries = {
  ...loadedSeries('hunter-x-hunter'),
  archive: FACTION_ARCHIVE,
  bookmarks: BOOKMARKS,
  description: FACTION_SERIES,
}

import { expect } from 'vitest'

import { type Reveal, reveal, sourceOf } from '~/data/reveal'
import type {
  Entity,
  OwnPlaceWords,
  PlaceWords,
  SeriesArchive,
} from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Medium } from '~/lib/progress/spoiler'
import { foldName } from '~/lib/search/fold'
import type { Stroke } from '~/lib/view/records'
import {
  type LoadedSeries as ListedSeries,
  ONE_PIECE_LOADED as ONE_PIECE,
  LOADED_SERIES as SERIES,
} from '~/test/series'

/**
 * The one check the site exists for: nothing in a payload names a record the
 * reader has not reached. `payloads.test.ts` runs it over every page.
 *
 * Walked rather than grepped: a substring search over the serialised payload
 * finds "den" inside a path command and fails on a clean one.
 *
 * A drawing names a record too, so the drawings are checked as well: a
 * covered record's, and a redrawing the reader has not reached (#136, #669).
 *
 * The fog is one series' (`~/data/series`), and every record of every other
 * series is in it at any bookmark: a page of one series never names another.
 */

/** The two keys a payload may spell a record out under. */
const NAMING = new Set(['id', 'name'])

/** Whether a key spells a record out: `id` or `name`. */
const isNaming = (key: string): boolean => NAMING.has(key)

/** Any key at all: a page sends a place word's label under the word's id. */
const anyKey = (): boolean => true

/**
 * Every string a payload could name a record by, however deeply nested: its
 * keys, which is how a map by id (`drawingsFor`) names one, and the strings
 * under the keys `says` picks (`isNaming` for a record).
 */
function named(
  payload: unknown,
  says: (key: string) => boolean,
  found = new Set<string>(),
): Set<string> {
  if (payload !== null && typeof payload === 'object') {
    walkKept(payload, namedKeptBy(says), {
      into: found,
      walk: (own) => {
        namedOwn(payload, says, own)
      },
    })
  }

  return found
}

/** What one level of a payload names, and what each value under it does. */
function namedOwn(
  payload: object,
  says: (key: string) => boolean,
  own: Set<string>,
): void {
  const isList = Array.isArray(payload)
  for (const [key, value] of Object.entries(payload)) {
    if (!isList) {
      own.add(key)
    }
    if (typeof value === 'string' && says(key)) {
      own.add(value)
    }
    named(value, says, own)
  }
}

/**
 * How long a list is before what it holds is kept. A world map's outlines
 * come with every page that draws them, the very same lists each time, and
 * walking their thousands of points on every page made the sweep crawl
 * (#1736): what a list holds is worked out once, by the list itself.
 */
const LONG = 4

/** What a walk finds, kept by the list it was found under. */
interface Kept<T> {
  /** An empty find. */
  fresh: () => T
  kept: WeakMap<object, T>
  /** Adds one find to another. */
  merge: (into: T, from: T) => void
}

/** Where a walk puts what it finds, and the walk of one level. */
interface Walk<T> {
  into: T
  walk: (own: T) => void
}

/**
 * Walks a value into `into`: a list `LONG` or longer once, its find kept
 * by the list and added again each time the same list comes back, and
 * anything else every time.
 */
function walkKept<T>(
  value: object,
  { fresh, kept, merge }: Kept<T>,
  { into, walk }: Walk<T>,
): void {
  if (!Array.isArray(value) || value.length < LONG) {
    walk(into)
    return
  }
  let own = kept.get(value)
  if (own === undefined) {
    own = fresh()
    walk(own)
    kept.set(value, own)
  }
  merge(into, own)
}

/** Adds one set of strings to another. */
function mergeSets(into: Set<string>, from: Set<string>): void {
  for (const string of from) {
    into.add(string)
  }
}

/** What long lists name, by the key test that read them. */
const namedKept = new Map<(key: string) => boolean, Kept<Set<string>>>()

/** The finds kept for one key test. */
function namedKeptBy(says: (key: string) => boolean): Kept<Set<string>> {
  let kept = namedKept.get(says)
  if (kept === undefined) {
    kept = {
      fresh: () => new Set<string>(),
      kept: new WeakMap(),
      merge: mergeSets,
    }
    namedKept.set(says, kept)
  }

  return kept
}

/**
 * The key a searchable record lists what it is matched by under: names and
 * epithets, folded (`~/lib/search/fold`), and never shown.
 */
const MATCHED_BY = 'aliases'

/** Every alias a payload lists for a search, however deeply nested. */
function aliasesIn(payload: unknown, found: string[] = []): string[] {
  if (payload !== null && typeof payload === 'object') {
    walkKept(payload, ALIASES_KEPT, {
      into: found,
      walk: (own) => {
        for (const [key, value] of Object.entries(payload)) {
          const listed =
            key === MATCHED_BY && Array.isArray(value) ? value.map(String) : []
          own.push(...listed)
          aliasesIn(value, own)
        }
      },
    })
  }

  return found
}

/** The aliases each long list lists, once it is walked. */
const ALIASES_KEPT: Kept<string[]> = {
  fresh: () => [],
  kept: new WeakMap(),
  merge: (into, from) => {
    into.push(...from)
  },
}

/**
 * The strings that name a record the reader has not reached, and the records
 * each one names: an id, or a name in either locale.
 *
 * A name a reached record goes by in the same locale is that record's, so it
 * is not a leak: the zombie dog Cerberus is met at 339, Shamrock's sword of
 * the name at 1168. The rule holds for every page, a fruit's too. The ids are
 * still checked, and a payload that sends a record sends its id, so a covered
 * record cannot get through on a shared name.
 */
function fogOf(
  bookmark: Bookmark,
  { entities, series }: SeriesArchive,
  source: Medium | null,
): Map<string, Entity[]> {
  const at = reveal(bookmark, series)
  const namings = namingsIn(entities, source)
  const said = [
    ...entities
      .filter((entity) => !at.sees(entity))
      .map((entity) => ({ entity, name: entity.id })),
    ...LOCALES.flatMap((locale) => unreachedNames(at, locale, namings)),
  ]
  const fog = new Map<string, Entity[]>()
  for (const { entity, name } of said) {
    fog.set(name, [...(fog.get(name) ?? []), entity])
  }

  return fog
}

/** A name a record goes by, with the record. */
interface RecordName {
  entity: Entity
  name: string
}

/** One of a record's namings (`namingsOf`), with the record. */
interface Naming {
  entity: Entity
  naming: Entity
}

/** Every naming of every record, in the copy of this source. */
function namingsIn(entities: Entity[], source: Medium | null): Naming[] {
  return entities.flatMap((entity) =>
    namingsOf(entity, source).map((naming) => ({ entity, naming })),
  )
}

/**
 * The names in one locale that a reader has not reached, each with its
 * record, less any a reached record goes by.
 */
function unreachedNames(
  at: Reveal,
  locale: Locale,
  namings: Naming[],
): RecordName[] {
  const taken = reachedNames(at, locale, namings)

  return namings
    .filter(({ naming }) => !at.sees(naming))
    .map(({ entity, naming }) => ({ entity, name: naming.name[locale] }))
    .filter(({ name }) => !taken.has(name))
}

/**
 * A record's anime name as a record of its own (`Entity.episodeName`): an
 * episode reader reaches it with the record, a chapter reader at the chapter
 * the manga says it, never before the record's own. Its id tells it apart.
 */
export function laterNameOf(entity: Entity): Entity | undefined {
  const later = entity.episodeName
  if (later === undefined) {
    return undefined
  }

  const alias: Entity = {
    ...entity,
    id: `${entity.id}:episodeName`,
    name: later.name,
    revealedAtChapter: Math.max(entity.revealedAtChapter, later.chapter),
  }
  // The name facts describe the record's own name, not this one.
  delete alias.commonWord
  delete alias.nameSaidAt
  delete alias.shortNames

  return alias
}

/**
 * Each name a record goes by, as a record gated where a reader reaches it.
 * The anime never says the name a record it renames is filed under, so a
 * payload of an episode reader's copy never says that one (`~/data/source`):
 * the sweep holds the rule both ways. A copy of no source, every name.
 */
function namingsOf(entity: Entity, source: Medium | null = null): Entity[] {
  const later = laterNameOf(entity)
  if (later === undefined) {
    return [entity]
  }

  const own =
    source === 'episode' ?
      { ...entity, revealedAtChapter: Infinity, revealedAtEpisode: Infinity }
    : entity
  return [own, later]
}

/**
 * The fog an alias is checked against: a covered record's names, folded the
 * way a search folds them. An alias carries no locale, so a folded name is
 * taken when a reached record goes by it in either one.
 */
function foldedFogOf(
  bookmark: Bookmark,
  { entities, series }: SeriesArchive,
  source: Medium | null,
): Map<string, Entity[]> {
  const at = reveal(bookmark, series)
  const folded = (naming: Entity): string[] =>
    LOCALES.map((locale) => foldName(naming.name[locale]))
  const namings = namingsIn(entities, source)
  const taken = new Set(
    namings.flatMap(({ naming }) => (at.sees(naming) ? folded(naming) : [])),
  )
  const fog = new Map<string, Entity[]>()

  for (const { entity, naming } of namings) {
    const said =
      at.sees(naming) ? [] : folded(naming).filter((name) => !taken.has(name))
    const names = new Set(said)
    for (const name of names) {
      fog.set(name, [...(fog.get(name) ?? []), entity])
    }
  }

  return fog
}

/** A record's names in every locale, folded the way a search folds them. */
function fold(entity: Entity): string[] {
  return [
    ...new Set(
      namingsOf(entity).flatMap((naming) =>
        LOCALES.map((locale) => foldName(naming.name[locale])),
      ),
    ),
  ]
}

/** The names the records a reader has reached go by in one locale. */
function reachedNames(
  at: Reveal,
  locale: Locale,
  namings: Naming[],
): Set<string> {
  return new Set(
    namings
      .filter(({ naming }) => at.sees(naming))
      .map(({ naming }) => naming.name[locale]),
  )
}

/** A drawing as one string: each stroke's path and transform, in order. */
function drawingKey(strokes: Stroke[]): string {
  return strokes
    .map((stroke) => `${stroke.d}|${stroke.transform ?? ''}`)
    .join('\n')
}

/** Whether a value is a drawing's strokes: a list of paths, not empty. */
function isDrawing(value: unknown): value is Stroke[] {
  return (
    Array.isArray(value)
    && value.length > 0
    && value.every(
      (stroke: unknown) =>
        typeof stroke === 'object'
        && stroke !== null
        && 'd' in stroke
        && typeof stroke.d === 'string',
    )
  )
}

/** Every drawing a payload carries, however deeply nested, as its key. */
function drawnIn(payload: unknown, found = new Set<string>()): Set<string> {
  if (isDrawing(payload)) {
    found.add(drawingKey(payload))
  } else if (payload !== null && typeof payload === 'object') {
    walkKept(payload, DRAWN_KEPT, {
      into: found,
      walk: (own) => {
        for (const value of Object.values(payload)) {
          drawnIn(value, own)
        }
      },
    })
  }

  return found
}

/** The drawings each long list carries, once it is walked. */
const DRAWN_KEPT: Kept<Set<string>> = {
  fresh: () => new Set<string>(),
  kept: new WeakMap(),
  merge: mergeSets,
}

/** One drawing of a record: its key, and whether the reader may see it. */
interface Drawn {
  entity: Entity
  key: string
  seen: boolean
}

/**
 * A record's drawings, the first and every redrawing, each seen once the
 * reader passes its gate. A redrawing's gate is already the later of its own
 * and its record's (`datedOf`), so a covered record's are all unseen.
 */
function drawingsOf(
  entity: Entity,
  at: Reveal,
  { drawings, redrawn }: SeriesArchive,
): Drawn[] {
  const drawing = drawings[entity.visual.art]
  const first = drawing === undefined ? [] : [{ gate: entity, value: drawing }]

  return [...first, ...redrawn(entity)].map(({ gate, value }) => ({
    entity,
    key: drawingKey(value),
    seen: at.sees(gate),
  }))
}

/**
 * The drawings a reader at this bookmark may not see, and the records each
 * belongs to: every drawing of a covered record, and the redrawings of an
 * open one the reader has not reached. Whole drawings, not strokes: a wave
 * or a shadow is in hundreds of them. A drawing the reader may see is never
 * fog, whoever else it belongs to: a feature that comes and goes returns to
 * the very first drawing.
 */
function drawnFogOf(
  bookmark: Bookmark,
  archive: SeriesArchive,
): Map<string, Entity[]> {
  const at = reveal(bookmark, archive.series)
  // A season's heading files no record but has a drawing of its own (#1601),
  // which its page shows from the season's first episode (#2002).
  const headings = archive.arcs.filter(
    (arc) => archive.getEntity(arc.id) === undefined,
  )
  const pages = archive.seasonPages ?? []
  const all = [...archive.entities, ...headings, ...pages].flatMap((entity) =>
    drawingsOf(entity, at, archive),
  )
  const shown = new Set(all.filter(({ seen }) => seen).map(({ key }) => key))
  const fog = new Map<string, Entity[]>()

  for (const { entity, key } of all) {
    if (!shown.has(key)) {
      fog.set(key, [...(fog.get(key) ?? []), entity])
    }
  }

  return fog
}

/**
 * A word no place is filed under, as the record it names: no page has a
 * reason to say it at any bookmark, so it is reported as itself.
 */
function unfiledWord(word: string): Entity {
  return {
    id: `place-words/${word}`,
    kind: 'place',
    name: { en: word, it: word },
    revealedAtChapter: Infinity,
    revealedAtEpisode: Infinity,
    summary: { en: '', it: '' },
    visual: { art: '', tint: 'ivory' },
  }
}

/**
 * The place words of a series that labels them itself, as fog: a region or
 * a form, its id and its label in every locale, is open from the first open
 * place filed under it and absent from every payload before that. Each
 * names the places filed under it, all covered, and a word no place is
 * filed under is fog at every bookmark. A series its copy labels (One
 * Piece) ships its forms with every page, so it has none; its seas' names
 * have their own sweep (`a sea name` in `~/server/archive/payloads.test`).
 */
function wordFogOf(
  bookmark: Bookmark,
  { archive }: ListedSeries,
  words: PlaceWords,
): Map<string, Entity[]> {
  const fog = new Map<string, Entity[]>()
  if (words.dictionary) {
    return fog
  }

  const at = reveal(bookmark, archive.series)
  for (const { filed, owners, said } of wordsFiled(archive, words)) {
    if (filed.every((place) => !at.sees(place))) {
      for (const string of said) {
        fog.set(string, [...(fog.get(string) ?? []), ...owners])
      }
    }
  }

  return fog
}

/** One region or form of a series' own words, with what files and names it. */
interface WordFiled {
  filed: Entity[]
  owners: Entity[]
  said: string[]
}

/**
 * Each region and form of a series' own words: what says it, its id and its
 * label in every locale, the places filed under it, and the records a leak
 * of it names: those places, or the word itself when none is filed.
 */
function wordsFiled(archive: SeriesArchive, words: OwnPlaceWords): WordFiled[] {
  const tables = [
    ['region', words.regions],
    ['form', words.forms],
  ] as const

  return tables.flatMap(([field, labels]) => {
    return Object.entries(labels).map(([word, label]) => {
      const filed = archive.places.filter(
        (place) => archive.placeDossierOf(place)?.[field] === word,
      )

      return {
        filed,
        owners: filed.length === 0 ? [unfiledWord(word)] : filed,
        said: [word, ...LOCALES.map((locale) => label[locale])],
      }
    })
  })
}

/**
 * What names a covered record: its strings, as written and as folded, and
 * its drawings.
 */
interface Fog {
  drawn: Map<string, Entity[]>
  folded: Map<string, Entity[]>
  plain: Map<string, Entity[]>
}

/**
 * What names a record of another series, as `slug/id`: its strings, as
 * written and as folded, and its drawings, at any bookmark.
 */
type Foreign = Record<keyof Fog, Map<string, string[]>>

const KINDS = ['plain', 'folded', 'drawn'] as const

/** Each string a series' records go by, with the `slug/id` of every one. */
function wordsOf(
  { archive, slug }: ListedSeries,
  strings: (entity: Entity) => string[],
): Map<string, string[]> {
  const by = new Map<string, string[]>()
  for (const entity of archive.entities) {
    const words = new Set(strings(entity))
    for (const word of words) {
      by.set(word, [...(by.get(word) ?? []), `${slug}/${entity.id}`])
    }
  }

  return by
}

/** What a series' records go by: ids, names, folded names, drawings. */
function goesBy(
  series: ListedSeries,
  names: (entity: Entity) => boolean = () => true,
): Foreign {
  const nobody = reveal(null, series.archive.series)

  return {
    drawn: wordsOf(series, (entity) =>
      drawingsOf(entity, nobody, series.archive).map(({ key }) => key),
    ),
    folded: wordsOf(series, (entity) => (names(entity) ? fold(entity) : [])),
    plain: wordsOf(series, (entity) => [
      entity.id,
      ...(names(entity) ? LOCALES.map((locale) => entity.name[locale]) : []),
    ]),
  }
}

/**
 * Whether a record goes by its series' own name (Harry Potter), which is
 * public: the hub, the address and the credits say it at every bookmark.
 */
function isNamesake(entity: Entity, { archive }: ListedSeries): boolean {
  return LOCALES.every(
    (locale) => entity.name[locale] === archive.series.name[locale],
  )
}

/**
 * Records whose name is another thing's in another series, as `slug/id`.
 * Crabbe is "Tiger" in Italian: a Zodiac's codename in Hunter x Hunter, and
 * part of Fisher Tiger's name in One Piece. One Piece's Ginny shares her name
 * with Ginny Weasley, whom the stories call by it. Their ids and drawings still
 * count.
 */
const HOMONYMS = new Set(['harry-potter/crabbe', 'one-piece/ginny'])

/**
 * Whether another series' page that says this record's name says the record:
 * not when the name is its series' own, nor when it is a homonym.
 */
function namesAbroad(entity: Entity, series: ListedSeries): boolean {
  return (
    !isNamesake(entity, series) && !HOMONYMS.has(`${series.slug}/${entity.id}`)
  )
}

/**
 * Everything the other series' records go by, less what this series' own
 * records go by too: a name both series use is this series' word, and its
 * own fog judges it.
 */
function foreignTo(series: ListedSeries, list: ListedSeries[]): Foreign {
  const own = goesBy(series)
  const theirs = list
    .filter(({ slug }) => slug !== series.slug)
    .map((other) => goesBy(other, (entity) => namesAbroad(entity, other)))
  const kept = (kind: keyof Fog): Map<string, string[]> => {
    const all = new Map<string, string[]>()
    const entries = theirs.flatMap((words) => [...words[kind]])
    for (const [word, ids] of entries) {
      if (!own[kind].has(word)) {
        all.set(word, [...(all.get(word) ?? []), ...ids])
      }
    }

    return all
  }

  return { drawn: kept('drawn'), folded: kept('folded'), plain: kept('plain') }
}

/** The words a payload says, each checked against its own fog. */
function leakedIn(
  said: Set<string>,
  fog: Map<string, Entity[]>,
  excused: (entity: Entity) => boolean,
): Entity[] {
  return [...said].flatMap((word) => {
    const covered = fog.get(word) ?? []

    return covered.every((entity) => !excused(entity)) ? covered : []
  })
}

/** A bookmark's fog, and its place words'. */
interface Fogged {
  fog: Fog
  wordFog: Map<string, Entity[]>
}

/** The fog at a bookmark, for a payload of this source's copy. */
function foggedAt(
  series: ListedSeries,
  bookmark: Bookmark,
  source: Medium | null,
): Fogged {
  return {
    fog: {
      drawn: drawnFogOf(bookmark, series.archive),
      folded: foldedFogOf(bookmark, series.archive, source),
      plain: fogOf(bookmark, series.archive, source),
    },
    wordFog: wordFogOf(bookmark, series, series.placeWords),
  }
}

/** How one payload is checked, past the bookmark its fog is for. */
export interface LeakOptions {
  /**
   * The bookmark whose copy drew the payload and names its records
   * (`~/data/source`): the fog's own by default. A page drawn with no
   * bookmark says the filed names, unless it is a one-source record's,
   * drawn from that source's copy (`drawnFor` in `~/test/visitor`).
   */
  drawnFor?: Bookmark
  /** What the page says by design. */
  excused?: (entity: Entity) => boolean
}

/**
 * The leak check of one series: the ids of the records the reader at this
 * bookmark has not reached, or does not have at all (`Reveal.has`: a record
 * of the other source), that a payload of the series names, and, as
 * `slug/id`, the records of any other series it names. A string a page says
 * by design (`excused`) is not a leak, whichever other record of the series
 * goes by it too; nothing excuses another series' record. The other series
 * are the list's (`~/data/series`), or a test's own.
 */
export function leaksOf(
  series: ListedSeries,
  list: ListedSeries[] = SERIES,
): (payload: unknown, bookmark: Bookmark, options?: LeakOptions) => string[] {
  // Both kept for this series and list alone, so a test's own series never
  // reads another's. One fog per bookmark: a sweep asks for the same one many
  // times over, and so one place-word fog: rebuilt for every payload, it was
  // most of Hunter x Hunter's sweep (#1177). The foreign words do not depend
  // on the bookmark.
  const fogs = new Map<string, Fogged>()
  let foreign: Foreign | undefined

  const foggedFor = (
    bookmark: Bookmark,
    drawnFor: Bookmark = bookmark,
  ): Fogged => {
    const source = sourceOf(drawnFor)
    const key = JSON.stringify([bookmark, source])
    const fogged = fogs.get(key) ?? foggedAt(series, bookmark, source)
    fogs.set(key, fogged)
    return fogged
  }

  return (payload, bookmark, { drawnFor, excused = () => false } = {}) => {
    const { fog, wordFog } = foggedFor(bookmark, drawnFor)
    foreign ??= foreignTo(series, list)

    const words = {
      drawn: drawnIn(payload),
      folded: new Set(aliasesIn(payload)),
      plain: named(payload, isNaming),
    }
    // A record of the source the reader does not count in is never said on
    // purpose: no page names it by design, as it does an arc.
    const at = reveal(bookmark, series.archive.series)
    const excusable = (entity: Entity): boolean =>
      at.has(entity) && excused(entity)
    const found = new Set<string>()
    // A place word names the places filed under it, excused as they are: a
    // place lifted from the fog brings its own words.
    const said = wordFog.size === 0 ? new Set<string>() : named(payload, anyKey)
    for (const { id } of leakedIn(said, wordFog, excusable)) {
      found.add(id)
    }
    for (const kind of KINDS) {
      const theirs = foreign[kind]
      const crossed = [...words[kind]].flatMap((word) => theirs.get(word) ?? [])
      const ids = [
        ...leakedIn(
          words[kind],
          fog[kind],
          (entity) =>
            excusable(entity)
            || (kind !== 'drawn' && isNamesake(entity, series)),
        ).map(({ id }) => id),
        ...crossed,
      ]
      for (const id of ids) {
        found.add(id)
      }
    }

    return [...found]
  }
}

/** One Piece's leak check (`leaksOf`), which most tests ask. */
export const leaksIn = leaksOf(ONE_PIECE)

/** Nothing in a payload may name a record the reader has not reached. */
export function saysNothing(payload: unknown, bookmark: Bookmark): void {
  expect(leaksIn(payload, bookmark)).toStrictEqual([])
}

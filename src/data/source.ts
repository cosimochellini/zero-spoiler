import type { Gated, Medium } from '~/lib/progress/spoiler'

import {
  type Eater,
  type ReaderArchive,
  type ReaderPlaceDossier,
  withFeatures,
} from './features'
import { toldIn } from './reveal'
import { shelvesOf } from './shelves'
import type {
  BookSection,
  CharacterDossier,
  Entity,
  SeriesArchive,
} from './types'

/**
 * The archive as one source tells it.
 *
 * A record of one source only (`Entity.source`) does not exist for a reader
 * of the other: it is not sent open, not covered, not counted and not given a
 * handle. Filtering each page for it would leave the next page to forget, so
 * the archive a reader is handed (`~/server/archive/reader.server`) is this
 * copy instead, with every list and every lookup already without it. A
 * handle is numbered within the copy too, so a gap in the numbering cannot
 * say that something was left out.
 *
 * A fact of one source only is gated rather than filtered: its gate carries
 * the source (`gateOf`), and `reveal(bookmark, series).sees` never opens it
 * for the other. Relationship snapshots use the same dated-field gate; their
 * people are resolved through this copy's filtered `getCharacter`, so a
 * snapshot cannot reintroduce a person the reader's source does not have.
 * Except a fruit's eaters and an ability's users, which their pages cover
 * one by one: one the reader does not have is left out, by the gate of the entry that names
 * it, which carries the eater's source as well as its own.
 *
 * A link two entries tell, the first of one source only (`earliestOf`), and a
 * fruit named so (`openedBy`), keep one gate for both copies: each unit's
 * threshold from the first entry its source tells. So a covered eater or
 * fruit carries, in the unit its reader does not count in, a number taken
 * from the other source. It is never printed and names nothing.
 *
 * `null` is the copy for a reader with no bookmark, who counts in neither
 * source and so has neither kind.
 */

/** Each archive's copies, built once per source and kept with the archive. */
const copies = new WeakMap<SeriesArchive, Map<Medium | null, ReaderArchive>>()

/**
 * The archive without the records of the source it is not, every feature
 * slice filled (`withFeatures`), as the server reads it.
 */
export function archiveIn(
  archive: SeriesArchive,
  source: Medium | null,
): ReaderArchive {
  const bySource =
    copies.get(archive) ?? new Map<Medium | null, ReaderArchive>()
  copies.set(archive, bySource)

  let copy = bySource.get(source)
  if (copy === undefined) {
    copy = copyIn(withFeatures(archive), source)
    bySource.set(source, copy)
  }

  return copy
}

/**
 * A record as a copy names it. One the anime names otherwise goes by that
 * name in an episode reader's copy, and by its own in any other; no copy
 * carries the other name, so a chapter reader's payload never holds the
 * anime's. Every field of a copy that hands out a record names it so, a
 * story's subject and a place's native too, so no page resolves a name by
 * hand (#2048).
 */
function namedIn(source: Medium | null): (entity: Entity) => Entity {
  return (entity) => {
    const { episodeName, ...own } = entity
    if (episodeName === undefined) {
      return entity
    }

    return source === 'episode' ? { ...own, name: episodeName.name } : own
  }
}

/**
 * Whether a copy holds a record. A record both media tell whose page is drawn
 * in one medium with no bookmark (`pageSourceOf`, #2599) is, like a record of
 * one source, in no copy for a reader of neither.
 */
function holderOf(
  archive: ReaderArchive,
  source: Medium | null,
): (entity: Entity) => boolean {
  return (entity) =>
    toldIn(entity, source)
    && (source !== null || archive.pageSourceOf(entity) === undefined)
}

/** Builds one copy; `archiveIn` keeps it. */
function copyIn(archive: ReaderArchive, source: Medium | null): ReaderArchive {
  const has = (gated: Gated): boolean => toldIn(gated, source)
  const holds = holderOf(archive, source)
  const named = namedIn(source)
  const kept = (entities: Entity[]): Entity[] => {
    const result: Entity[] = []
    for (const entity of entities) {
      if (holds(entity)) {
        result.push(named(entity))
      }
    }
    return result
  }
  const found = (entity: Entity | undefined): Entity | undefined =>
    entity !== undefined && holds(entity) ? named(entity) : undefined

  return {
    ...archive,
    entities: kept(archive.entities),
    characters: kept(archive.characters),
    featuredCharacters: kept(archive.featuredCharacters),
    arcs: kept(archive.arcs),
    chart: kept(archive.chart),
    fruits: kept(archive.fruits),
    places: kept(archive.places),
    ships: kept(archive.ships),
    // A chapter reader's shelves are the manga's own: each character under
    // the arc at its chapter, the arc its page's debut and the arc pages
    // name (`arcTableOf`, #2061), not the anime's shelf it was filed under.
    bookSections:
      source === 'chapter' || source === 'film' ?
        shelvesOf(kept(archive.arcs), kept(archive.characters), source)
      : shelvedIn(archive.bookSections, { has, named, project: kept }),
    sagas: archive.sagas.map((saga) => ({
      ...saga,
      entries: kept(saga.entries),
    })),
    // The seasons' pages are the show's: the books get none (#2002).
    ...(archive.seasonPages !== undefined
      && source !== null
      && source !== 'episode' && { seasonPages: [] }),
    stories: relinked(archive.stories, (filed) => {
      const character = found(filed.character)
      return character === undefined ? undefined : { ...filed, character }
    }),
    timelines: relinked(archive.timelines, (owned) => {
      const owner = found(owned.owner)
      return owner === undefined ? undefined : { ...owned, owner }
    }),
    // A log or a place's met list one medium alone tells (#2599).
    dossierOf: (entity) => loggedIn(archive.dossierOf(entity), source),
    placeDossierOf: (entity) => metIn(archive.placeDossierOf(entity), source),
    nativesOf: (id) => toldOf(archive.nativesOf(id), has, named),
    getCharacter: (id) => found(archive.getCharacter(id)),
    getEntity: (id) => found(archive.getEntity(id)),
    getFruit: (id) => found(archive.getFruit(id)),
    getPlace: (id) => found(archive.getPlace(id)),
    getShip: (id) => found(archive.getShip(id)),
    fruitsOfForm: (form) => kept(archive.fruitsOfForm(form)),
    eatersOf: (id) => toldOf(archive.eatersOf(id), has, named),
    abilities: kept(archive.abilities),
    getAbility: (id) => found(archive.getAbility(id)),
    usersOf: (id) => toldOf(archive.usersOf(id), has, named),
  }
}

/**
 * A character's dossier as a copy tells it: an episode reader's copy reads
 * the `episodeLog` as its log, where one is filed, and no copy carries it
 * under its own name, so no other reader's payload holds it.
 */
function loggedIn(
  dossier: CharacterDossier | undefined,
  source: Medium | null,
): CharacterDossier | undefined {
  if (dossier?.episodeLog === undefined) {
    return dossier
  }
  const { episodeLog, ...own } = dossier
  if (source === null) {
    // A reader of neither medium has no log of the record's own: its page
    // is drawn in the books' copy (`pageSourceOf`).
    return undefined
  }

  return source === 'episode' ? { ...own, log: episodeLog } : own
}

/**
 * A place's dossier as a copy tells it: without the records `filedHereIn`
 * gives to the other medium, and without `filedHereIn` itself.
 */
function metIn(
  dossier: ReaderPlaceDossier | undefined,
  source: Medium | null,
): ReaderPlaceDossier | undefined {
  if (dossier?.filedHereIn === undefined) {
    return dossier
  }
  const { filedHereIn, ...own } = dossier

  return {
    ...own,
    filedHere: own.filedHere.filter((id) => {
      const only = filedHereIn[id]

      return only === undefined || only === source
    }),
  }
}

/**
 * What carries a record (a story, a timeline), each with the record as the
 * copy gives it (`link`), less those whose record the copy does not have.
 */
function relinked<T>(items: T[], link: (item: T) => T | undefined): T[] {
  const result: T[] = []
  for (const item of items) {
    const linked = link(item)
    if (linked !== undefined) {
      result.push(linked)
    }
  }
  return result
}

/**
 * A record's users (a fruit's eaters, an ability's users, a place's natives)
 * as a copy tells them: those its source has, each by the name the copy gives
 * them.
 */
function toldOf<T extends Eater>(
  users: T[],
  has: (gated: Gated) => boolean,
  named: (entity: Entity) => Entity,
): T[] {
  const told: T[] = []
  for (const user of users) {
    if (has(user.gate)) {
      told.push({ ...user, entity: named(user.entity) })
    }
  }
  return told
}

/** How a copy keeps, names and projects the records on its shelves. */
interface Shelving {
  has: (entity: Entity) => boolean
  named: (entity: Entity) => Entity
  project: (entities: Entity[]) => Entity[]
}

/**
 * The shelves without the other source's records. A character shelved under
 * an arc this source does not tell moves to the shelf before it, the nearest
 * one kept: the rule's own answer unless a told arc between the two has no
 * shelf of its own. A shelf left empty is left out, as in
 * `~/data/series/one-piece/characters`. A first arc of one source only that
 * shelves characters of both has no shelf before it and none that would not
 * open after them, so it throws rather than shelve them wrong.
 */
function shelvedIn(
  sections: BookSection[],
  { has, named, project }: Shelving,
): BookSection[] {
  const shelves: BookSection[] = []
  for (const { arc, characters } of sections) {
    const kept = project(characters)
    const last = shelves.at(-1)
    if (has(arc)) {
      shelves.push({ arc: named(arc), characters: kept })
    } else if (last !== undefined) {
      last.characters.push(...kept)
    } else if (kept.length > 0) {
      throw new Error(
        `${arc.id} opens the shelves but one source alone tells it`,
      )
    }
  }

  return shelves.filter((shelf) => shelf.characters.length > 0)
}

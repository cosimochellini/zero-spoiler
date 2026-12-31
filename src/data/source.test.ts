import { describe, expect, it } from 'vitest'

import type { ReaderArchive } from '~/data/features'
import { archiveIn } from '~/data/source'
import type { Entity, LocalizedText, SeriesArchive } from '~/data/types'
import type { Source } from '~/lib/progress/spoiler'
import type { FruitForm } from '~/lib/view/records'
import { LOADED_SERIES, loadedSeries } from '~/test/series'

/** Every lookup of a copy that takes a record's id. */
type IdLookup = {
  [K in keyof ReaderArchive]-?: ReaderArchive[K] extends (
    (id: string) => unknown
  ) ?
    K
  : never
}[keyof ReaderArchive]

/**
 * Each lookup the walk asks for every id. A lookup added to the archive and
 * not listed here fails to compile, so no new way of handing out a record
 * escapes the walk.
 */
const LOOKUPS: Record<IdLookup, (copy: ReaderArchive, id: string) => unknown> =
  {
    chartPointOf: (copy, id) => copy.chartPointOf(id),
    eatersOf: (copy, id) => copy.eatersOf(id),
    getAbility: (copy, id) => copy.getAbility(id),
    getCharacter: (copy, id) => copy.getCharacter(id),
    getEntity: (copy, id) => copy.getEntity(id),
    getFruit: (copy, id) => copy.getFruit(id),
    getPlace: (copy, id) => copy.getPlace(id),
    getShip: (copy, id) => copy.getShip(id),
    nativesOf: (copy, id) => copy.nativesOf(id),
    regionsFor: (copy, id) => copy.regionsFor([id]),
    usersOf: (copy, id) => copy.usersOf(id),
  }

const FORMS: FruitForm[] = ['logia', 'paramecia', 'zoan']

/** Whether a value is a record: what the copy names. */
function isEntity(value: object): value is Entity {
  return (
    'id' in value
    && 'kind' in value
    && 'name' in value
    && 'revealedAtEpisode' in value
  )
}

/**
 * Every record a copy hands out, however it is reached: its lists, the
 * records inside its stories, natives, timelines and shelves, and what each
 * lookup returns for every id the archive files.
 */
function entitiesIn(copy: ReaderArchive, ids: string[]): Entity[] {
  const found: Entity[] = []
  const seen = new WeakSet<object>()
  const walk = (value: unknown): void => {
    if (value === null || typeof value !== 'object' || seen.has(value)) {
      return
    }
    seen.add(value)
    if (isEntity(value)) {
      found.push(value)
    }
    for (const inner of Object.values(value)) {
      walk(inner)
    }
  }

  walk(copy)
  for (const id of ids) {
    for (const lookup of Object.values(LOOKUPS)) {
      walk(lookup(copy, id))
    }
  }
  for (const form of FORMS) {
    walk(copy.fruitsOfForm(form))
  }

  return found
}

/** The name a copy of this source gives a record, by its filed fields. */
function nameIn(entity: Entity, source: null | Source): LocalizedText {
  return source === 'episode' && entity.episodeName !== undefined ?
      entity.episodeName.name
    : entity.name
}

const COPIES = LOADED_SERIES.flatMap(({ archive, slug }) =>
  ([null, 'chapter', 'episode'] as const).map((source) => ({
    archive,
    slug,
    source,
  })),
)

describe('a reader’s copy', () => {
  it.each(COPIES)(
    'names every record it hands out as its medium does, in $slug for $source',
    ({ archive, source }) => {
      const filed = new Map(
        archive.entities.map((entity) => [entity.id, entity]),
      )
      const copy = archiveIn(archive, source)
      const ids = archive.entities.map(({ id }) => id)
      const wrong = entitiesIn(copy, ids).filter((entity) => {
        const own = filed.get(entity.id)
        const named =
          own === undefined
          || JSON.stringify(entity.name) === JSON.stringify(nameIn(own, source))
        return !named || 'episodeName' in entity
      })

      expect([...new Set(wrong.map(({ id }) => id))]).toStrictEqual([])
    },
  )
})

/** The anime's name for a record in `renamedIn`, in both locales. */
const ANIME_NAME = { en: 'Anime name', it: 'Nome dell’anime' }

/** A record renamed by the anime from chapter 1. */
function renamed(entity: Entity): Entity {
  return { ...entity, episodeName: { chapter: 1, name: ANIME_NAME } }
}

/**
 * Hunter x Hunter with its first shelf's arc renamed and one renamed native
 * of Whale Island: no record the archive files reaches either field yet, so
 * the walk above cannot see them.
 */
function renamedIn(filed: SeriesArchive): SeriesArchive {
  const [first, ...rest] = filed.bookSections
  const native = filed.getCharacter('gon-freecss')
  if (first === undefined || native === undefined) {
    throw new Error('Hunter x Hunter shelves no arc or files no Gon')
  }

  return {
    ...filed,
    bookSections: [{ ...first, arc: renamed(first.arc) }, ...rest],
    nativesOf: (id) =>
      id === 'whale-island' ? [{ entity: renamed(native), gate: native }] : [],
  }
}

describe('a reader’s copy of a renamed native and shelf', () => {
  const archive = renamedIn(loadedSeries('hunter-x-hunter').archive)
  const nativeName = (source: Source): LocalizedText | undefined =>
    archiveIn(archive, source).nativesOf('whale-island')[0]?.entity.name
  const shelfName = (source: Source): LocalizedText | undefined =>
    archiveIn(archive, source).bookSections[0]?.arc.name

  it('names them as the anime does for an episode reader', () => {
    expect(nativeName('episode')).toStrictEqual(ANIME_NAME)
    expect(shelfName('episode')).toStrictEqual(ANIME_NAME)
  })

  it('names them by their own names for a chapter reader', () => {
    expect(nativeName('chapter')).toStrictEqual({
      en: 'Gon Freecss',
      it: 'Gon Freecss',
    })
    expect(shelfName('chapter')).not.toStrictEqual(ANIME_NAME)
  })
})

describe('a place that meets a record in one medium', () => {
  const filed = loadedSeries('harry-potter').archive
  const met = (source: 'chapter' | 'episode' | 'film' | null): string[] => {
    const archive: SeriesArchive = {
      ...filed,
      placeDossierOf: (entity) => {
        const dossier = filed.placeDossierOf(entity)

        return dossier === undefined ? undefined : (
            { ...dossier, filedHereIn: { 'severus-snape': 'film' } }
          )
      },
    }
    const copy = archiveIn(archive, source)
    const hall = filed.places.filter(({ id }) => id === 'great-hall')

    return hall.flatMap((place) => copy.placeDossierOf(place)?.filedHere ?? [])
  }

  it('files it there for that medium’s readers alone', () => {
    expect(met('film')).toStrictEqual(['severus-snape'])
    expect(met('chapter')).toStrictEqual([])
    expect(met('episode')).toStrictEqual([])
    expect(met(null)).toStrictEqual([])
  })
})

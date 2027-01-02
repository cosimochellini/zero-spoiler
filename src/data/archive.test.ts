import { byNumber, byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { vouches } from '~/data/chapterTable'
import type { PowerBody } from '~/data/features'
import { gateKey, toldIn } from '~/data/reveal'
import { archiveIn } from '~/data/source'
import type {
  Dated,
  Entity,
  Field,
  FiledStory,
  LocalizedText,
  SeriesArchive,
  Timeline,
  Visit,
} from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import {
  type Gated,
  type Medium,
  type Source,
  thresholdIn,
} from '~/lib/progress/spoiler'
import { markedIds, tokenize } from '~/lib/prose/markers'
import { KEYED_SCENES } from '~/test/keyedScenes'
import { expectedOf, LOADED_SERIES } from '~/test/series'

/**
 * The data rules that keep a series' dated facts spoiler-safe, run for every
 * series filed: the engine derives the facts the same way for each
 * (`./dated`, `./shelves`), so each is held to the same rules. A rule about
 * one series' own words or editorial choices stays in its folder.
 */

/** The fields every series may file; the rest come with a feature. */
const CORE_FIELDS = new Set<Field>([
  'affiliation',
  'chronicle',
  'epithet',
  'origin',
  'redrawing',
  'relationships',
  'role',
  'status',
])

/** The fields a series may file: the core, and those of its features. */
function allowedFields(archive: SeriesArchive): Set<Field> {
  const { features } = archive.series
  const allowed = new Set(CORE_FIELDS)
  if (features.bounty) {
    allowed.add('bounty')
  }
  if (features.fruits) {
    allowed.add('devilFruit')
  }
  if (features.nen) {
    allowed.add('nen')
  }
  if (archive.series.kinds.includes('ability')) {
    allowed.add('ability')
  }
  if (archive.features.ships !== undefined) {
    allowed.add('fate')
  }

  return allowed
}

/** One dated entry, with its record and a label for a failure to name. */
interface DatedCase {
  entry: Dated<unknown>
  label: string
  owner: Entity
}

/** Every dated entry of an archive, flattened out of its timelines. */
function datedCases(archive: SeriesArchive): DatedCase[] {
  return archive.timelines.flatMap(({ owner, timeline }) =>
    timeline.map((entry) => ({
      entry,
      label: `${owner.id} @${String(entry.episode)}`,
      owner,
    })),
  )
}

/** One of a character's dossier timelines, named by character and field. */
interface TimelineCase<T> {
  character: Entity
  label: string
  timeline: Timeline<T>
}

/** Every character's timeline of one field, those who file none left out. */
function casesOf<T>(
  archive: SeriesArchive,
  field: string,
  read: (entity: Entity) => Timeline<T> | undefined,
): TimelineCase<T>[] {
  return archive.characters.flatMap((character) => {
    const timeline = read(character)

    return timeline === undefined ?
        []
      : { character, label: `${character.id}.${field}`, timeline }
  })
}

/** The words of a paragraph with its markers reduced to the text they show. */
function shownWords(
  archive: SeriesArchive,
  text: string,
  locale: Locale,
): string {
  return tokenize(text)
    .map((token) => {
      return token.kind === 'words' ?
          token.text
        : (token.marker.shown
            ?? archive.getCharacter(token.marker.id)?.name[locale]
            ?? '')
    })
    .join('')
}

/** Whether an entry names a record, by a marker or in any locale. */
function names(entry: Dated<unknown>, record: Entity): boolean {
  const text = JSON.stringify(entry.value)

  return [
    `[[${record.id}`,
    ...LOCALES.map((locale) => record.name[locale]),
  ].some((name) => text.includes(name))
}

/** A dated entry a reader opens, with its gate and that gate's chapter. */
interface OpenedCase extends DatedCase {
  chapter: number
  gate: Gated
}

/** Every entry a reader opens, with its gate, labelled. */
function openedCases(archive: SeriesArchive): OpenedCase[] {
  return archive.timelines.flatMap(({ field, owner }) => {
    return archive
      .datedOf(owner, field)
      .map((entry) => ({
        chapter: entry.gate.revealedAtChapter,
        entry,
        gate: entry.gate,
        label: `${owner.id}.${field} @${String(entry.episode)}`,
        owner,
      }))
  })
}

interface OpeningOfResult {
  gate: number
  opens: number | undefined
}

/**
 * Where a medium's reader first meets a status timeline, and the record's
 * gate in that medium's unit; `undefined` when the record is not told in it.
 * An entry with no chapter of its own opens with its record for a chapter
 * reader.
 */
function openingOf(
  character: Entity,
  timeline: Timeline<unknown>,
  source: Source,
): OpeningOfResult | undefined {
  if (!toldIn(character, source)) {
    return undefined
  }

  const first = timeline.find((entry) => toldIn(entry, source))

  return source === 'episode' ?
      { gate: character.revealedAtEpisode, opens: first?.episode }
    : {
        gate: character.revealedAtChapter,
        opens:
          first === undefined ? undefined : (
            (first.chapter ?? character.revealedAtChapter)
          ),
      }
}

/**
 * The one medium an entry alone tells, when its record is told in both:
 * its other number only orders it (#2599). `undefined` for an entry told
 * as its record is.
 */
function oneMediumOf(
  entry: Pick<Gated, 'source'> | undefined,
  record: Pick<Gated, 'source'>,
): Source | undefined {
  return record.source === undefined ? entry?.source : undefined
}

/** Where something opens, and where it must. */
interface Opening {
  expected: unknown
  opens: unknown
}

/** Where a chronicle's first story the show tells opens, if it has one. */
function shownOpening(
  character: Entity,
  timeline: Timeline<unknown>,
): Opening[] {
  const shown = timeline.find((entry) => toldIn(entry, 'episode'))
  return shown === undefined ?
      []
    : [{ opens: shown.episode, expected: character.revealedAtEpisode }]
}

/** A dated step, by its gate. */
interface RoleOpeningOptions {
  gate: Gated
}

/**
 * Where a dated role opens, and where it must: its first step at the
 * record's gate. A record both media tell whose first step one medium alone
 * tells (#2599) opens, in each medium that tells the record, the films
 * included, at the record's gate in that medium's unit.
 */
function roleOpening(character: Gated, steps: RoleOpeningOptions[]): Opening {
  const [first] = steps
  if (oneMediumOf(first?.gate, character) === undefined) {
    return {
      opens: first?.gate,
      expected: {
        revealedAtEpisode: character.revealedAtEpisode,
        revealedAtChapter: character.revealedAtChapter,
        ...(character.revealedAtFilm !== undefined && {
          revealedAtFilm: character.revealedAtFilm,
        }),
        ...(character.source !== undefined && { source: character.source }),
        ...(character.untold !== undefined && { untold: character.untold }),
      },
    }
  }
  const units = (['episode', 'chapter', 'film'] as const).filter((unit) =>
    toldIn(character, unit),
  )

  return {
    opens: units.map((unit) =>
      unitOf(steps.find(({ gate }) => toldIn(gate, unit))?.gate, unit),
    ),
    expected: units.map((unit) => unitOf(character, unit)),
  }
}

/** A gate's number in one medium's unit. */
function unitOf(
  gate:
    | Pick<Gated, 'revealedAtChapter' | 'revealedAtEpisode' | 'revealedAtFilm'>
    | undefined,
  unit: Medium,
): number | undefined {
  return gate === undefined ? undefined : thresholdIn(gate, unit)
}

/**
 * Every dated entry a chapter reader meets that names an unanchored record
 * before its chapter. An entry the episodes alone tell is never met there
 * (#1984: a show story ordered by a chapter below Hardhome's book gate).
 */
function unanchoredLeaks(archive: SeriesArchive): string[] {
  const unanchored = archive.entities.filter(
    (entity) => entity.unanchored === true,
  )
  const metByChapter = openedCases(archive).filter(({ gate }) =>
    toldIn(gate, 'chapter'),
  )

  return metByChapter.flatMap(({ chapter, entry, label, owner }) => {
    return unanchored
      .filter((record) => chapter < record.revealedAtChapter)
      .filter((record) => owner.id !== record.id && names(entry, record))
      .map((record) => `${label} names ${record.id}`)
  })
}

/** An origin entry that links a place, labelled with its character. */
interface LinkedOrigin {
  chapter: number | undefined
  label: string
  place: string
}

/** Every origin entry that links a place, with the character it is on. */
function linkedOrigins(archive: SeriesArchive): LinkedOrigin[] {
  return archive.characters.flatMap((character) => {
    return (archive.dossierOf(character)?.origin ?? []).flatMap((entry) => {
      return entry.place === undefined ?
          []
        : {
            chapter: entry.chapter,
            label: `${character.id} @${String(entry.episode)} → ${entry.place}`,
            place: entry.place,
          }
    })
  })
}

/** Every saga's dossier ids, in filing order, repeats kept. */
function dossierIds(archive: SeriesArchive): string[] {
  return archive.sagas.flatMap((saga) => Object.keys(saga.dossiers))
}

/**
 * What a series files of each thing a kind of text is printed from. The
 * table in `docs/architecture.md` holds the exact counts (`gate:docs`).
 */
interface Counts {
  affiliations: number
  arcs: number
  characters: number
  chronicles: number
  linkedOrigins: number
  places: number
  visits: number
}

/** Each count of `Counts`, in an archive. */
function countsOf(archive: SeriesArchive): Counts {
  const dossiers = archive.characters.flatMap(
    (character) => archive.dossierOf(character) ?? [],
  )

  return {
    affiliations: dossiers.flatMap((dossier) => dossier.affiliation).length,
    arcs: archive.arcs.length,
    characters: archive.characters.length,
    chronicles: archive.stories.length,
    linkedOrigins: linkedOrigins(archive).length,
    places: archive.places.length,
    visits: visitsOf(archive).flatMap(({ visits }) => visits).length,
  }
}

/** The count that holds up each kind of text the leak scan reads. */
const KIND_FLOORS: Partial<Record<string, (keyof Counts)[]>> = {
  affiliation: ['affiliations'],
  chronicle: ['chronicles'],
  form: ['places'],
  landmark: ['places'],
  origin: ['linkedOrigins'],
  region: ['places'],
  role: ['characters'],
  summary: ['arcs'],
  visit: ['visits'],
}

/** A place and its later visits. */
interface PlaceVisits {
  place: Entity
  visits: Visit[]
}

/** Every place's later visits, with the place they return to. */
function visitsOf(archive: SeriesArchive): PlaceVisits[] {
  return archive.places.flatMap((place) => {
    const visits = archive.placeDossierOf(place)?.visits ?? []

    return visits.length === 0 ? [] : { place, visits }
  })
}

/** A dated fact outside the timelines, with its sources and its records'. */
interface OwnedSources {
  label: string
  sources: (Source | undefined)[]
}

/** A body's description versions, seats and holdings, with their sources. */
function bodySources(body: PowerBody): OwnedSources[] {
  return [
    ...body.description.map((version) => ({
      label: `${body.id} description @${String(version.episode)}`,
      sources: [version.source, body.source],
    })),
    ...body.seats.flatMap(({ holders, title, told }) => [
      {
        label: `${body.id} ${title.en} told`,
        sources: [told.source, body.source],
      },
      ...holders.map((holding) => ({
        label: `${body.id} ${title.en} @${String(holding.episode)}`,
        sources: [holding.source, told.source, body.source],
      })),
    ]),
  ]
}

/** Every visit, fruit redrawing, description and holding, with its sources. */
function ownedSources(archive: SeriesArchive): OwnedSources[] {
  const { fruits, power } = archive.features
  const redrawings = Object.entries(fruits?.fruitRedrawn ?? {})

  return [
    ...visitsOf(archive).flatMap(({ place, visits }) =>
      visits.map((visit) => ({
        label: `${place.id} visit @${String(visit.episode)}`,
        sources: [visit.source, place.source],
      })),
    ),
    ...redrawings.flatMap(([id, entries]) =>
      entries.map((entry) => ({
        label: `${id} redrawing @${String(entry.episode)}`,
        sources: [entry.source, fruits?.getFruit(id)?.source],
      })),
    ),
    ...(power?.bodies ?? []).flatMap((body) => bodySources(body)),
  ]
}

describe('a role each medium opens in its own words', () => {
  const at = { revealedAtEpisode: 1, revealedAtChapter: 1 }

  it.each([
    [1, true],
    [3, false],
  ])('opens a film 1 record at film 1: film %i, %s', (film, opens) => {
    const { expected, opens: found } = roleOpening(
      { ...at, revealedAtFilm: 1 },
      [
        { gate: { ...at, source: 'chapter' } },
        { gate: { ...at, source: 'episode' } },
        {
          gate: {
            revealedAtEpisode: 2,
            revealedAtChapter: 4,
            revealedAtFilm: film,
          },
        },
      ],
    )

    expect(found).toHaveLength(3)
    expect(JSON.stringify(found) === JSON.stringify(expected)).toBe(opens)
  })
})

describe.each(LOADED_SERIES)(
  'the dated facts of $slug',
  ({ archive, slug }) => {
    const { characters, series } = archive
    const DATED = datedCases(archive)
    const DECLARED = DATED.flatMap(({ entry, label, owner }) =>
      entry.chapter === undefined ?
        []
      : { chapter: entry.chapter, label, owner },
    )
    const AFFILIATIONS = casesOf(
      archive,
      'affiliation',
      (c) => archive.dossierOf(c)?.affiliation,
    )
    const TEXTS: TimelineCase<LocalizedText>[] = [
      ...AFFILIATIONS,
      ...casesOf(archive, 'origin', (c) => archive.dossierOf(c)?.origin),
      ...casesOf(archive, 'epithet', (c) => archive.dossierOf(c)?.epithet),
    ]
    const STATUSES = casesOf(
      archive,
      'status',
      (c) => archive.dossierOf(c)?.status,
    )
    const NEN = casesOf(archive, 'nen', (c) => archive.dossierOf(c)?.nen)
    const ABILITIES = casesOf(
      archive,
      'ability',
      (c) => archive.dossierOf(c)?.ability,
    )
    const ROLES = casesOf(archive, 'role', (c) => {
      const role = archive.dossierOf(c)?.role

      return Array.isArray(role) ? role : undefined
    })

    // A series with no record yet (Game of Thrones, #849) prints only its
    // place words' headers, and has no floor to hold them to.
    it.skipIf(archive.entities.length === 0)(
      'holds every kind of text it prints to a floor above zero',
      () => {
        // The rules below pass on nothing: a kind the leak scan expects
        // with nothing filed behind it would leave every rule here green.
        const { kinds } = expectedOf(slug)
        const counts = countsOf(archive)
        // Region headers print before a series files its first place (Game
        // of Thrones until #853): only a series with places floors them.
        const floored = kinds
          .flatMap((kind) => KIND_FLOORS[kind] ?? [])
          .filter((key) => key !== 'places' || archive.places.length > 0)

        for (const key of floored) {
          expect(counts[key], key).toBeGreaterThan(0)
        }
      },
    )

    it('files only the fields of the core and of its features', () => {
      const allowed = allowedFields(archive)
      const stray = archive.timelines
        .filter(({ field }) => !allowed.has(field))
        .map(({ label }) => label)

      expect(stray).toStrictEqual([])
    })

    it('gives every character a dossier with a role and a log in every locale', () => {
      for (const character of characters) {
        const dossier = archive.dossierOf(character)

        expect(dossier, character.id).toBeDefined()

        const role = dossier?.role
        const roles =
          Array.isArray(role) ? role.map((step) => step.value) : [role]
        for (const locale of LOCALES) {
          for (const text of roles) {
            expect(text?.[locale].length, character.id).toBeGreaterThan(0)
          }

          expect(dossier?.log[locale].length, character.id).toBeGreaterThan(0)
        }
      }
    })

    it('files each dossier once, and only for a character', () => {
      const ids = dossierIds(archive)

      const distinct = new Set(ids)

      expect(distinct.size).toBe(ids.length)

      for (const id of ids) {
        expect(archive.getCharacter(id), id).toBeDefined()
      }
      const others = archive.entities.filter(
        (entity) => entity.kind !== 'character',
      )
      for (const other of others) {
        expect(archive.dossierOf(other), other.id).toBeUndefined()
      }
    })

    it('writes every dated text in every locale', () => {
      for (const { label, timeline } of TEXTS) {
        for (const entry of timeline) {
          for (const locale of LOCALES) {
            expect(entry.value[locale].length, label).toBeGreaterThan(0)
          }
        }
      }
    })

    it('opens every status at the episode the character is filed at', () => {
      // The row must not be its own spoiler. If a status timeline could begin
      // at the episode of the death, the mere appearance of the Status row
      // would announce that something had happened; every timeline instead
      // opens at the threshold, in the state the character is introduced in.
      // Read as each reader reads it: the first entry a medium tells sits
      // at the record's gate in that medium's unit.
      for (const { character, label, timeline } of STATUSES) {
        for (const source of ['episode', 'chapter'] as const) {
          const opening = openingOf(character, timeline, source)

          expect(opening?.opens, label).toBe(opening?.gate)
        }
      }
    })

    it('opens a dated role on its record and pins every change to a chapter', () => {
      // A card always prints a role, so the first step is the record's own
      // threshold; a later one waits on its true chapter, not the table.
      for (const { character, label } of ROLES) {
        const steps = archive.datedOf(character, 'role')
        const [, ...changes] = steps
        const { expected, opens } = roleOpening(character, steps)

        expect(opens, label).toStrictEqual(expected)
        expect(
          changes.filter((step) => step.chapter === undefined),
          label,
        ).toStrictEqual([])
      }
    })

    it('files a status only where it changes', () => {
      // Read as each reader reads it: an entry one medium alone tells sits
      // between entries of the other without a change of its own.
      for (const { label, timeline } of STATUSES) {
        for (const source of ['episode', 'chapter'] as const) {
          const values = timeline
            .filter((entry) => toldIn(entry, source))
            .map((entry) => entry.value)
          const restated = values.filter(
            (value, at) => value === values[at - 1],
          )

          expect(restated, label).toStrictEqual([])
        }
      }
    })

    it('pins every change of status to the chapter that tells it', () => {
      // The opening entry waits on its record. A later one without a chapter
      // waits on the derived table instead, which can reach its episode
      // chapters before the manga tells the change.
      for (const { label, timeline } of STATUSES) {
        const unpinned = timeline
          .slice(1)
          .filter((entry) => entry.chapter === undefined)
          .map((entry) => entry.episode)

        expect(unpinned, label).toStrictEqual([])
      }
    })

    it('files a Nen type only where it changes, every entry pinned', () => {
      // Unlike the status, a Nen row does not open at the threshold: it opens
      // once the story shows the character using Nen, so the first entry
      // waits on its true chapter as much as the reveal does. A repeated
      // value would be a step the reader cannot see.
      for (const { label, timeline } of NEN) {
        const unpinned = timeline
          .filter((entry) => entry.chapter === undefined)
          .map((entry) => entry.episode)

        expect(unpinned, label).toStrictEqual([])

        for (const source of ['episode', 'chapter'] as const) {
          const values = timeline
            .filter((entry) => toldIn(entry, source))
            .map((entry) => entry.value)

          expect(
            values.filter((value, at) => value === values[at - 1]),
            label,
          ).toStrictEqual([])
        }
      }
    })

    it('opens a Nen row or an ability link no earlier than its record', () => {
      // A character shown using Nen before the story names them takes the
      // row at their own threshold (#2094): an entry below it would never
      // show, so a pin there would hold nothing. A user's ability link is
      // read the same way (it opens at the later of the two).
      for (const cases of [NEN, ABILITIES]) {
        for (const { character, label, timeline } of cases) {
          const early = timeline.filter(
            ({ chapter = Infinity, episode }) =>
              episode < character.revealedAtEpisode
              || chapter < character.revealedAtChapter,
          )

          expect(early, label).toStrictEqual([])
        }
      }
    })

    it('allows only confirmed reincarnations after death', () => {
      // Reina, Kurt and Kite return as Chimera Ants. Each retains the earlier death
      // and starts a new life only when the story identifies the reincarnation.
      // Catelyn Stark returns as Lady Stoneheart in the books alone (#1285).
      const rebirths: Record<
        string,
        Record<string, { chapter: number; episode: number; source?: Source }>
      > = {
        'game-of-thrones': {
          'catelyn-stark': { chapter: 225, episode: 30, source: 'chapter' },
          // Melisandre brings Jon back in the show alone (#1292).
          'jon-snow': { chapter: 344, episode: 52, source: 'episode' },
          // The books burn Rattleshirt in Mance's place, which Melisandre
          // tells in A Dance with Dragons (#1646).
          'mance-rayder': { chapter: 303, episode: 41, source: 'chapter' },
        },
        'hunter-x-hunter': {
          kite: { chapter: 316, episode: 136 },
          // Colt remembers his mother and sister as Kurt in the anime alone
          // (#1326).
          kurt: { chapter: 215, episode: 92, source: 'episode' },
          reina: { chapter: 315, episode: 136 },
        },
      }

      for (const { character, label, timeline } of STATUSES) {
        const rebirth = rebirths[slug]?.[character.id]

        for (const source of ['episode', 'chapter'] as const) {
          const expected =
            rebirth === undefined || !toldIn(rebirth, source) ?
              []
            : [{ ...rebirth, value: 'alive' }]
          const read = timeline.filter((entry) => toldIn(entry, source))
          const returns = read.flatMap((entry, index) =>
            entry.value === 'deceased' ? read.slice(index + 1, index + 2) : [],
          )

          expect(returns, label).toStrictEqual(expected)
        }
      }
    })

    it('leaves a fate to the status and out of the affiliation', () => {
      // Both halves of the vocabulary that are a fate and nothing else: a
      // death, and a death the story later takes back. An affiliation that
      // carried one would print it a second time, and at whichever episode the
      // affiliation happened to change rather than at the episode the fate
      // did. Being held is not on this list: a captor and a place are what an
      // affiliation is for.
      for (const { label, timeline } of AFFILIATIONS) {
        for (const entry of timeline) {
          for (const locale of LOCALES) {
            expect(entry.value[locale], label).not.toMatch(
              /decedut|defunt|deceased|uccis|killed|giustiziat|executed|dato per mort|presumed dead/iu,
            )
          }
        }
      }
    })

    it('names, in an origin that links a place, a filed place, and pins its chapter', () => {
      // The place's page opens the entry at its own pair. Without a chapter it
      // would wait on the derived table, which can reach the episode chapters
      // before the manga says where the character comes from.
      for (const { chapter, label, place } of linkedOrigins(archive)) {
        expect(archive.getPlace(place)?.id, label).toBe(place)
        expect(chapter, label).toBeGreaterThan(0)
      }
    })

    it('opens every entry at some chapter a reader can reach', () => {
      // A record added or moved shifts the table; an entry it pushes past the
      // last chapter would be hidden from every manga reader for good, and
      // needs a chapter of its own.
      const lost = openedCases(archive)
        .filter(({ chapter }) => chapter > series.chapterCeiling)
        .map(({ label }) => label)

      expect(lost).toStrictEqual([])
    })

    it('opens no entry before its own record, unless the record vouches for nothing', () => {
      // The table makes this hold for every record it is built from, on the
      // entry's own gate alone. An unanchored record's entries, or those of a
      // record of one source only, are held by their owner instead, which
      // `datedOf` folds into every gate.
      const early = DATED.filter(({ entry, owner }) => {
        const opens = entry.chapter ?? archive.chapterAtEpisode(entry.episode)

        return vouches(owner) && opens < owner.revealedAtChapter
      }).map(({ label }) => label)

      expect(early).toStrictEqual([])
    })

    it('declares a chapter no earlier than its record and within the dial', () => {
      for (const { chapter, label, owner } of DECLARED) {
        expect(Number.isSafeInteger(chapter), label).toBe(true)
        expect(chapter, label).toBeGreaterThanOrEqual(owner.revealedAtChapter)
        expect(chapter, label).toBeLessThanOrEqual(series.chapterCeiling)
      }
    })

    it('names an unanchored record nowhere a reader meets before its chapter', () => {
      // The table no longer waits for such a record, so nothing dated may name
      // it, linked or not, below its own chapter. Its own dossier is behind
      // its threshold already.
      expect(unanchoredLeaks(archive)).toStrictEqual([])
    })

    it('marks a chapter pinned on a fruit of one source only with that source', () => {
      // The table is built before a fruit's source is read off its namings, so
      // it cannot see it: a pinned entry of such a fruit vouches for its pair
      // unless the entry says its source itself.
      const pinned = DATED.filter(
        ({ entry, owner }) =>
          owner.kind === 'fruit'
          && owner.source !== undefined
          && entry.chapter !== undefined
          && entry.source !== owner.source,
      ).map(({ label }) => label)

      expect(pinned).toStrictEqual([])
    })

    it('tells an entry of a record of one source only by that source alone', () => {
      // The record's source wins in its gate, so an entry may only repeat it.
      const crossed = DATED.filter(
        ({ entry, owner }) =>
          entry.source !== undefined
          && owner.source !== undefined
          && entry.source !== owner.source,
      ).map(({ label }) => label)

      expect(crossed).toStrictEqual([])
    })

    it('files no entry for the one source that has not told it', () => {
      // Such an entry would open to nobody.
      const unseen = DATED.filter(({ entry, owner }) => {
        const source = owner.source ?? entry.source
        const untold = owner.untold ?? entry.untold

        return untold !== undefined && source === untold
      }).map(({ label }) => label)

      expect(unseen).toStrictEqual([])
    })

    it('tells no other dated fact by a source its record does not', () => {
      // A visit, a fruit's redrawing, a body's description and a seat's
      // holding open at the later of their own gate and their records', so
      // their sources may only agree (`withFeatures` throws otherwise); a
      // seat told by one source sits in a body told by both or by the same.
      const crossed = ownedSources(archive)
        .filter(({ sources }) => {
          const told = new Set(sources.filter(Boolean))

          return told.size > 1
        })
        .map(({ label }) => label)

      expect(crossed).toStrictEqual([])
    })
  },
)

/**
 * The groups of stories that share a gate, a source and an English title but
 * not their English text, by series, each with its owners. An arc page shows
 * such a group as one event, with the first story's text (`eventsOf`), so
 * each group here must be one scene told by each side. Every other group
 * shares one text (#2136).
 */
const SAME_SCENE_GROUPS: Record<string, Record<string, string[]>> = {
  'one-piece': {
    '316:435::Two Emperors, one sky': ['edward-newgate', 'shanks'],
  },
  'hunter-x-hunter': {
    '9:18::The spider on his back': ['kurapika', 'majtani'],
    '59:123::The stolen copy': ['feitan', 'phinks'],
    '62:134::Other players’ cards': ['feitan', 'phinks'],
    '65:145::Arriving by sea': [
      'feitan',
      'franklin',
      'kortopi',
      'phinks',
      'shalnark',
      'shizuku',
    ],
    '66:148::The last exam': ['amori', 'imori', 'umori'],
    '66:149::Finding a Nen exorcist': [
      'franklin',
      'phinks',
      'shalnark',
      'shizuku',
    ],
  },
  'game-of-thrones': {
    '4:25::Tyrion’s saddle': ['bran-stark', 'robb-stark'],
    '41:283:episode:In chains': ['rhaegal', 'viserion'],
    '45:295:episode:Out of the dark': ['rhaegal', 'viserion'],
    // Meereen and the Dothraki in the sixth stage (#1977).
    '52:277:episode:Unchained': ['rhaegal', 'viserion'],
    '59:344:episode:Out from under the pyramid': ['rhaegal', 'viserion'],
    '60:344:episode:Over the fleet': ['drogon', 'rhaegal', 'viserion'],
    '52:283:chapter:Chained in the pit': ['rhaegal', 'viserion'],
    '54:322:chapter:The queen’s children': ['rhaegal', 'viserion'],
    '52:340:chapter:The whip': ['rhaegal', 'viserion'],
    '60:342:chapter:Loose in the city': ['rhaegal', 'viserion'],
  },
}

/** The articles, simple prepositions, possessives and "and" of a title. */
const LINKING_WORDS = {
  en: new Set(
    'a an the and at by for from in into of on to with her his its my our their your s'.split(
      ' ',
    ),
  ),
  it: new Set(
    [
      'il lo la i gli le l un uno una e ed',
      'a ad con d da di fra in per su tra',
      'al allo alla ai agli alle all dal dallo dalla dai dagli dalle dall',
      'del dello della dei degli delle dell nel nello nella nei negli nelle nell',
      'sul sullo sulla sui sugli sulle sull',
      'mio mia miei mie tuo tua tuoi tue suo sua suoi sue',
      'nostro nostra nostri nostre vostro vostra vostri vostre loro',
    ]
      .join(' ')
      .split(' '),
  ),
}

/** What a title says: its words, in any order, without the linking ones. */
const contentWords = (title: string, locale: 'en' | 'it'): string => {
  const words = title.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
  const content = words.filter((word) => !LINKING_WORDS[locale].has(word))
  return [...new Set(content.length > 0 ? content : words)]
    .toSorted(byString())
    .join(' ')
}

/** A story's whole gate, as `eventsOf` keys it. */
const gateOf = ({ gate }: FiledStory): string => gateKey(gate)

/** Adds a value to the set kept under a key. */
function addTo(
  sets: Map<string, Set<string>>,
  key: string,
  value: string,
): void {
  sets.set(key, (sets.get(key) ?? new Set()).add(value))
}

/** The keys that hold more than one value. */
const severalOf = (sets: Map<string, Set<string>>): string[] =>
  [...sets].filter(([, { size }]) => size > 1).map(([key]) => key)

/** Every medium a reader counts in, and none: the reader with no bookmark. */
const READERS = ['chapter', 'episode', 'film', null] as const

describe.each(LOADED_SERIES)('the chronicles of $slug', ({ archive, slug }) => {
  const STORIES = archive.characters.flatMap((character) =>
    archive
      .datedOf(character, 'chronicle')
      .map((entry) => ({
        chapter: entry.gate.revealedAtChapter,
        character,
        episode: entry.episode,
        gate: entry.gate,
        label: `${character.id}.chronicle @${String(entry.episode)}`,
        source: entry.gate.source,
        story: entry.value,
      })),
  )

  it('files every story once, across characters, by when it concludes', () => {
    const { stories } = archive
    const episodes = stories.map((filed) => filed.episode)

    expect(stories).toHaveLength(STORIES.length)

    // The home page filters by source before keying by subject, episode
    // and chapter: Kakin files every manga story at the anime's last episode.
    for (const source of ['episode', 'chapter'] as const) {
      const applicable = stories.filter(({ gate }) => toldIn(gate, source))
      const keys = new Set(
        applicable.map(
          (filed) =>
            `${filed.character.id}:${String(filed.episode)}:${String(filed.gate.revealedAtChapter)}`,
        ),
      )

      expect(keys.size, source).toBe(applicable.length)
    }

    expect(episodes.toSorted(byNumber())).toStrictEqual(episodes)
  })

  it('tells one scene under each gate and English title', () => {
    // An arc page merges stories that share a gate, a source and an English
    // title into one event (`eventsOf`), so a group with different texts is
    // pinned in SAME_SCENE_GROUPS as one scene, and any other is one text.
    const byKey = new Map<string, SeriesArchive['stories']>()
    for (const filed of archive.stories) {
      const { gate, story } = filed
      const key = `${gateKey(gate)}:${story.title.en}`
      byKey.set(key, [...(byKey.get(key) ?? []), filed])
    }
    const differing: Record<string, string[]> = {}
    for (const [key, filed] of byKey) {
      // A merged event shows one Italian title too.
      const italianTitles = new Set(filed.map(({ story }) => story.title.it))
      expect([...italianTitles], key).toHaveLength(1)
      const texts = new Set(filed.map(({ story }) => story.body.en))
      if (texts.size > 1) {
        differing[key] = filed
          .map(({ character }) => character.id)
          .toSorted(byString())
      }
    }

    expect(differing).toStrictEqual(SAME_SCENE_GROUPS[slug] ?? {})
  })

  it('files every telling of a keyed event at one gate', () => {
    // `eventsOf` keeps the gate in its key, so a telling at another gate, or a
    // same-title one without the key, would quietly stand as a second event.
    // A key pasted from another scene would merge the two: KEYED_SCENES pins
    // who tells each.
    const gates = new Map<string, Set<string>>()
    const tellers: Record<string, string> = {}
    const keysByTitle = new Map<string, Set<string>>()
    for (const filed of archive.stories) {
      const { event, title } = filed.story
      const gate = gateOf(filed)
      addTo(keysByTitle, `${gate}:${title.en}`, event ?? 'no key')
      if (event === undefined) {
        continue
      }
      addTo(gates, event, gate)
      const told = tellers[event]
      const { id } = filed.character
      tellers[event] = told === undefined ? id : `${told} ${id}`
    }

    expect(severalOf(gates)).toStrictEqual([])
    expect(severalOf(keysByTitle)).toStrictEqual([])
    expect(tellers).toStrictEqual(KEYED_SCENES[slug] ?? {})
    expect(
      Object.entries(tellers).filter(([, who]) => !who.includes(' ')),
    ).toStrictEqual([])
  })

  it.each(LOCALES)(
    'gives each event of an arc a %s title of its own',
    (locale) => {
      // The home page and the arc pages list events by title, so two events of
      // one arc under one title read as a duplicate (#2284), also when only
      // the order or the linking words differ. An event is what `eventsOf`
      // gathers: one gate, source and event key, or English title without one.
      const { at } = arcTableOf(archive)
      const eventsByTitle = new Map<string, Set<string>>()
      for (const { gate, story } of archive.stories) {
        const event = `${gateKey(gate)}:${story.event ?? story.title.en}`
        const units = (['episode', 'chapter', 'film'] as const).filter((unit) =>
          toldIn(gate, unit),
        )
        for (const unit of units) {
          const arc = at(unit, thresholdIn(gate, unit))?.id ?? ''
          const title = `${unit} ${arc}: ${contentWords(story.title[locale], locale)}`
          eventsByTitle.set(
            title,
            (eventsByTitle.get(title) ?? new Set()).add(event),
          )
        }
      }
      const repeated = [...eventsByTitle]
        .filter(([, events]) => events.size > 1)
        .map(([title, events]) => [title, ...events])

      expect(repeated).toStrictEqual([])
    },
  )

  // Owner, #2273: no lawful page holds a scene of Napoleon at 816, so his
  // record opens there with no story until the sword at 818.
  // Mrs Figg, Dedalus Diggle, Piers Polkiss, Gordon and Malcolm: the show tells no story of
  // theirs, so the ones they have are for book
  // readers, filed at the last episode as what it has not told.
  const LATER_FIRST_STORY = new Map([
    ['napoleon', 818],
    ['mrs-figg', 8],
    ['dedalus-diggle', 8],
    ['piers-polkiss', 8],
    ['gordon', 8],
    ['malcolm', 8],
  ])

  /**
   * Where a chronicle opens, and where it must. A record both media tell
   * whose chronicle opens on a story the books alone tell, ordered before
   * the show's gate (#2599), opens at the record's chapter, and its first
   * story the show tells, if any, at its episode; any other, at its
   * episode.
   */
  function chronicleOpenings(
    character: Entity,
    timeline: Timeline<unknown>,
  ): Opening[] {
    const [first] = timeline
    const booksFirst =
      oneMediumOf(first, character) === 'chapter'
      && (first?.episode ?? 0) < character.revealedAtEpisode
    if (!booksFirst) {
      return [
        {
          opens: first?.episode,
          expected:
            LATER_FIRST_STORY.get(character.id) ?? character.revealedAtEpisode,
        },
      ]
    }

    return [
      { opens: first?.chapter, expected: character.revealedAtChapter },
      ...shownOpening(character, timeline),
    ]
  }

  it('opens every chronicle at the episode the character is filed at', () => {
    // The band must not be its own spoiler: a chronicle that began at the
    // episode of a defeat would announce it by appearing.
    const chronicles = casesOf(
      archive,
      'chronicle',
      (c) => archive.dossierOf(c)?.chronicle,
    )
    for (const { character, label, timeline } of chronicles) {
      for (const { expected, opens } of chronicleOpenings(
        character,
        timeline,
      )) {
        expect(opens, label).toBe(expected)
      }
    }
  })

  it('writes every story in every locale, as a title and a paragraph', () => {
    for (const { label, story } of STORIES) {
      for (const locale of LOCALES) {
        const rest = shownWords(archive, story.body[locale], locale)
        const words = rest.split(/\s+/u)

        expect(story.title[locale].length, label).toBeGreaterThan(0)
        expect(story.title[locale], label).not.toContain('[[')
        expect(words.length, label).toBeGreaterThanOrEqual(40)
        expect(words.length, label).toBeLessThanOrEqual(140)
        // No marker half written.
        expect(rest, label).not.toContain('[[')
        expect(rest, label).not.toContain(']]')
      }
    }
  })

  it('links only characters the reader has already met, and never itself', () => {
    for (const {
      chapter,
      character,
      episode,
      gate,
      label,
      source,
      story,
    } of STORIES) {
      const readers = READERS.filter((reader) => toldIn(gate, reader))
      for (const id of markedIds(story.body.en)) {
        const linked = archive.getCharacter(id)
        const where = `${label} -> ${id}`

        expect(linked, where).toBeDefined()
        expect(id, where).not.toBe(character.id)
        // A story the books alone tell is read against the linked record's
        // chapter alone: its episode only orders it (#2599).
        expect(
          source === 'chapter' ? episode : linked?.revealedAtEpisode,
          where,
        ).toBeLessThanOrEqual(episode)
        expect(linked?.revealedAtChapter, where).toBeLessThanOrEqual(chapter)
        // Every reader a story reaches must have the record it links: an
        // unresolved marker prints its id (`segmentsOf`).
        expect(
          readers.filter(
            (reader) => linked === undefined || !toldIn(linked, reader),
          ),
          where,
        ).toStrictEqual([])
      }
    }
  })

  it('links the same characters in every locale', () => {
    for (const { label, story } of STORIES) {
      const inEnglish = markedIds(story.body.en).toSorted(byString())
      const inItalian = markedIds(story.body.it).toSorted(byString())

      expect(inItalian, label).toStrictEqual(inEnglish)
    }
  })
})

describe.each(LOADED_SERIES)('the show logs of $slug', ({ archive }) => {
  // A log of the show's own stands beside the books' only on a record both
  // media tell (#2599): one medium's record has a single log, its own.
  it('files a show log only on a record both media tell', () => {
    const logged = archive.characters.filter(
      (character) => archive.dossierOf(character)?.episodeLog !== undefined,
    )
    for (const character of logged) {
      expect(character.source, character.id).toBeUndefined()
    }
  })
})

describe.each(LOADED_SERIES)('the summaries of $slug', ({ archive }) => {
  // A summary is plain text, on the page and in the meta description, so a
  // markdown `*` around a title would print as an asterisk (#1321).
  it('carry no markdown asterisk in any locale', () => {
    for (const { id, summary } of [archive.entities, archive.arcs].flat()) {
      for (const locale of LOCALES) {
        expect(summary[locale], `${id} ${locale}`).not.toContain('*')
      }
    }
  })
})

describe.each(LOADED_SERIES)('the shelves of $slug', ({ archive }) => {
  const { bookSections, characters, chart, featuredCharacters } = archive

  it('files each arc’s leads as distinct characters of the same archive', () => {
    for (const [arc, ids] of Object.entries(archive.leads)) {
      expect(
        archive.arcs.map(({ id }) => id),
        arc,
      ).toContain(arc)

      const distinct = new Set(ids)

      expect(distinct.size, arc).toBe(ids.length)

      for (const id of ids) {
        expect(archive.getCharacter(id)?.kind, id).toBe('character')
      }
    }
  })

  it('draws every arc, place and ship, the featured characters, and nothing else', () => {
    const charted = new Set(['arc', 'place', 'ship'])
    const expected = archive.entities.filter(
      (entity) =>
        charted.has(entity.kind) || featuredCharacters.includes(entity),
    )

    expect(chart.map((entity) => entity.id).toSorted(byString())).toStrictEqual(
      expected.map((entity) => entity.id).toSorted(byString()),
    )
    expect(
      featuredCharacters.every((entity) => entity.kind === 'character'),
    ).toBe(true)
  })

  it('keeps the chart and the featured characters in route order', () => {
    for (const list of [chart, featuredCharacters]) {
      const thresholds = list.map((entity) => entity.revealedAtEpisode)

      expect(thresholds).toStrictEqual(thresholds.toSorted(byNumber()))
    }
  })

  it('shelves every character exactly once, in route order', () => {
    const shelved = bookSections
      .flatMap((section) => section.characters)
      .map((character) => character.id)

    expect(shelved.toSorted(byString())).toStrictEqual(
      characters.map((character) => character.id).toSorted(byString()),
    )

    const opens = bookSections.map((section) => section.arc.revealedAtEpisode)

    expect(opens).toStrictEqual(opens.toSorted(byNumber()))
  })

  it.each<Source>(['episode', 'chapter'])(
    'shelves every %s character once under a heading reached in its unit',
    (source) => {
      const mode = source === 'chapter' ? 'chapter' : 'episode'
      const copy = archiveIn(archive, source)
      const shelved = copy.bookSections.flatMap((section) => section.characters)

      expect(shelved.map(({ id }) => id).toSorted(byString())).toStrictEqual(
        copy.characters.map(({ id }) => id).toSorted(byString()),
      )

      for (const section of copy.bookSections) {
        for (const character of section.characters) {
          expect(
            thresholdIn(section.arc, mode),
            character.id,
          ).toBeLessThanOrEqual(thresholdIn(character, mode))
        }
      }
    },
  )

  // The shelf a character's page and the arc pages agree on: the arc at its
  // point in the reader's unit, so a chapter reader meets Johnny (episode 19,
  // chapter 43) in Baratie on every page, not in Syrup Village (#2061).
  it.each<Source>(['episode', 'chapter'])(
    'shelves every %s character under the arc at its point',
    (source) => {
      const copy = archiveIn(archive, source)
      const table = arcTableOf(copy)

      for (const section of copy.bookSections) {
        for (const character of section.characters) {
          expect(
            table.at(source, thresholdIn(character, source))?.id,
            character.id,
          ).toBe(section.arc.id)
        }
      }
    },
  )

  it('keeps the original anime shelf under the latest episode heading', () => {
    for (const section of bookSections) {
      for (const character of section.characters) {
        expect(
          archive.arcs
            .filter(
              (arc) =>
                arc.revealedAtEpisode > section.arc.revealedAtEpisode
                && arc.revealedAtEpisode <= character.revealedAtEpisode,
            )
            .map(({ id }) => id),
          character.id,
        ).toStrictEqual([])
      }
    }
  })

  it('gives every arc at most one shelf, and no shelf stands empty', () => {
    const headings = bookSections.map((section) => section.arc.id)

    const distinct = new Set(headings)

    expect(distinct.size).toBe(headings.length)

    for (const section of bookSections) {
      expect(section.characters.length, section.arc.id).toBeGreaterThan(0)
    }
  })
})

/** A record a place meets in one medium only. */
interface MetInOneMediumResult {
  filed: boolean
  label: string
  record: Entity | undefined
}

/** Every record a place meets in one medium only, and whether it files it. */
function metInOneMedium(archive: SeriesArchive): MetInOneMediumResult[] {
  return archive.places.flatMap((place) => {
    const dossier = archive.placeDossierOf(place)
    const filed = dossier?.filedHere ?? []

    return Object.keys(dossier?.filedHereIn ?? {}).map((id) => ({
      filed: filed.includes(id),
      label: `${place.id} → ${id}`,
      record: archive.getEntity(id),
    }))
  })
}

/** Every record a place's dossier files there, beside the place's id. */
function filedHereOf(archive: SeriesArchive): [string, string][] {
  return archive.places.flatMap((place) => {
    const filed = archive.placeDossierOf(place)?.filedHere ?? []

    return filed.map((id): [string, string] => [place.id, id])
  })
}

describe.each(LOADED_SERIES)('the places of $slug', ({ archive }) => {
  const { entities, places } = archive

  it('lists every place record, in the order the anime reaches them', () => {
    const ids = entities
      .filter((entity) => entity.kind === 'place')
      .map((entity) => entity.id)
      .toSorted(byString())
    const thresholds = places.map((place) => place.revealedAtEpisode)

    expect(places.map((place) => place.id).toSorted(byString())).toStrictEqual(
      ids,
    )
    expect(thresholds).toStrictEqual(thresholds.toSorted(byNumber()))
  })

  it('gives every place a dossier in every locale, and nothing else one', () => {
    for (const place of places) {
      const dossier = archive.placeDossierOf(place)

      expect(dossier, place.id).toBeDefined()

      for (const locale of LOCALES) {
        expect(dossier?.landmark[locale].length, place.id).toBeGreaterThan(0)
        expect(dossier?.log[locale].length, place.id).toBeGreaterThan(0)
      }
    }

    const others = entities.filter((entity) => entity.kind !== 'place')
    for (const other of others) {
      expect(archive.placeDossierOf(other), other.id).toBeUndefined()
    }
  })

  it('files every place under exactly one saga', () => {
    // The places page's saga picker reads it, and a place under none would
    // leave the page with nothing to send.
    const filed = archive.sagas
      .flatMap((saga) => saga.entries)
      .map(({ id }) => id)
    for (const place of places) {
      expect(
        filed.filter((id) => id === place.id),
        place.id,
      ).toHaveLength(1)
    }
  })

  it('files each place under an arc that opens no later than the place, in both units', () => {
    // The places page prints the arc's name beside an open place, so an arc
    // that opened later would be named while still under fog. A series that
    // files no arc record (Game of Thrones, headed by its seasons) names
    // none, and prints no arc row.
    const arcless = entities.every((entity) => entity.kind !== 'arc')
    const named = places.filter(
      (place) => archive.placeDossierOf(place)?.arc !== undefined,
    )

    expect(named).toStrictEqual(arcless ? [] : places)

    for (const place of named) {
      const arc = archive.getEntity(archive.placeDossierOf(place)?.arc ?? '')

      expect(arc?.kind, place.id).toBe('arc')
      expect(arc?.revealedAtEpisode, place.id).toBeLessThanOrEqual(
        place.revealedAtEpisode,
      )
      expect(arc?.revealedAtChapter, place.id).toBeLessThanOrEqual(
        place.revealedAtChapter,
      )
    }
  })

  it('dates every later visit after the place, in order, in both units', () => {
    // A visit at or before the place's own threshold would be its first
    // arrival, not a return; out of order, the page would list it so.
    for (const { place, visits } of visitsOf(archive)) {
      const episodes = visits.map((visit) => visit.episode)
      const chapters = visits.map((visit) => visit.chapter)
      const distinctEpisodes = new Set(episodes)
      const distinctChapters = new Set(chapters)

      // Distinct in both units: the page keys and labels each visit by its
      // episode or its chapter, whichever the reader counts in.
      expect(distinctEpisodes.size, place.id).toBe(visits.length)
      expect(distinctChapters.size, place.id).toBe(visits.length)
      expect(episodes, place.id).toStrictEqual(episodes.toSorted(byNumber()))
      expect(chapters, place.id).toStrictEqual(chapters.toSorted(byNumber()))

      for (const visit of visits) {
        expect(visit.episode, place.id).toBeGreaterThan(place.revealedAtEpisode)
        expect(visit.chapter, place.id).toBeGreaterThan(place.revealedAtChapter)

        for (const locale of LOCALES) {
          expect(visit.value[locale].trim(), place.id).not.toBe('')
        }
      }
    }
  })

  it('files here only records the archive holds, none of them places', () => {
    const filedHere = filedHereOf(archive)
    for (const [place, id] of filedHere) {
      const record = archive.getEntity(id)

      expect(record, `${place} → ${id}`).toBeDefined()
      expect(record?.kind, `${place} → ${id}`).not.toBe('place')
    }
  })

  // A place meets a record both media tell in one medium only by naming it
  // in `filedHere` too: the key thins that list in one copy (#2599).
  it('meets in one medium only records it files, both media telling them', () => {
    for (const { filed, label, record } of metInOneMedium(archive)) {
      expect(filed, label).toBe(true)
      expect(record, label).toBeDefined()
      expect(record?.source, label).toBeUndefined()
    }
  })

  it('finds every place by id, and nothing else', () => {
    for (const entity of entities) {
      expect(archive.getPlace(entity.id), entity.id).toBe(
        entity.kind === 'place' ? entity : undefined,
      )
    }
  })
})

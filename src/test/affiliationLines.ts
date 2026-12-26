import { groupsOf } from '~/data/series'
import type { LocalizedText } from '~/data/types'
import { SEA_LABELS } from '~/i18n/dictionaries/one-piece/seas'
import { LOCALES } from '~/i18n/locales'
import { factionMembers } from '~/server/archive/factions.server'
import { COPIES } from '~/server/copy.server'

import { opCharacterPage, opRelationshipsPage } from './archive'
import { FACTION_UNITS, type FactionUnit, readerOf } from './factionMembers'
import { bookmarkAt, recordIn } from './gates'
import { loadedSeries } from './series'

/**
 * What the tests of a saga's affiliations share: the lines they pin for a
 * character, and what One Piece's archive tells of them at a bookmark.
 */

const { archive } = loadedSeries('one-piece')

/** Null in the medium that does not tell the step. */
export type Stage = [
  episode: null | number,
  chapter: null | number,
  italian: string,
  english: string,
]
export type LineField = 'affiliation' | 'epithet' | 'role'
export type LineTimeline = [id: string, field: LineField, stages: Stage[]]

/**
 * A line kept out of a character's own until its pair of gates; no episode
 * where the manga alone tells it.
 */
export type Hidden = [
  id: string,
  episode: null | number,
  chapter: number,
  said: RegExp,
]

export interface ToldLine {
  gate: number
  text: LocalizedText
}

/** One line of a timeline, from its gate to the last bookmark that keeps it. */
export interface LineCase extends ToldLine {
  before: LocalizedText | undefined
  field: LineField
  id: string
  unit: FactionUnit
  until: number
}

export interface HiddenCase {
  gate: number
  id: string
  said: RegExp
  unit: FactionUnit
}

/** The last bookmark of each medium. */
export const END = { episode: 1180, chapter: 1172 }

/** The stages one medium tells, the last of those that share a gate. */
function told(stages: Stage[], unit: FactionUnit): ToldLine[] {
  const lines = new Map<number, LocalizedText>()

  for (const [episode, chapter, italian, english] of stages) {
    const gate = unit === 'episode' ? episode : chapter

    if (gate !== null) {
      lines.set(gate, { it: italian, en: english })
    }
  }

  return [...lines].map(([gate, text]) => ({ gate, text }))
}

/** Each line of each timeline, in the media that tell it. */
export function lineCases(timelines: LineTimeline[]): LineCase[] {
  return timelines.flatMap(([id, field, stages]) =>
    FACTION_UNITS.flatMap((unit) =>
      told(stages, unit).map(({ gate, text }, index, all) => ({
        before: index === 0 ? undefined : all.at(index - 1)?.text,
        field,
        gate,
        id,
        text,
        unit,
        until: (all.at(index + 1)?.gate ?? END[unit] + 1) - 1,
      })),
    ),
  )
}

/**
 * Each hidden line, once in each medium that tells it, whatever the case it is
 * written in.
 */
export function hiddenCases(hidden: Hidden[]): HiddenCase[] {
  return hidden.flatMap(([id, episode, chapter, said]) => {
    if (!said.ignoreCase) {
      throw new Error(`${String(said)} misses the same words in another case`)
    }

    return [
      ...(episode === null ?
        []
      : [{ gate: episode, id, said, unit: 'episode' as const }]),
      { gate: chapter, id, said, unit: 'chapter' as const },
    ]
  })
}

/** One field of a character, as a reader at a count reads it. */
export function lineAt(
  { field, id, unit }: Pick<LineCase, 'field' | 'id' | 'unit'>,
  count: number,
): unknown {
  const record = recordIn(archive, id)
  const reader = readerOf(archive, unit, count)
  if (field !== 'role') {
    return archive.latestOf(reader, record, field)
  }

  // A single role carries no date: it opens with the record.
  return reader.sees(record) ? archive.roleOf(reader, record) : undefined
}

/** A character's current lines and group names, as one reader reads them. */
export function linesOf(id: string, unit: FactionUnit, count: number): string {
  const reader = readerOf(archive, unit, count)
  const record = recordIn(archive, id)
  const groups = archive.entities
    .filter((entity) => entity.kind === 'faction' && reader.sees(entity))
    .filter((faction) => {
      const { current, former } = factionMembers(faction, reader)
      return [...current, ...former].some((member) => member.id === id)
    })
    .map(({ name }) => name)

  return JSON.stringify([
    archive.roleOf(reader, record),
    archive.latestOf(reader, record, 'affiliation'),
    archive.latestOf(reader, record, 'epithet'),
    groups,
  ])
}

/** What a text says of a correction: its new words, its old ones. */
export interface Correction {
  now: boolean
  old: boolean
}

export const CORRECT: Correction = { now: true, old: false }

/**
 * Whether a corrected text says its new words, and whether it still says the
 * old ones anywhere, whatever their case: a banned phrase can open a sentence.
 */
export function correctionIn(
  text: string | undefined,
  now: string,
  gone: string,
): Correction {
  return {
    now: text?.includes(now) ?? false,
    old: text?.toLowerCase().includes(gone.toLowerCase()) ?? false,
  }
}

/** Everything the archive writes of a record, whatever the bookmark. */
export function textsOf(id: string): string {
  const record = recordIn(archive, id)
  return JSON.stringify([
    record.summary,
    archive.dossierOf(record),
    archive.placeDossierOf(record),
  ])
}

/**
 * Everything One Piece says in Italian, whatever the bookmark. The archive
 * files the texts of a record, a ship and a fruit behind lookups, so they are
 * read beside it, with the copy and the names of the groups and seas.
 */
export function italianTexts(): string {
  const { fruits, ships } = archive.features
  const filed = archive.entities.map((entity) => [
    archive.dossierOf(entity),
    archive.placeDossierOf(entity),
    ships?.shipDossierOf(entity),
    fruits?.fruitLogOf(entity),
  ])

  return JSON.stringify(
    [archive, filed, COPIES['one-piece'], groupsOf('one-piece'), SEA_LABELS],
    (key, value: unknown) => (key === 'en' ? undefined : value),
  )
}

/**
 * All a character's page says at a bookmark, in both languages: facts,
 * summary, log, stories and relationship cards.
 */
export function pageText(id: string, unit: FactionUnit, count: number): string {
  const bookmark = bookmarkAt(unit, count)

  return JSON.stringify(
    LOCALES.map((locale) => [
      opCharacterPage(id, bookmark, locale),
      opRelationshipsPage(id, bookmark, locale),
    ]),
  )
}

/**
 * A card that turns: its owner, whom it is about, and the whole card in each
 * language one step before its pair of gates and at it. Empty for no card yet.
 */
export type Turned = [
  id: string,
  card: string,
  episode: null | number,
  chapter: null | number,
  before: string[],
  after: string[],
]

export interface TurnedCase {
  after: string[]
  before: string[]
  card: string
  gate: number
  id: string
  unit: FactionUnit
}

/** A turned card, once in each medium that tells the turn. */
export function turnedCases(turned: Turned[]): TurnedCase[] {
  return FACTION_UNITS.flatMap((unit) =>
    turned.flatMap(([id, card, episode, chapter, before, after]) => {
      const gate = unit === 'episode' ? episode : chapter
      const turn = { after, before, card, id, unit }

      return gate === null ? [] : { ...turn, gate }
    }),
  )
}

/** The card a character's page shows about another, in English and Italian. */
export function cardOn(
  { card, id, unit }: Pick<TurnedCase, 'card' | 'id' | 'unit'>,
  count: number,
): string[] {
  return (['en', 'it'] as const).flatMap((locale) =>
    opRelationshipsPage(id, bookmarkAt(unit, count), locale)
      .filter(({ person }) => person.id === card)
      .map(({ summary, type }) => `${type}. ${summary}`),
  )
}

/**
 * What nobody's page may hint at one step below its scene: facts, summary,
 * log, stories and relationship cards, in both languages. Someone's page must
 * say it at the gate, or the words are the wrong ones.
 */
export interface Untold {
  chapter: number
  /** Null where the manga alone tells it. */
  episode: null | number
  /** Whose pages are read. */
  on: string[]
  said: RegExp
  what: string
}

export type UntoldCase = Pick<Untold, 'on' | 'said' | 'what'> & {
  gate: number
  unit: FactionUnit
}

/** Each untold matter, once in each medium that tells it. */
export function untoldCases(untold: Untold[]): UntoldCase[] {
  return untold.flatMap(({ chapter, episode, ...row }) => [
    ...(episode === null ?
      []
    : [{ ...row, gate: episode, unit: 'episode' as const }]),
    { ...row, gate: chapter, unit: 'chapter' as const },
  ])
}

/** Whose page says it at a bookmark. */
export function whoSays(
  { on, said }: Pick<Untold, 'on' | 'said'>,
  unit: FactionUnit,
  count: number,
): string[] {
  return on.filter((id) => said.test(pageText(id, unit, count)))
}

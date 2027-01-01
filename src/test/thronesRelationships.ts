import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Relationship, SeriesArchive } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import { relationshipsPage } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { withoutDrawings } from '~/test/archive'
import { type CardRange, cardRanges, lastCountOf } from '~/test/cardRanges'
import { bookmarkAt, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The kit of the Game of Thrones stage-6 relationship tests (#1943): one row
 * per step, written from the scene, and the cards a reader sees at a count.
 * Every stage's tests can also hold a card to its words for as long as it
 * stays on the page (`HeldRow`, `checkHeld`).
 * The expected words and counts come from the rows alone; the kit reads the
 * archive for the dial's ceilings, for the entries a table must list
 * (`stageSixSteps`), and for where a `HeldRow` with no `through` stops: the
 * end of the card at its pin, or of the medium.
 */

const { archive } = loadedSeries('game-of-thrones')

/**
 * The first episode at which a season-8 snapshot changes who an owner's page
 * shows. A season-7 test checks its last page up to that count, and the
 * season-8 group's own test pins the page from there: the Winterfell group
 * (#2642), thronesSeason8WinterfellRelationships.test.ts, the Long Night
 * (#2646), thronesSeason8LongNightRelationships.test.ts, and King's Landing's
 * returning characters (#2650),
 * thronesSeason8KingsLandingReturningRelationships.test.ts, and the road
 * south's returning characters (#2654),
 * thronesSeason8RoadSouthReturningRelationships.test.ts, and the aftermath's
 * returning characters (#2658),
 * thronesSeason8AftermathReturningRelationships.test.ts.
 */
export const SEASON_8_PAGES: Record<string, number> = {
  'arya-stark': 68,
  'beric-dondarrion': 70,
  'bran-stark': 68,
  'brienne-of-tarth': 73,
  'bronn': 68,
  'cersei-lannister': 71,
  'daenerys-targaryen': 68,
  'drogon': 72,
  'edmure-tully': 73,
  'euron-greyjoy': 72,
  'gendry': 68,
  'grey-worm': 71,
  'jaime-lannister': 68,
  'jon-snow': 68,
  'jorah-mormont': 69,
  'lyanna-mormont': 69,
  'melisandre': 70,
  'missandei': 71,
  'podrick-payne': 73,
  'qyburn': 68,
  'rhaegal': 71,
  'samwell-tarly': 70,
  'sandor-clegane': 70,
  'sansa-stark': 68,
  'theon-greyjoy': 69,
  'tyrion-lannister': 73,
  'varys': 71,
}

/** One step of an owner's page: the words new on one person's card. */
export interface RelationshipPin {
  /** The count the step opens at, in `unit`. */
  at: number
  /** The count of the other medium that orders the entry. */
  order: number
  owner: string
  person: string
  unit: Unit
  words: Record<Locale, string>
}

/** An owner's cards at a bookmark, drawings left out. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(
    relationshipsPage(id, readerFor(archive, bookmark, locale)),
  )
}

/** The card an owner shows on a person at a count, if any. */
function relationOn(
  [owner, person]: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): RelationshipView | undefined {
  return projected(owner, bookmarkAt(unit, count), locale).find(
    (relation) => relation.person.id === person,
  )
}

/** The summary an owner shows on a person at a count, if any. */
export function cardOn(
  pair: [string, string],
  at: [Unit, number],
  locale: Locale,
): string | undefined {
  return relationOn(pair, at, locale)?.summary
}

/** The type an owner gives a person at a count, if any. */
export function typeOn(
  pair: [string, string],
  at: [Unit, number],
  locale: Locale,
): string | undefined {
  return relationOn(pair, at, locale)?.type
}

/** The people an owner shows cards on at a count. */
export function people(
  owner: string,
  [unit, count]: [Unit, number],
  locale: Locale,
): string[] {
  return projected(owner, bookmarkAt(unit, count), locale).map(
    ({ person }) => person.id,
  )
}

/** The medium a pin's step is not told in. */
function otherUnit(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** The counts after stage 5 and up to stage 6's edge, in each unit. */
const STAGE_SIX: Record<Unit, [number, number]> = {
  episode: [51, 60],
  chapter: [272, 344],
}

/**
 * An owner's snapshots told inside stage 6, as `unit count` labels in the
 * unit that tells each. A snapshot both media tell gets a label in each.
 */
export function stageSixSteps(owner: string): string[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }
  const units: Unit[] = ['episode', 'chapter']

  const entries = archive.datedOf(entity, 'relationships')

  return units.flatMap((unit) => {
    const [from, to] = STAGE_SIX[unit]

    return entries
      .filter((entry) => toldIn(entry, unit))
      .map((entry) => (unit === 'episode' ? entry.episode : entry.chapter))
      .filter(
        (count): count is number =>
          count !== undefined && count >= from && count <= to,
      )
      .map((count) => `${unit} ${String(count)}`)
  })
}

/** The `unit at` labels a table pins for an owner, each once. */
export function pinnedSteps(pins: RelationshipPin[], owner: string): string[] {
  return [
    ...new Set(
      pins
        .filter((pin) => pin.owner === owner)
        .map(({ unit, at }) => `${unit} ${String(at)}`),
    ),
  ]
}

/**
 * The two checks every row gets, in one locale. The words are new at the
 * pin: absent one count before it and present at it, so a pin moved one
 * either way fails. They never show in the other medium, at the count that
 * orders the entry or at that medium's end, which catches an entry that
 * lost its `source`. That check means something only for an owner both media
 * tell: a one-medium owner has no page in the other medium at all.
 */
export function checkPins(pins: RelationshipPin[], locale: Locale): void {
  describe('the pinned steps', () => {
    it.each(pins)(
      'opens $owner’s step on $person at $unit $at',
      ({ owner, person, unit, at, words }) => {
        expect(
          cardOn([owner, person], [unit, at - 1], locale) ?? '',
        ).not.toContain(words[locale])
        expect(cardOn([owner, person], [unit, at], locale)).toContain(
          words[locale],
        )
      },
    )

    it.each(pins)(
      'keeps $owner’s step on $person at $unit $at out of the other medium',
      ({ owner, person, unit, order, words }) => {
        const other = otherUnit(unit)

        expect(
          cardOn([owner, person], [other, order], locale) ?? '',
          `${other} ${String(order)}`,
        ).not.toContain(words[locale])
        expect(
          cardOn([owner, person], [other, lastCountOf(archive, other)], locale)
            ?? '',
          `${other} end`,
        ).not.toContain(words[locale])
      },
    )
  })
}

/**
 * What an owner's card on a person says, and no longer says, from a count on.
 * Every count and word is written from the scene; `npm run archive:cards`
 * shows how long the page keeps a card, never what it should say.
 *
 * The kit cannot tell a misspelt `gone` or `goneType` from one that is truly
 * gone: many rows name words that a review replaced before they were filed.
 * When the old words are on the card before `at`, check them there too, one
 * count before. A `gone` or `goneType` in one language leaves the other
 * unchecked.
 */
export interface HeldRow {
  /** The first count the row speaks of, in `unit`. */
  at: number
  /** Parts of a summary that are off the card, up to `through` or the medium's end. */
  gone?: Partial<Record<Locale, string[]>>
  /** A whole type that is off the card, over the same counts as `gone`. */
  goneType?: Partial<Record<Locale, string>>
  owner: string
  person: string
  /** The last count the row speaks of, when the row says one. */
  through?: number
  /** The card's whole type, up to `through` or for as long as the card at `at` stays. */
  type?: Record<Locale, string>
  unit: Unit
  /** A part of the card's summary, over the same counts as `type`. */
  words?: Record<Locale, string>
}

/** What a row wants on one card and does not find there. */
function missingOn(card: Relationship, row: HeldRow, locale: Locale): string[] {
  const type = card.type[locale]
  const words = row.words?.[locale] ?? ''

  return [
    ...(type === (row.type?.[locale] ?? type) ? [] : [`is typed "${type}"`]),
    ...(card.summary[locale].includes(words) ?
      []
    : [`does not say "${words}"`]),
  ]
}

/** What a row wants off one card and still finds there. */
function staleOn(card: Relationship, row: HeldRow, locale: Locale): string[] {
  const type = card.type[locale]

  return [
    ...(type === row.goneType?.[locale] ? [`is still typed "${type}"`] : []),
    ...(row.gone?.[locale] ?? [])
      .filter((words) => card.summary[locale].includes(words))
      .map((words) => `still says "${words}"`),
  ]
}

/** Every text a row looks for, in either language. */
function textsOf(row: HeldRow): string[] {
  const { gone = {}, goneType = {}, type = {}, words = {} } = row

  return [
    ...Object.values<string>(type),
    ...Object.values<string>(words),
    ...Object.values<string>(goneType),
    ...Object.values<string[]>(gone).flat(),
  ]
}

/** Why a row could pass without checking a card: a fault in the table. */
function tableFaults(row: HeldRow, last: number): string[] {
  const { at, through = at, unit } = row
  const texts = textsOf(row)

  return [
    ...(at >= 1 && at <= through && through <= last ?
      []
    : [
        `${unit} ${String(at)}-${String(through)} is not a range within 1-${String(last)}`,
      ]),
    ...(texts.length > 0 && !texts.includes('') ?
      []
    : ['the row has no text to check, or an empty one']),
  ]
}

const rangesOf = new WeakMap<SeriesArchive, Map<string, CardRange[]>>()

/** An owner's ranges, worked out once for all the rows that ask. */
function rangesIn(from: SeriesArchive, { owner, unit }: HeldRow): CardRange[] {
  const known = rangesOf.get(from) ?? new Map<string, CardRange[]>()
  const key = `${owner} ${unit}`
  const ranges = known.get(key) ?? cardRanges(from, owner, unit)
  rangesOf.set(from, known.set(key, ranges))

  return ranges
}

/** Where an owner's cards break a row, over the row's whole range. */
function cardFaults(
  ranges: CardRange[],
  row: HeldRow,
  locale: Locale,
): string[] {
  const { at, person, through, unit } = row
  const end = through ?? Infinity
  const cards = ranges.filter(
    ({ card, from }) => card.character === person && from <= end,
  )
  if (cards.length === 0) {
    return [`no ${unit} up to the row's end shows a card on ${person}`]
  }
  const upTo = (last: number): CardRange[] =>
    cards.filter((range) => range.through >= at && range.from <= last)
  const said = (
    { card, ...range }: CardRange,
    faultsOn: typeof missingOn,
  ): string[] =>
    faultsOn(card, row, locale).map(
      (fault) =>
        `${unit} ${String(range.from)}-${String(range.through)} ${fault}`,
    )
  const stale = upTo(end).flatMap((range) => said(range, staleOn))
  if (row.type === undefined && row.words === undefined) {
    return stale
  }

  const last = through ?? upTo(at)[0]?.through ?? at
  const held = upTo(last)
  const bare = Array.from(
    { length: last - at + 1 },
    (_, index) => at + index,
  ).filter((count) =>
    held.every((range) => count < range.from || count > range.through),
  )

  return [
    ...stale,
    ...bare.map((count) => `${unit} ${String(count)} has no card`),
    ...held.flatMap((range) => said(range, missingOn)),
  ]
}

/**
 * What is wrong with a row: a fault in the table, when the row could check
 * nothing, or else each place where the owner's cards break it.
 */
export function heldFaults(
  from: SeriesArchive,
  row: HeldRow,
  locale: Locale,
): string[] {
  const wrong = tableFaults(row, lastCountOf(from, row.unit))

  return wrong.length > 0 ? wrong : cardFaults(rangesIn(from, row), row, locale)
}

/** Checks every row over its whole range, in one locale. */
export function checkHeld(rows: HeldRow[], locale: Locale): void {
  describe('the held cards', () => {
    it.each(rows)(
      'holds $owner’s card on $person to its row from $unit $at',
      (row) => {
        expect(heldFaults(archive, row, locale)).toStrictEqual([])
      },
    )
  })
}

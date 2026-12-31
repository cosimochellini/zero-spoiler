import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

// The eighth stage's King's Landing (#2649): the cards of Eddie and Alanna,
// whom #2647 filed, each the show's alone. Every row is written from the
// scene: Eddie's campfire with Arya in "Dragonstone" (61), told on his page
// from his gate, "Winterfell" (68), where the women with Bronn tell of his
// burns, and Alanna's husband asking Arya for her in "The Bells" (72), her
// gate and her death. `order` is chapter 344, the books' last, which only
// orders a show entry. `type` is the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'eddie',
    person: 'arya-stark',
    type: { en: 'Girl at the campfire', it: 'Ragazza al bivacco' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'the soldiers shared their food and wine with her',
      it: 'i soldati hanno diviso con Arya il cibo e il vino',
    },
  },
  {
    owner: 'eddie',
    person: 'drogon',
    type: { en: 'Dragon that burned him', it: 'Drago che lo ha bruciato' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: { en: 'left him without eyelids', it: 'lasciandolo senza palpebre' },
  },
  {
    owner: 'eddie',
    person: 'daenerys-targaryen',
    type: {
      en: 'Queen he fought against',
      it: 'Regina contro cui ha combattuto',
    },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'Eddie fought for the Lannisters in the battle against her army',
      it: 'Eddie ha combattuto per i Lannister nella battaglia contro l’esercito di Daenerys',
    },
  },
  {
    owner: 'alanna',
    person: 'arya-stark',
    type: {
      en: 'Stranger her husband asked',
      it: 'Sconosciuta interpellata dal marito',
    },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'asked Arya whether Arya had seen her',
      it: 'ha chiesto ad Arya se avesse visto Alanna',
    },
  },
]

/**
 * Each owner's page: its gate, the count it dies at when it does, and the
 * people it shows from the gate to the end of the show. Neither page takes a
 * later snapshot, so every card is carried unchanged from the gate.
 */
const PAGES: {
  death?: number
  gate: number
  owner: string
  shown: string[]
}[] = [
  {
    owner: 'eddie',
    gate: 68,
    shown: ['arya-stark', 'drogon', 'daenerys-targaryen'],
  },
  { owner: 'alanna', gate: 72, death: 72, shown: ['arya-stark'] },
]

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

const { archive } = loadedSeries('game-of-thrones')

/**
 * An owner's snapshots, as the episodes that tell them. A page opens no
 * earlier than its owner, so a snapshot moved below the gate would still
 * show at the gate: this reads the filed counts themselves.
 */
function snapshotEpisodes(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
}

describe.each(LOCALES)(
  'Game of Thrones eighth-stage King’s Landing relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(PAGES)(
      'files $owner’s one snapshot at episode $gate',
      ({ owner, gate }) => {
        expect(snapshotEpisodes(owner)).toStrictEqual([gate])
      },
    )

    it.each(PAGES)(
      'opens $owner’s page at episode $gate, and not before',
      ({ owner, gate }) => {
        expect(people(owner, ['episode', gate - 1], locale)).toStrictEqual([])
        expect(people(owner, ['episode', gate], locale).length).toBeGreaterThan(
          0,
        )
      },
    )

    it.each(PAGES)(
      'shows $owner’s cards from episode $gate to the end of the show',
      ({ owner, gate, shown }) => {
        for (let count = gate; count <= SHOW_END; count += 1) {
          expect(
            people(owner, ['episode', count], locale).toSorted(byId),
            `episode ${String(count)}`,
          ).toStrictEqual(shown.toSorted(byId))
        }
      },
    )

    // Every card is carried unchanged from the gate, the cards Alanna dies
    // with included.
    it.each(PAGES)(
      'carries $owner’s cards unchanged from episode $gate to the end of the show',
      ({ owner, gate, shown }) => {
        for (const person of shown) {
          const opened = cardOn([owner, person], ['episode', gate], locale)

          expect(opened, person).toBeDefined()
          for (let count = gate + 1; count <= SHOW_END; count += 1) {
            expect(
              cardOn([owner, person], ['episode', count], locale),
              `${person} at episode ${String(count)}`,
            ).toBe(opened)
          }
        }
      },
    )

    it.each(PAGES)('gives $owner no page to a book reader', ({ owner }) => {
      expect(people(owner, ['chapter', BOOKS_END], locale)).toStrictEqual([])
    })
  },
)

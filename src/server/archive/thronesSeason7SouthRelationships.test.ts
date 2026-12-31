import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

// The seventh stage's war in the south (#2572): the cards of Dickon Tarly,
// whom #2570 filed, each the show's alone. Every row is written from the
// scene: Cersei's court and Jaime's wrong name in "Stormborn" (62), the fall
// of Highgarden in "The Queen's Justice" (63), the ride from Highgarden and the Dothraki charge in "The Spoils of War" (64),
// and the prisoners before Daenerys in "Eastwatch" (65), where he dies.
// `order` is chapter 344, the books' last, which only orders a show entry.
// `type` is the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'dickon-tarly',
    person: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Randyll warns that Daenerys has three dragons',
      it: 'Randyll ricorda che Daenerys ha tre draghi',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'samwell-tarly',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'their father told Sam it was his last night there',
      it: 'il padre ha detto a Sam che era la sua ultima notte lì',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'not follow House Tyrell to Daenerys',
      it: 'invece di seguire Casa Tyrell al fianco di Daenerys',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'jaime-lannister',
    type: { en: 'The queen’s commander', it: 'Comandante della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'he takes Dickon for a “Rickard”',
      it: 'scambia Dickon per un “Rickard”',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Dickon is at his side when Jaime’s army takes Highgarden',
      it: 'Dickon è al suo fianco quando l’esercito di Jaime prende Alto Giardino',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Dickon and his father march with him on Highgarden',
      it: 'Dickon e il padre marciano con lui su Alto Giardino',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Jaime’s army took Highgarden, his first battle',
      it: 'l’esercito di Jaime ha preso Alto Giardino, la sua prima battaglia',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'jaime-lannister',
    type: { en: 'Commander he saved', it: 'Comandante da lui salvato' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Dickon stabs a warrior who has Jaime in trouble',
      it: 'Dickon pugnala un guerriero che ha messo Jaime in difficoltà',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'bronn',
    type: { en: 'Jaime’s sellsword', it: 'Mercenario di Jaime' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: { en: 'He laughs at Dickon’s name', it: 'Ride del nome di Dickon' },
  },
  {
    owner: 'dickon-tarly',
    person: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'the two are burned by Drogon at her command',
      it: 'i due vengono bruciati da Drogon per ordine di Daenerys',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'she has Drogon burn them both',
      it: 'lei li fa bruciare entrambi da Drogon',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'he is the future of House Tarly',
      it: 'è il futuro di Casa Tarly',
    },
  },
]

/**
 * A card whose words stay and whose type changes: the type it takes at `at`,
 * and the one it had the count before.
 */
const RETYPED: {
  at: number
  before: Record<Locale, string>
  person: string
  type: Record<Locale, string>
}[] = [
  {
    person: 'jaime-lannister',
    at: 63,
    before: { en: 'The queen’s commander', it: 'Comandante della regina' },
    type: { en: 'Commander', it: 'Comandante' },
  },
]

/** A card carried unchanged from one snapshot through a later count. */
const CARRIED: { from: number; person: string; through: number }[] = [
  { person: 'samwell-tarly', from: 62, through: 65 },
  { person: 'cersei-lannister', from: 62, through: 64 },
]

/** Dickon's snapshots: the people his page shows from each count. */
const STEPS: { at: number; shown: string[] }[] = [
  {
    at: 62,
    shown: [
      'randyll-tarly',
      'samwell-tarly',
      'cersei-lannister',
      'jaime-lannister',
    ],
  },
  {
    at: 63,
    shown: [
      'randyll-tarly',
      'samwell-tarly',
      'cersei-lannister',
      'jaime-lannister',
    ],
  },
  {
    at: 64,
    shown: [
      'randyll-tarly',
      'samwell-tarly',
      'cersei-lannister',
      'jaime-lannister',
      'bronn',
    ],
  },
  {
    at: 65,
    shown: [
      'randyll-tarly',
      'samwell-tarly',
      'jaime-lannister',
      'daenerys-targaryen',
      'tyrion-lannister',
    ],
  },
]

const OWNER = 'dickon-tarly'

/** His gate, and the count he dies at, keeping the cards he died with. */
const GATE = 62
const DEATH = 65

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/**
 * The last episode before the sweep rewords Dickon's card on Jaime, who
 * leaves Cersei's armies at 67 (#2634, thronesSeason8StaleCards.test.ts).
 */
const REWORDED = 66

describe.each(LOCALES)(
  'Game of Thrones seventh-stage war in the south relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(RETYPED)(
      'retypes dickon-tarly’s card on $person at episode $at',
      ({ person, at, before, type }) => {
        expect(typeOn([OWNER, person], ['episode', at - 1], locale)).toBe(
          before[locale],
        )
        expect(typeOn([OWNER, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(CARRIED)(
      'carries dickon-tarly’s card on $person unchanged from episode $from to $through',
      ({ person, from, through }) => {
        const opened = cardOn([OWNER, person], ['episode', from], locale)

        expect(opened).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardOn([OWNER, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it('opens dickon-tarly’s page at his gate, and not before', () => {
      expect(people(OWNER, ['episode', GATE - 1], locale)).toStrictEqual([])
      expect(people(OWNER, ['episode', GATE], locale).length).toBeGreaterThan(0)
    })

    it.each(STEPS)(
      'shows dickon-tarly’s cards from episode $at',
      ({ at, shown }) => {
        const next = STEPS.find((step) => step.at > at)?.at ?? SHOW_END + 1

        for (let count = at; count < next; count += 1) {
          expect(
            people(OWNER, ['episode', count], locale).toSorted(byId),
            `episode ${String(count)}`,
          ).toStrictEqual(shown.toSorted(byId))
        }
      },
    )

    it('gives dickon-tarly no page to a book reader', () => {
      expect(people(OWNER, ['chapter', BOOKS_END], locale)).toStrictEqual([])
    })

    it('keeps the cards dickon-tarly died with until season 8 rewords one', () => {
      const shown = STEPS.at(-1)?.shown ?? []

      expect(shown).not.toStrictEqual([])
      for (const person of shown) {
        const opened = cardOn([OWNER, person], ['episode', DEATH], locale)

        for (let count = DEATH + 1; count <= REWORDED; count += 1) {
          expect(
            cardOn([OWNER, person], ['episode', count], locale),
            `${person} at episode ${String(count)}`,
          ).toBe(opened)
        }
      }
    })
  },
)

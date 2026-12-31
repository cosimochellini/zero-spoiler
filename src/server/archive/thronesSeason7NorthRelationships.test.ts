import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

// The seventh stage at Winterfell and in the North (#2563): the cards of the
// three characters #2561 filed, each the show's alone and pinned at its
// owner's gate. Every row is written from the scene: Ned Umber's oath in
// "Dragonstone" (61), and Bran and Sam's talk at Winterfell, with Bran's
// vision of the wedding, in "The Dragon and the Wolf" (67). `order` is
// chapter 344, the books' last, which only orders a show entry. `type` is
// the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'ned-umber',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'swears fealty to House Stark, now and always',
      it: 'giura fedeltà a Casa Stark, ora e per sempre',
    },
  },
  {
    owner: 'ned-umber',
    person: 'sansa-stark',
    type: { en: 'Lady of House Stark', it: 'Lady di Casa Stark' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'give Last Hearth to a house that stayed loyal',
      it: 'dare l’Ultimo Focolare a una casata rimasta fedele',
    },
  },
  {
    owner: 'lyanna-stark',
    person: 'rhaegar-targaryen',
    type: { en: 'Husband', it: 'Marito' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'married him to Lyanna in secret, before a heart tree',
      it: 'lo sposò in segreto a Lyanna, davanti a un albero del cuore',
    },
  },
  {
    owner: 'lyanna-stark',
    person: 'jon-snow',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Her son by Rhaegar, born in a tower in Dorne',
      it: 'Il figlio avuto da Rhaegar, nato in una torre a Dorne',
    },
  },
  {
    owner: 'lyanna-stark',
    person: 'eddard-stark',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'keep the boy safe from Robert',
      it: 'proteggere il bambino da Robert',
    },
  },
  {
    owner: 'lyanna-stark',
    person: 'bran-stark',
    type: { en: 'Nephew', it: 'Nipote' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'then marrying Rhaegar before a heart tree',
      it: 'poi mentre sposa Rhaegar davanti a un albero del cuore',
    },
  },
  {
    owner: 'lyanna-stark',
    person: 'robert-baratheon',
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Robert believed that Rhaegar had kidnapped her',
      it: 'Robert credeva che Rhaegar l’avesse rapita',
    },
  },
  {
    owner: 'rhaegar-targaryen',
    person: 'lyanna-stark',
    type: { en: 'Wife', it: 'Moglie' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Rhaegar married Lyanna in secret, before a heart tree',
      it: 'Rhaegar sposò Lyanna in segreto, davanti a un albero del cuore',
    },
  },
  {
    owner: 'rhaegar-targaryen',
    person: 'jon-snow',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Jon is Rhaegar’s trueborn son',
      it: 'Jon è figlio legittimo di Rhaegar',
    },
  },
  {
    owner: 'rhaegar-targaryen',
    person: 'robert-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Robert killed Rhaegar in the rebellion',
      it: 'Robert uccise Rhaegar nella ribellione',
    },
  },
  {
    owner: 'rhaegar-targaryen',
    person: 'daenerys-targaryen',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: { en: 'His younger sister.', it: 'La sorella minore.' },
  },
]

/** Each owner's gate and the people its page shows from there. */
const OWNERS: { gate: number; owner: string; shown: string[] }[] = [
  { owner: 'ned-umber', gate: 61, shown: ['jon-snow', 'sansa-stark'] },
  {
    owner: 'lyanna-stark',
    gate: 67,
    shown: [
      'rhaegar-targaryen',
      'jon-snow',
      'eddard-stark',
      'bran-stark',
      'robert-baratheon',
    ],
  },
  {
    owner: 'rhaegar-targaryen',
    gate: 67,
    shown: [
      'lyanna-stark',
      'jon-snow',
      'robert-baratheon',
      'daenerys-targaryen',
    ],
  },
]

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/**
 * The owners whose cards a season-8 snapshot rewords (#2634), and the last
 * episode before it; thronesSeason8StaleCards.test.ts pins that snapshot.
 */
const REWORDED: Record<string, number> = { 'ned-umber': 67 }

/** The last episode an owner's season-7 cards hold unchanged. */
function keptThrough(owner: string): number {
  return REWORDED[owner] ?? SHOW_END
}

describe.each(LOCALES)(
  'Game of Thrones seventh-stage North relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(OWNERS)(
      'opens $owner’s page at episode $gate, and not before',
      ({ owner, gate, shown }) => {
        expect(people(owner, ['episode', gate - 1], locale)).toStrictEqual([])
        expect(
          people(owner, ['episode', gate], locale).toSorted(byId),
        ).toStrictEqual(shown.toSorted(byId))
      },
    )

    it.each(OWNERS)('gives $owner no page to a book reader', ({ owner }) => {
      expect(people(owner, ['chapter', BOOKS_END], locale)).toStrictEqual([])
    })

    it.each(OWNERS)(
      'keeps $owner’s cards unchanged to the end of the show or season 8’s rewording',
      ({ owner, gate, shown }) => {
        for (const person of shown) {
          const opened = cardOn([owner, person], ['episode', gate], locale)
          const type = PINS.find(
            (pin) => pin.owner === owner && pin.person === person,
          )?.type[locale]

          for (let count = gate + 1; count <= keptThrough(owner); count += 1) {
            const where = `${person} at episode ${String(count)}`

            expect(
              cardOn([owner, person], ['episode', count], locale),
              where,
            ).toBe(opened)
            expect(
              typeOn([owner, person], ['episode', count], locale),
              where,
            ).toBe(type)
          }
        }
      },
    )
  },
)

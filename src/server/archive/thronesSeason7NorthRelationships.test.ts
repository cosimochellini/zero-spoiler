import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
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
// chapter 344, the books' last, which only orders a show entry.
const PINS: RelationshipPin[] = [
  {
    owner: 'ned-umber',
    person: 'jon-snow',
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

describe.each(LOCALES)(
  'Game of Thrones seventh-stage North relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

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
      'keeps $owner’s cards unchanged to the end of the show',
      ({ owner, gate, shown }) => {
        for (const person of shown) {
          const opened = cardOn([owner, person], ['episode', gate], locale)
          const type = typeOn([owner, person], ['episode', gate], locale)

          for (let count = gate + 1; count <= SHOW_END; count += 1) {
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

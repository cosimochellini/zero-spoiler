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

// The eighth stage's newcomers of the road south and the fall (#2653) and
// of the aftermath (#2657): the cards of Martha, whom #2651 filed, and of
// Ebrose, whom #2655 filed, each the show's alone. Every row is written from
// the scene: Martha's report to Varys on Dragonstone in "The Bells" (72), her
// gate, with the crypts of "The Long Night" (70), where she is unnamed; and
// Ebrose's season-7 scenes at the Citadel with Sam, Jorah and the Conclave,
// told from his gate, "The Iron Throne" (73), where Sam shows Tyrion his
// history. `order` is chapter 344, the books' last, which only orders a show
// entry. `type` is the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'martha',
    person: 'varys',
    type: { en: 'Man she spied for', it: 'Uomo per cui faceva la spia' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Martha hid with Varys in the crypts of Winterfell',
      it: 'Martha si è nascosta con Varys nelle cripte di Grande Inverno',
    },
  },
  {
    owner: 'martha',
    person: 'daenerys-targaryen',
    type: { en: 'Woman she reported on', it: 'Donna su cui riferiva' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Daenerys’s soldiers were always on alert',
      it: 'i soldati di Daenerys erano sempre all’erta',
    },
  },
  {
    owner: 'ebrose',
    person: 'samwell-tarly',
    type: {
      en: 'Former student who helped name his history',
      it: 'Ex allievo che ha aiutato a dare il titolo alla storia di Ebrose',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Ebrose set Sam to copying old manuscripts',
      it: 'Ebrose ha messo Samwell a copiare vecchi manoscritti',
    },
  },
  {
    owner: 'ebrose',
    person: 'jorah-mormont',
    type: { en: 'Patient he gave up on', it: 'Paziente dato per spacciato' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Ebrose judged Jorah’s greyscale too far gone to treat',
      it: 'Ebrose ha giudicato il morbo grigio di Jorah troppo avanzato',
    },
  },
  {
    owner: 'ebrose',
    person: 'bran-stark',
    type: {
      en: 'Sender of a letter he doubted',
      it: 'Autore di una lettera messa in dubbio da Ebrose',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'doubted Bran’s letter about the army of the dead',
      it: 'hanno dubitato della lettera di Bran sull’esercito dei morti',
    },
  },
  {
    owner: 'ebrose',
    person: 'tyrion-lannister',
    type: {
      en: 'Man his history leaves out',
      it: 'Uomo escluso dalla storia di Ebrose',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Samwell said that Tyrion was not mentioned in it',
      it: 'nel libro Tyrion non era nominato',
    },
  },
  {
    owner: 'ebrose',
    person: 'weyland',
    type: {
      en: 'Maester whose body he dissected',
      it: 'Maestro di cui ha sezionato il corpo',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'judged from the liver that Weyland had drunk heavily',
      it: 'dal fegato ha giudicato che Weyland beveva molto',
    },
  },
]

/**
 * Each owner's page: its gate, and the people it shows from the gate to the
 * end of the show. Neither page takes a later snapshot, so every card is
 * carried unchanged from the gate.
 */
const PAGES: { gate: number; owner: string; shown: string[] }[] = [
  { owner: 'martha', gate: 72, shown: ['varys', 'daenerys-targaryen'] },
  {
    owner: 'ebrose',
    gate: 73,
    shown: [
      'samwell-tarly',
      'jorah-mormont',
      'bran-stark',
      'tyrion-lannister',
      'weyland',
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
  'Game of Thrones eighth-stage newcomers’ relationships, the road south and the aftermath, in %s',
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

    // Every card is carried unchanged from the gate.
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

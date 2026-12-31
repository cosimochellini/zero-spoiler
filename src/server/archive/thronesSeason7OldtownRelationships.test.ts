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

// The seventh stage's Oldtown and the Citadel (#2617): the season-7 cards of
// the returning characters Samwell Tarly and Gilly, each the show's alone.
// Every row is written from the scene, as the Game of Thrones Wiki's
// synopses tell it: the dragonglass under Dragonstone in "Dragonstone" (61),
// Jorah's cure in "Stormborn" (62) and "The Queen's Justice" (63), Bran's
// raven, the High Septon's diary and the road out of Oldtown in "Eastwatch"
// (65), and Bran's revelation at Winterfell in "The Dragon and the Wolf"
// (67). `order` is chapter 344, the books' last, which only orders a show
// entry. `type` is the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    type: { en: 'Woman he loves', it: 'Donna che ama' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'in a book from the forbidden section, of the dragonglass under Dragonstone',
      it: 'in un libro della sezione proibita, del vetro di drago sotto Roccia del Drago',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Dragonstone stands on a mountain of dragonglass, and writes to tell him',
      it: 'Roccia del Drago sorge su una montagna di vetro di drago, e gli scrive',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jorah-mormont',
    type: { en: 'Patient', it: 'Paziente' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that night Sam cuts away the greyscale in secret',
      it: 'quella notte Sam gli asporta il morbo grigio di nascosto',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jorah-mormont',
    type: { en: 'Man he cured', it: 'Uomo che ha guarito' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Healed, Jorah thanks Sam and shakes his hand',
      it: 'Guarito, Jorah ringrazia Sam e gli stringe la mano',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'bran-stark',
    type: { en: 'Jon’s brother', it: 'Fratello di Jon' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Sam vouches for him before the archmaesters, but they doubt the letter',
      it: 'Sam garantisce per lui davanti agli arcimaestri, ma loro dubitano',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    type: { en: 'Woman he loves', it: 'Donna che ama' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He gives up the Citadel and leaves Oldtown with Gilly and her son',
      it: 'Rinuncia alla Cittadella e lascia Vecchia Città con Gilly e il bambino',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'the archmaester knows, and Sam leaves without being told',
      it: 'l’arcimaestro lo sa, e Sam parte senza che nessuno gliel’abbia detto',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'bran-stark',
    type: { en: 'Jon’s cousin', it: 'Cugino di Jon' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Jon is the son of Rhaegar Targaryen and Lyanna Stark',
      it: 'Jon è figlio di Rhaegar Targaryen e di Lyanna Stark',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'had his first marriage annulled and wed Lyanna, so Jon is no bastard',
      it: 'ha sposato Lyanna, quindi Jon non è un bastardo',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    type: { en: 'Woman he loves', it: 'Donna che ama' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'who reaches Winterfell with Sam and her son',
      it: 'arrivata a Grande Inverno con Sam e il bambino',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Sam reads of a mountain of dragonglass under Dragonstone',
      it: 'Sam legge di una montagna di vetro di drago sotto Roccia del Drago',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'the annulment of a “Prince Ragger”’s marriage and his wedding in Dorne',
      it: 'l’annullamento del matrimonio di un “principe Ragger” e le sue nozze a Dorne',
    },
  },
  {
    owner: 'gilly',
    person: 'randyll-tarly',
    type: { en: 'Sam’s father', it: 'Padre di Sam' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Randyll will not bend the knee, and Daenerys has Drogon burn him',
      it: 'Randyll non piega il ginocchio, e Daenerys lo fa bruciare da Drogon',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'who brings her and her son to Winterfell',
      it: 'che porta lei e il bambino a Grande Inverno',
    },
  },
]

/** Each owner's snapshots: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'samwell-tarly': [
    {
      at: 61,
      shown: ['gilly', 'jon-snow', 'randyll-tarly', 'alliser-thorne', 'aemon'],
    },
    {
      at: 62,
      shown: ['jorah-mormont', 'gilly', 'jon-snow', 'randyll-tarly', 'aemon'],
    },
    {
      at: 63,
      shown: ['jorah-mormont', 'gilly', 'jon-snow', 'randyll-tarly', 'aemon'],
    },
    {
      at: 65,
      shown: [
        'bran-stark',
        'gilly',
        'jon-snow',
        'jorah-mormont',
        'randyll-tarly',
      ],
    },
    {
      at: 67,
      shown: [
        'bran-stark',
        'jon-snow',
        'gilly',
        'jorah-mormont',
        'randyll-tarly',
      ],
    },
  ],
  'gilly': [
    { at: 61, shown: ['samwell-tarly', 'randyll-tarly', 'aemon', 'craster'] },
    { at: 65, shown: ['samwell-tarly', 'randyll-tarly', 'aemon', 'craster'] },
    { at: 67, shown: ['samwell-tarly', 'randyll-tarly', 'aemon', 'craster'] },
  ],
}

/**
 * A card carried unchanged from one snapshot through a later count: the
 * season-6 cards that season 7 leaves as they are, and the new ones it
 * repeats.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'samwell-tarly', person: 'gilly', from: 61, through: 64 },
  { owner: 'samwell-tarly', person: 'jon-snow', from: 61, through: 66 },
  { owner: 'samwell-tarly', person: 'jorah-mormont', from: 63, through: 69 },
  { owner: 'samwell-tarly', person: 'randyll-tarly', from: 56, through: 64 },
  { owner: 'samwell-tarly', person: 'randyll-tarly', from: 65, through: 67 },
  { owner: 'samwell-tarly', person: 'aemon', from: 47, through: 64 },
  { owner: 'samwell-tarly', person: 'alliser-thorne', from: 53, through: 61 },
  { owner: 'gilly', person: 'samwell-tarly', from: 61, through: 64 },
  { owner: 'gilly', person: 'randyll-tarly', from: 56, through: 64 },
  { owner: 'gilly', person: 'randyll-tarly', from: 65, through: 73 },
  { owner: 'gilly', person: 'aemon', from: 47, through: 73 },
  { owner: 'gilly', person: 'craster', from: 24, through: 73 },
]

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73

/**
 * The owners whose people a season-8 snapshot of the Long Night (#2646)
 * changes, and the episode it does; their season-7 pages hold until the count
 * before. thronesSeason8LongNightRelationships.test.ts checks them from there.
 */
const SEASON_8_PAGES: Record<string, number> = { 'samwell-tarly': 70 }
const BOOKS_END = 344

/**
 * Each owner's book page at the books' end, which season 7 leaves as it
 * was: the cards of A Dance with Dragons.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'samwell-tarly': ['aemon', 'alleras', 'marwyn', 'gilly', 'jon-snow'],
  'gilly': ['dareon', 'aemon', 'samwell-tarly', 'mance-rayder', 'jon-snow'],
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots told in season 7, as episodes. */
function seasonSevenSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return (
    archive
      .datedOf(entity, 'relationships')
      .filter((entry) => toldIn(entry, 'episode'))
      .map(({ episode }) => episode)
      // Season 7 alone: season 8 rewords some of these pages (#2634).
      .filter((episode) => episode >= 61 && episode <= 67)
  )
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones seventh-stage Oldtown relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(OWNERS)(
      'files $owner’s season-7 snapshots at the STEPS counts',
      ({ owner, steps }) => {
        expect(seasonSevenSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(CARRIED)(
      'carries $owner’s card on $person unchanged from episode $from to $through',
      ({ owner, person, from, through }) => {
        const opened = cardOn([owner, person], ['episode', from], locale)

        expect(opened).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(OWNERS)(
      'shows $owner’s season-7 cards from each snapshot to the next',
      ({ owner, steps }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next =
            steps[index + 1]?.at ?? SEASON_8_PAGES[owner] ?? SHOW_END + 1

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
      },
    )

    it.each(Object.entries(BOOK_PAGES))(
      'leaves %s’s book page at the books’ end as it was',
      (owner, shown) => {
        expect(
          people(owner, ['chapter', BOOKS_END], locale).toSorted(byId),
        ).toStrictEqual(shown.toSorted(byId))
      },
    )
  },
)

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

// The seventh stage's war in the south, its returning characters (#2618):
// the season-7 cards of Olenna, Randyll, Jaime and Bronn in the Reach, each
// the show's alone. Every row is written from the scene, as the Game of
// Thrones Wiki's synopses of "Stormborn" (62), "The Queen's Justice" (63),
// "The Spoils of War" (64) and "Eastwatch" (65) tell it. `order` is chapter
// 344, the books' last, which only orders a show entry. `type` is the card's
// type from that scene. Jaime's and Bronn's pages from 65 on, Jaime's at 61,
// and his cards on Cersei are King's Landing's (#2614,
// thronesSeason7KingsLandingRelationships.test.ts); Dickon's own cards are
// thronesSeason7SouthRelationships.test.ts.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'olenna-tyrell',
    person: 'daenerys-targaryen',
    type: { en: 'Queen she backs', it: 'Regina che sostiene' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that the lords are sheep, and she is a dragon',
      it: 'che i lord sono pecore, e lei è un drago',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'has outlived many clever men by not listening to them',
      it: 'essere sopravvissuta a molti uomini intelligenti non dando loro ascolto',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'of them wants her own soldiers spent on Tyrion’s siege',
      it: 'delle due vuole sacrificare i propri soldati nell’assedio di Tyrion',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'At Daenerys’s council Olenna recalls how Margaery died there',
      it: 'consiglio di Daenerys Olenna ricorda come vi è morta Margaery',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'jaime-lannister',
    type: { en: 'Enemy commander', it: 'Comandante nemico' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'him the truth about Joffrey’s death, for Cersei to hear',
      it: 'verità sulla morte di Joffrey, perché la sappia anche Cersei',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'joffrey-baratheon',
    type: { en: 'Granddaughter’s husband', it: 'Marito della nipote' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'and that she had never seen that poison work before',
      it: 'e di non aver mai visto prima quel veleno all’opera',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'warns Jaime that she will be the end of him',
      it: 'un mostro, e avverte Jaime che sarà la sua fine',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'dragons, and Qyburn says he is working on an answer',
      it: 'draghi, e Qyburn risponde che sta lavorando a una soluzione',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'jaime-lannister',
    type: { en: 'The queen’s commander', it: 'Comandante della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'and promises that he will be Warden of the South',
      it: 'di Spade, e gli promette che sarà Protettore del Sud',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'olenna-tyrell',
    type: { en: 'Liege lady', it: 'Signora' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Randyll that she is bringing a foreign army into Westeros',
      it: 'a Randyll che sta portando a Westeros un esercito straniero',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'who stands beside him at Cersei’s court in King’s Landing',
      it: 'suo fianco alla corte di Cersei ad Approdo del Re',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'two lead the army that takes Highgarden from House Tyrell',
      it: 'Bronn guidano l’esercito che prende Alto Giardino a Casa Tyrell',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'olenna-tyrell',
    type: { en: 'Former liege lady', it: 'Ex signora' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'the queen, and helped lead the army that took Highgarden',
      it: 'ha aiutato a guidare l’esercito che ha preso Alto Giardino',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'younger son, at his side when Jaime’s army takes Highgarden',
      it: 'al suo fianco quando l’esercito di Jaime prende Alto Giardino',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'When the Dothraki charge, the two rally the lines',
      it: 'Alla carica dei dothraki, i due serrano le file',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'and fights the Dothraki when they fall on the army',
      it: 'grano dell’Altopiano, e combatte contro i dothraki quando attaccano l’esercito',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'She has Drogon burn him and his son',
      it: 'Daenerys fa bruciare da Drogon lui e suo figlio',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Wall, then that father and son be held in cells',
      it: 'alla Barriera, poi di tenere padre e figlio in cella',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Holding hands, the two are burned by Drogon',
      it: 'Mano nella mano, i due vengono bruciati da Drogon',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'a queen, and that Cersei at least is of Westeros',
      it: 'già una regina, e che Cersei almeno è di Westeros',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'randyll-tarly',
    type: { en: 'Lord of the Reach', it: 'Lord dell’Altopiano' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Throne, and promises to make him Warden of the South',
      it: 'Trono di Spade, e promette di farlo Protettore del Sud',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'dickon-tarly',
    type: { en: 'Lord Randyll’s son', it: 'Figlio di lord Randyll' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'by the wrong name, and Dickon gives him his own',
      it: 'con il nome sbagliato, e Dickon gli dice il suo',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'olenna-tyrell',
    type: { en: 'Late enemy', it: 'Nemica defunta' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'him that she poisoned Joffrey, and that Cersei should know',
      it: 'rivelato di aver avvelenato Joffrey, e che Cersei doveva saperlo',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'randyll-tarly',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'With Bronn, the two lead the army that takes Highgarden',
      it: 'Con Bronn guidano l’esercito che prende Alto Giardino',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'He helps lead the army that takes Highgarden',
      it: 'Aiuta a guidare l’esercito che prende Alto Giardino',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'dragon with Qyburn’s scorpion, then saved Jaime from its fire',
      it: 'di Qyburn, poi ha salvato Jaime dal fuoco del drago',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'dickon-tarly',
    type: { en: 'Lord Randyll’s son', it: 'Figlio di lord Randyll' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'stabbing from behind a Dothraki who had him at bay',
      it: 'pugnalando alle spalle un dothraki che lo teneva in scacco',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'breathed fire at him, Bronn knocked him into the river',
      it: 'gli sputava fuoco contro, Bronn lo ha spinto nel fiume',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Randyll Tarly, the two lead the army that takes Highgarden',
      it: 'Randyll Tarly, i due guidano l’esercito che prende Alto Giardino',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Jaime, Bronn knocked him off his horse into the river',
      it: 'Jaime, Bronn lo ha gettato giù da cavallo nel fiume',
    },
  },
  {
    owner: 'bronn',
    person: 'dickon-tarly',
    type: { en: 'Randyll Tarly’s son', it: 'Figlio di Randyll Tarly' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'at how little of it the young lord had seen',
      it: 'divertito per quanto poca ne avesse vista il giovane lord',
    },
  },
  {
    owner: 'bronn',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'The dragon burned the weapon, and Bronn jumped clear',
      it: 'e Bronn si è messo in salvo con un salto',
    },
  },
]

/**
 * Each owner's season-7 snapshots: the people the page shows from each
 * count. This group answers for the counts from its first step through
 * `through`: Jaime's page at 61, and Jaime's and Bronn's from 65 on, are King's
 * Landing's (#2614).
 */
const STEPS: {
  owner: string
  steps: { at: number; shown: string[] }[]
  through: number
}[] = [
  {
    owner: 'olenna-tyrell',
    through: 73,
    steps: [
      {
        at: 62,
        shown: [
          'daenerys-targaryen',
          'tyrion-lannister',
          'ellaria-sand',
          'cersei-lannister',
          'margaery-tyrell',
        ],
      },
      {
        at: 63,
        shown: [
          'jaime-lannister',
          'joffrey-baratheon',
          'cersei-lannister',
          'daenerys-targaryen',
          'margaery-tyrell',
        ],
      },
    ],
  },
  {
    owner: 'randyll-tarly',
    through: 73,
    steps: [
      {
        at: 62,
        shown: [
          'cersei-lannister',
          'jaime-lannister',
          'olenna-tyrell',
          'dickon-tarly',
          'samwell-tarly',
        ],
      },
      {
        at: 63,
        shown: [
          'jaime-lannister',
          'olenna-tyrell',
          'dickon-tarly',
          'cersei-lannister',
          'samwell-tarly',
        ],
      },
      {
        at: 64,
        shown: [
          'jaime-lannister',
          'dickon-tarly',
          'olenna-tyrell',
          'cersei-lannister',
          'samwell-tarly',
        ],
      },
      {
        at: 65,
        shown: [
          'daenerys-targaryen',
          'tyrion-lannister',
          'dickon-tarly',
          'cersei-lannister',
          'samwell-tarly',
        ],
      },
    ],
  },
  {
    owner: 'jaime-lannister',
    through: 64,
    steps: [
      {
        at: 62,
        shown: [
          'randyll-tarly',
          'dickon-tarly',
          'cersei-lannister',
          'bronn',
          'brienne-of-tarth',
        ],
      },
      {
        at: 63,
        shown: [
          'olenna-tyrell',
          'randyll-tarly',
          'bronn',
          'dickon-tarly',
          'cersei-lannister',
        ],
      },
      {
        at: 64,
        shown: [
          'bronn',
          'dickon-tarly',
          'daenerys-targaryen',
          'olenna-tyrell',
          'cersei-lannister',
        ],
      },
    ],
  },
  {
    owner: 'bronn',
    through: 64,
    steps: [
      { at: 63, shown: ['jaime-lannister', 'podrick-payne'] },
      {
        at: 64,
        shown: [
          'jaime-lannister',
          'dickon-tarly',
          'daenerys-targaryen',
          'podrick-payne',
        ],
      },
    ],
  },
]

/**
 * A card carried unchanged from one count through a later one: from the
 * snapshot that opens it, or the season-6 count it is pinned at, to the count
 * before the snapshot that drops or rewrites it, or the show's end.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'olenna-tyrell', person: 'margaery-tyrell', from: 60, through: 73 },
  {
    owner: 'olenna-tyrell',
    person: 'daenerys-targaryen',
    from: 62,
    through: 72,
  },
  { owner: 'randyll-tarly', person: 'samwell-tarly', from: 60, through: 73 },
  { owner: 'randyll-tarly', person: 'cersei-lannister', from: 62, through: 64 },
  { owner: 'randyll-tarly', person: 'olenna-tyrell', from: 63, through: 64 },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 60,
    through: 62,
  },
  { owner: 'jaime-lannister', person: 'bronn', from: 60, through: 62 },
  { owner: 'jaime-lannister', person: 'dickon-tarly', from: 62, through: 63 },
  { owner: 'jaime-lannister', person: 'olenna-tyrell', from: 63, through: 64 },
  { owner: 'bronn', person: 'podrick-payne', from: 60, through: 64 },
]

/**
 * The owners who die in the window, the count each dies at, and the last
 * count before season 8 rewords a card they died with (#2634,
 * thronesSeason8StaleCards.test.ts).
 */
const DEATHS = [
  { owner: 'olenna-tyrell', at: 63, through: 71 },
  { owner: 'randyll-tarly', at: 65, through: 71 },
]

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

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= 61 && episode <= 67)
}

describe.each(LOCALES)(
  'Game of Thrones seventh-stage war in the south, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(STEPS)(
      'files $owner’s season-7 snapshots at the STEPS counts',
      ({ owner, steps, through }) => {
        // Jaime's and Bronn's pages are this group's only from their first
        // step here; any other owner's stray 61 snapshot still fails.
        const shared = owner === 'jaime-lannister' || owner === 'bronn'
        const first = shared ? (steps[0]?.at ?? 61) : 61

        expect(
          seasonSevenSteps(owner).filter(
            (episode) => episode >= first && episode <= through,
          ),
        ).toStrictEqual(steps.map(({ at }) => at))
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

    it.each(STEPS)(
      'shows $owner’s season-7 cards from each snapshot to the next',
      ({ owner, steps, through }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next = steps[index + 1]?.at ?? through + 1

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
      },
    )

    it.each(DEATHS)(
      'keeps the cards $owner died with through episode $through',
      ({ owner, at, through }) => {
        const shown = people(owner, ['episode', at], locale)

        expect(shown).not.toStrictEqual([])
        for (const person of shown) {
          const opened = cardOn([owner, person], ['episode', at], locale)

          for (let count = at + 1; count <= through; count += 1) {
            expect(
              cardOn([owner, person], ['episode', count], locale),
              `${person} at episode ${String(count)}`,
            ).toBe(opened)
          }
        }
      },
    )
  },
)

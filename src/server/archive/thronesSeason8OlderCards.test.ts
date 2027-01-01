import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The cards from before season 7 that season 8 makes untrue (#2692), the ones
// the #2634 sweep of season-7 snapshots left out. Each row is a card that a
// season-8 snapshot swaps in for a stale one, at the episode whose synopsis on
// the Game of Thrones Wiki makes the old card false: "Winterfell" (68), where
// Jon has given up his crown; "The Long Night" (70), where the Night King is
// destroyed and Lyanna Mormont and Melisandre die; "The Last of the Starks"
// (71), where Missandei dies; "The Bells" (72), where Cersei, Euron and Varys
// die; and "The Iron Throne" (73), where Daenerys dies, Brienne leads Bran's
// Kingsguard, Edmure is free and Sam has left the Night's Watch. Each snapshot copies the one before it with the stale
// card swapped, so the page keeps its people. `words` are new on the card at
// `at`; `type` is its type there, new at `at` unless `retyped` is false. Every
// entry is the show's alone, and
// docs/content-provenance/game-of-thrones-season-8-older-cards.md lists every
// older card a show reader sees at 68–73, reworded or kept.
interface OlderPin {
  at: number
  owner: string
  person: string
  retyped?: false
  type: Record<Locale, string>
  words?: Partial<Record<Locale, string>>
}

const LATE_KHALEESI = { en: 'Late khaleesi', it: 'Khaleesi defunta' }
const LATE_QUEEN = { en: 'Late queen', it: 'Regina defunta' }

const PINS: OlderPin[] = [
  {
    owner: 'wyman-manderly',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
  },
  {
    owner: 'wyman-manderly',
    person: 'lyanna-mormont',
    at: 70,
    type: { en: 'Accuser', it: 'Accusatrice' },
    words: {
      en: 'Lyanna Mormont, then the young lady of Bear Island',
      it: 'Lyanna Mormont, allora giovane lady dell’Isola dell’Orso',
    },
    retyped: false,
  },
  {
    owner: 'three-eyed-crow',
    person: 'night-king',
    at: 70,
    type: { en: 'Enemy', it: 'Nemico' },
    words: { en: 'He led the White Walkers.', it: 'Guidava gli Estranei.' },
    retyped: false,
  },
  {
    owner: 'salladhor-saan',
    person: 'melisandre',
    at: 70,
    type: { en: 'Red priestess', it: 'Sacerdotessa rossa' },
    words: {
      en: 'Salladhor meant to keep well away',
      it: 'Salladhor voleva starle il più lontano possibile',
    },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'missandei',
    at: 71,
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    words: {
      en: 'Missandei, then Daenerys’s interpreter,',
      it: 'Missandei, allora interprete di Daenerys.',
    },
  },
  {
    owner: 'mero',
    person: 'missandei',
    at: 71,
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    words: {
      en: 'Missandei, then Daenerys’s interpreter,',
      it: 'Missandei, allora interprete di Daenerys.',
    },
  },
  // Mero's card on Daenerys, the queen his company was paid to fight, is
  // retyped at her death by the older-cards batch #2732
  // (thronesOlderCastellansCaptains.test.ts), on the page this table pins
  // at 71.
  { owner: 'mero', person: 'daenerys-targaryen', at: 73, type: LATE_QUEEN },
  {
    owner: 'aeron-greyjoy',
    person: 'euron-greyjoy',
    at: 72,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'alton-lannister',
    person: 'cersei-lannister',
    at: 72,
    type: LATE_QUEEN,
    words: { en: 'Cersei, then queen,', it: 'Cersei, allora regina,' },
  },
  {
    owner: 'oberyn-martell',
    person: 'cersei-lannister',
    at: 72,
    type: LATE_QUEEN,
  },
  {
    owner: 'mace-tyrell',
    person: 'cersei-lannister',
    at: 72,
    type: LATE_QUEEN,
    words: {
      en: 'Cersei, then queen mother,',
      it: 'Cersei, allora regina madre,',
    },
  },
  {
    owner: 'meryn-trant',
    person: 'cersei-lannister',
    at: 72,
    type: LATE_QUEEN,
    words: {
      en: 'Cersei, then queen mother,',
      it: 'Cersei, allora regina madre,',
    },
  },
  {
    owner: 'pycelle',
    person: 'cersei-lannister',
    at: 72,
    type: LATE_QUEEN,
    words: {
      en: 'Cersei, then queen mother,',
      it: 'Cersei, allora regina madre,',
    },
  },
  {
    owner: 'eddard-stark',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Enemy', it: 'Nemica' },
    words: { en: 'Cersei, then queen.', it: 'Cersei, allora regina.' },
    retyped: false,
  },
  {
    owner: 'robert-baratheon',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Wife', it: 'Moglie' },
    words: {
      en: 'The late queen, his wife.',
      it: 'La defunta regina, sua moglie.',
    },
    retyped: false,
  },
  {
    owner: 'lady-direwolf',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Queen who doomed her', it: 'Regina che l’ha condannata' },
    words: { en: 'Cersei, then queen.', it: 'Cersei, allora regina.' },
    retyped: false,
  },
  {
    owner: 'illyrio-mopatis',
    person: 'varys',
    at: 72,
    type: { en: 'Late ally', it: 'Alleato defunto' },
    words: {
      en: 'Varys, then the king’s master of whisperers.',
      it: 'Varys, allora maestro dei sussurri del re.',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    at: 73,
    type: {
      en: 'Late queen and former lover',
      it: 'Regina defunta ed ex amante',
    },
    words: {
      en: 'The queen Daario loved. When Daenerys sailed for Westeros',
      it: 'La regina amata da Daario. Quando è salpata per Westeros, Daenerys',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'tyrion-lannister',
    at: 73,
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    words: {
      en: 'whom the queen named her Hand',
      it: 'che la regina aveva nominato suo Primo Cavaliere',
    },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Enemy', it: 'Nemica' },
    words: {
      en: 'Daenerys, then the dragon queen, back in Meereen.',
      it: 'Daenerys, allora regina dei draghi, tornata a Meereen.',
    },
    retyped: false,
  },
  {
    owner: 'barristan-selmy',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_QUEEN,
  },
  {
    owner: 'aggo',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'The khaleesi he rode for as a bloodrider.',
      it: 'La khaleesi per cui cavalcava come cavaliere di sangue.',
    },
  },
  { owner: 'irri', person: 'daenerys-targaryen', at: 73, type: LATE_KHALEESI },
  {
    owner: 'jhiqui',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'The khaleesi she served as a handmaiden.',
      it: 'La khaleesi che serviva come ancella.',
    },
  },
  {
    owner: 'kovarro',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'The khaleesi he guarded.',
      it: 'La khaleesi che proteggeva.',
    },
  },
  {
    owner: 'malakho',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'The khaleesi he guarded.',
      it: 'La khaleesi che proteggeva.',
    },
  },
  {
    owner: 'qotho',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'Daenerys, then Drogo’s khaleesi.',
      it: 'Daenerys, allora khaleesi di Drogo.',
    },
  },
  {
    owner: 'rakharo',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
  },
  {
    owner: 'mago',
    person: 'daenerys-targaryen',
    at: 73,
    type: LATE_KHALEESI,
    words: {
      en: 'Daenerys, then Drogo’s khaleesi.',
      it: 'Daenerys, allora khaleesi di Drogo.',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'brienne-of-tarth',
    at: 73,
    type: { en: 'Sansa’s former sworn sword', it: 'Ex spada giurata di Sansa' },
    words: {
      en: 'Brienne, then Sansa’s sworn sword.',
      it: 'Brienne, allora spada giurata di Sansa.',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Former intended bride', it: 'Ex promessa sposa' },
    words: {
      en: 'Cersei, then queen mother, whom he was to marry.',
      it: 'Cersei, allora regina madre, che Loras doveva sposare.',
    },
    retyped: false,
  },
  {
    owner: 'unella',
    person: 'gregor-clegane',
    at: 72,
    type: { en: 'Torturer', it: 'Torturatore' },
    words: {
      en: 'The giant knight who then guarded Cersei.',
      it: 'Il cavaliere gigantesco che allora faceva da guardia a Cersei.',
    },
    retyped: false,
  },
  {
    owner: 'roslin-frey',
    person: 'edmure-tully',
    at: 73,
    type: { en: 'Husband', it: 'Marito' },
    words: { en: 'and was later freed.', it: 'e in seguito è stato liberato.' },
    retyped: false,
  },
  {
    owner: 'walder-frey',
    person: 'edmure-tully',
    at: 73,
    type: { en: 'Former prisoner', it: 'Ex prigioniero' },
    words: {
      en: 'sent back to the dungeons of the Twins',
      it: 'rimandato nelle segrete delle Torri Gemelle',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'samwell-tarly',
    at: 73,
    type: { en: 'Former sworn brother', it: 'Ex confratello' },
  },
  {
    owner: 'brynden-tully',
    person: 'podrick-payne',
    at: 73,
    type: { en: 'Brienne’s former squire', it: 'Ex scudiero di Brienne' },
    words: {
      en: 'Podrick, then Brienne’s squire.',
      it: 'Podrick, allora scudiero di Brienne.',
    },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'tyrion-lannister',
    at: 73,
    type: { en: 'Queen’s former adviser', it: 'Ex consigliere della regina' },
    words: {
      en: 'Tyrion, then the queen’s adviser in Meereen',
      it: 'Tyrion, allora consigliere della regina a Meereen',
    },
  },
]

/**
 * Each new card, carried unchanged from its episode to the count before the
 * snapshot that rewords it again, or the show's end.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = PINS.map(({ owner, person, at }) => ({
  owner,
  person,
  from: at,
  through: 73,
}))

/** Each owner's season-8 snapshots, as episodes. */
const STEPS: Record<string, number[]> = {
  'aeron-greyjoy': [72],
  'aggo': [73],
  'alton-lannister': [72],
  'barristan-selmy': [73],
  'brynden-tully': [73],
  'daario-naharis': [73],
  'eddard-stark': [72],
  'grazdan-mo-eraz': [71, 73],
  'illyrio-mopatis': [72],
  'irri': [73],
  'jhiqui': [73],
  'kovarro': [73],
  'loras-tyrell': [72],
  'lady-direwolf': [72],
  'mace-tyrell': [72],
  'mago': [73],
  'malakho': [73],
  'mero': [71, 73],
  'meryn-trant': [72],
  'oberyn-martell': [72],
  'othell-yarwyck': [73],
  'pycelle': [72],
  'qotho': [73],
  'rakharo': [73],
  'robert-baratheon': [72],
  'roslin-frey': [73],
  'salladhor-saan': [70],
  'three-eyed-crow': [70],
  'unella': [72],
  'walder-frey': [73],
  'wyman-manderly': [68, 70],
}

/** The first season-8 episode, the show's last, and the books' last site chapter. */
const SEASON_8 = 68
const SHOW_END = 73
const BOOKS_END = 344

const { archive } = loadedSeries('game-of-thrones')

/** An owner's relationship snapshots told in one medium, as episodes. */
function snapshotEpisodes(
  owner: string,
  unit: 'chapter' | 'episode',
): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, unit))
    .map(({ episode }) => episode)
}

/** A card's type and words at an episode, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['episode', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['episode', count], locale) ?? ''}`
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

const SNAPSHOTS = OWNERS.flatMap(({ owner, steps }) =>
  steps.map((step) => ({ owner, step })),
)

/** Whether a pin changes `person`'s card on `owner`'s page at `step`. */
function pinnedAt(owner: string, person: string, step: number): boolean {
  return PINS.some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === step,
  )
}

describe('Game of Thrones older cards season 8 makes untrue', () => {
  it('files a snapshot for every pinned owner, and a pin for every owner', () => {
    expect(new Set(PINS.map(({ owner }) => owner))).toStrictEqual(
      new Set(Object.keys(STEPS)),
    )
  })

  it.each(OWNERS)(
    'files $owner’s season-8 snapshots at the STEPS counts',
    ({ owner, steps }) => {
      expect(
        snapshotEpisodes(owner, 'episode').filter((at) => at >= 61),
      ).toStrictEqual(steps)
    },
  )

  // The books keep their cards: no snapshot told in the chapters is new.
  it.each(OWNERS)(
    'files no book snapshot for $owner past the books',
    ({ owner }) => {
      expect(
        snapshotEpisodes(owner, 'chapter').filter((at) => at >= 61),
      ).toStrictEqual([])
    },
  )
})

// Rakharo's Italian names him where "la sua testa" could point to the
// khaleesi, on the card the show opens at 12 and on its episode-73 retype.
describe('Game of Thrones Rakharo’s card on Daenerys, in Italian', () => {
  it.each([12, 73])('names Rakharo’s head at episode %i', (at) => {
    expect(
      cardOn(['rakharo', 'daenerys-targaryen'], ['episode', at], 'it'),
    ).toContain('con la testa di Rakharo')
  })
})

describe.each(LOCALES)(
  'Game of Thrones older cards season 8 makes untrue, in %s',
  (locale) => {
    it.each(PINS.filter(({ words }) => words?.[locale] !== undefined))(
      'opens $owner’s new words on $person at episode $at',
      ({ owner, person, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(
          cardOn([owner, person], ['episode', at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], ['episode', at], locale)).toContain(said)
      },
    )

    it.each(PINS)(
      'types $owner’s card on $person at episode $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ words }) => words?.[locale] === undefined))(
      'keeps $owner’s words on $person across the episode-$at retype',
      ({ owner, person, at }) => {
        expect(cardOn([owner, person], ['episode', at], locale)).toBe(
          cardOn([owner, person], ['episode', at - 1], locale),
        )
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped !== false))(
      'retypes $owner’s card on $person at episode $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped === false))(
      'keeps $owner’s type on $person across episode $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at - 1], locale)).toBe(
          type[locale],
        )
      },
    )

    // The books keep every card they had: no new type or words reach a
    // reader of the last chapter.
    it.each(PINS.filter(({ retyped }) => retyped !== false))(
      'keeps $owner’s episode-$at type on $person out of the books',
      ({ owner, person, type }) => {
        expect(
          typeOn([owner, person], ['chapter', BOOKS_END], locale),
        ).not.toBe(type[locale])
      },
    )

    it.each(PINS.filter(({ words }) => words?.[locale] !== undefined))(
      'keeps $owner’s episode-$at words on $person out of the books',
      ({ owner, person, words }) => {
        expect(
          cardOn([owner, person], ['chapter', BOOKS_END], locale) ?? '',
        ).not.toContain(words?.[locale] ?? '')
      },
    )

    it.each(CARRIED)(
      'carries $owner’s card on $person unchanged from episode $from to $through',
      ({ owner, person, from, through }) => {
        const opened = cardAt([owner, person], from, locale)

        expect(cardOn([owner, person], ['episode', from], locale)).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], count, locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(OWNERS)(
      'keeps $owner’s people, in order, at each new snapshot',
      ({ owner, steps }) => {
        for (const step of steps) {
          expect(
            people(owner, ['episode', step], locale),
            `episode ${String(step)}`,
          ).toStrictEqual(people(owner, ['episode', step - 1], locale))
        }
      },
    )

    // A snapshot copies the one before it: every card no pin swaps there is
    // the card the page showed the episode before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the episode-$step snapshot',
      ({ owner, step }) => {
        const unpinned = people(owner, ['episode', step], locale)
          .filter((person) => !pinnedAt(owner, person, step))
          .toSorted(byId)
        const at = (count: number): string[] =>
          unpinned.map(
            (person) => `${person}: ${cardAt([owner, person], count, locale)}`,
          )

        expect(at(step)).toStrictEqual(at(step - 1))
      },
    )

    it.each(OWNERS)(
      'shows $owner’s page unchanged from the first season-8 episode to its first snapshot',
      ({ owner, steps }) => {
        const first = steps[0] ?? SHOW_END
        const page = (count: number): string[] =>
          people(owner, ['episode', count], locale).map(
            (person) => `${person}: ${cardAt([owner, person], count, locale)}`,
          )
        for (let count = SEASON_8; count < first; count += 1) {
          expect(page(count), `episode ${String(count)}`).toStrictEqual(
            page(SEASON_8 - 1),
          )
        }
      },
    )
  },
)

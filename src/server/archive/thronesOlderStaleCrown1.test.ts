import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The show's cards on Robert, Joffrey and Tommen that went stale before
// season 8 (#2717, part of #2709): each still named the man by a title he had
// lost. Robert dies in "You Win or You Die" (7), where Joffrey is proclaimed
// king; Joffrey dies at his wedding feast in "The Lion and the Rose" (32);
// Tommen steps from a window in "The Winds of Winter" (60). The rows are
// docs/content-provenance/game-of-thrones-older-stale-cards.md's. Each card is
// reworded in a show-only snapshot at that episode: a new one, or the show's
// half of a page both media shared, which the books keep as it was. `words`
// are new on the card at `at`; `type` is its type there, new at `at` unless
// `retyped` is false. `through` is the last episode the page shows the card.
// `book` is a site chapter where the books show the same person's card, which
// keeps its old words.
interface StalePin {
  at: number
  book?: number
  owner: string
  person: string
  retyped?: false
  through: number
  type: Record<Locale, string>
  words?: Record<Locale, string>
}

/** A pin whose person the books show a card on too. */
interface BookPin extends StalePin {
  book: number
}

const LATE_KING = { en: 'Late king', it: 'Re defunto' }

const PINS: StalePin[] = [
  // Robert, at "You Win or You Die" (7).
  {
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    at: 7,
    through: 27,
    book: 50,
    type: LATE_KING,
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    at: 7,
    through: 17,
    book: 50,
    type: { en: 'Husband', it: 'Marito' },
    words: {
      en: 'Her husband, the late king.',
      it: 'Suo marito, il defunto re.',
    },
    retyped: false,
  },
  {
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    at: 7,
    through: 73,
    book: 50,
    type: { en: 'Old friend and late king', it: 'Vecchio amico e re defunto' },
  },
  {
    owner: 'ilyn-payne',
    person: 'robert-baratheon',
    at: 7,
    through: 73,
    book: 50,
    type: LATE_KING,
  },
  {
    owner: 'pycelle',
    person: 'robert-baratheon',
    at: 7,
    through: 12,
    book: 50,
    type: LATE_KING,
  },
  {
    owner: 'renly-baratheon',
    person: 'robert-baratheon',
    at: 7,
    through: 12,
    book: 50,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, the late king.',
      it: 'Il fratello maggiore, il re defunto.',
    },
    retyped: false,
  },
  {
    owner: 'viserys-targaryen',
    person: 'robert-baratheon',
    at: 7,
    through: 73,
    book: 47,
    type: { en: 'Usurper', it: 'Usurpatore' },
    words: {
      en: 'Robert, then the king on the throne',
      it: 'Robert, allora re sul trono',
    },
    retyped: false,
  },
  // Joffrey, king from "You Win or You Die" (7).
  {
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    at: 7,
    through: 7,
    book: 50,
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    words: {
      en: 'Joffrey, then a prince, whom she is to marry.',
      it: 'Joffrey, allora principe, che Sansa dovrà sposare.',
    },
    retyped: false,
  },
  // Joffrey, at "The Lion and the Rose" (32).
  {
    owner: 'brienne-of-tarth',
    person: 'joffrey-baratheon',
    at: 32,
    through: 34,
    type: { en: 'Late king', it: 'Defunto re' },
    words: {
      en: 'Joffrey, then king, who takes her for Renly’s killer',
      it: 'Joffrey, allora re, che quando Brienne si inchina',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'joffrey-baratheon',
    at: 32,
    through: 36,
    book: 204,
    type: { en: 'Son', it: 'Figlio' },
    words: { en: 'Her son, then king.', it: 'Suo figlio, allora re.' },
    retyped: false,
  },
  {
    owner: 'dontos-hollard',
    person: 'joffrey-baratheon',
    at: 33,
    through: 73,
    book: 205,
    type: LATE_KING,
    words: {
      en: 'Joffrey died at his wedding feast.',
      it: 'Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'eddard-stark',
    person: 'joffrey-baratheon',
    at: 32,
    through: 73,
    book: 66,
    type: { en: 'King who had him killed', it: 'Re che lo ha fatto uccidere' },
    words: {
      en: 'Joffrey, then the boy king.',
      it: 'Joffrey, allora giovane re.',
    },
    retyped: false,
  },
  {
    owner: 'ellaria-sand',
    person: 'joffrey-baratheon',
    at: 32,
    through: 32,
    type: LATE_KING,
  },
  {
    owner: 'ilyn-payne',
    person: 'joffrey-baratheon',
    at: 32,
    through: 73,
    book: 204,
    type: LATE_KING,
    words: {
      en: 'Joffrey, then the young king, who ordered him',
      it: 'Joffrey, allora giovane re, che gli ha ordinato',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'joffrey-baratheon',
    at: 32,
    through: 43,
    type: LATE_KING,
  },
  {
    owner: 'marillion',
    person: 'joffrey-baratheon',
    at: 32,
    through: 73,
    type: { en: 'King who punished him', it: 'Re che lo ha punito' },
    words: {
      en: 'Joffrey, then the young king, who punishes him',
      it: 'Joffrey, allora giovane re, che lo punisce',
    },
    retyped: false,
  },
  {
    owner: 'meryn-trant',
    person: 'joffrey-baratheon',
    at: 32,
    through: 73,
    book: 204,
    type: LATE_KING,
    words: {
      en: 'Joffrey, then the young king, on whose order',
      it: 'Joffrey, allora giovane re, per ordine del quale',
    },
  },
  {
    owner: 'oberyn-martell',
    person: 'joffrey-baratheon',
    at: 32,
    through: 32,
    type: LATE_KING,
  },
  {
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    at: 32,
    through: 34,
    book: 204,
    type: { en: 'Former betrothed', it: 'Ex promesso sposo' },
    words: {
      en: 'Joffrey, then king, who dies at his wedding feast.',
      it: 'Joffrey, allora re, che muore al suo banchetto di nozze.',
    },
    retyped: false,
  },
  {
    owner: 'tommen-baratheon',
    person: 'joffrey-baratheon',
    at: 32,
    through: 34,
    book: 204,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then king,',
      it: 'Il fratello maggiore, allora re,',
    },
    retyped: false,
  },
  {
    owner: 'tyrion-lannister',
    person: 'joffrey-baratheon',
    at: 32,
    through: 33,
    book: 204,
    type: { en: 'Nephew', it: 'Nipote' },
    words: {
      en: 'His nephew Joffrey, then king.',
      it: 'Suo nipote Joffrey, allora re.',
    },
    retyped: false,
  },
  {
    owner: 'tywin-lannister',
    person: 'joffrey-baratheon',
    at: 32,
    through: 35,
    book: 204,
    type: { en: 'Grandson', it: 'Nipote' },
    words: { en: 'His grandson, then king,', it: 'Suo nipote, allora re,' },
    retyped: false,
  },
  {
    owner: 'varys',
    person: 'joffrey-baratheon',
    at: 32,
    through: 39,
    type: LATE_KING,
    words: {
      en: 'Joffrey, then king, who died',
      it: 'Joffrey, allora re, morto',
    },
  },
  // Tommen, at "The Winds of Winter" (60).
  {
    owner: 'cersei-lannister',
    person: 'tommen-baratheon',
    at: 60,
    through: 60,
    type: { en: 'Son', it: 'Figlio' },
    words: { en: 'Her son, then king.', it: 'Il figlio, allora re.' },
    retyped: false,
  },
  {
    owner: 'gregor-clegane',
    person: 'tommen-baratheon',
    at: 60,
    through: 60,
    type: LATE_KING,
    words: {
      en: 'Tommen, then the young king, whom the Mountain',
      it: 'Tommen, allora giovane re, che la Montagna',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'tommen-baratheon',
    at: 60,
    through: 73,
    type: LATE_KING,
    words: {
      en: 'Tommen, then the young king, who visits Margaery',
      it: 'Tommen, allora giovane re, che va a trovare Margaery',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tommen-baratheon',
    at: 60,
    through: 61,
    type: { en: 'Late king and son', it: 'Re e figlio defunto' },
    words: {
      en: 'His son, then the boy king,',
      it: 'Suo figlio, allora giovane re,',
    },
    retyped: false,
  },
  {
    owner: 'kevan-lannister',
    person: 'tommen-baratheon',
    at: 60,
    through: 73,
    type: { en: 'Great-nephew', it: 'Pronipote' },
    words: {
      en: 'His great-nephew, then the young king, whom Kevan served as Hand.',
      it: 'Il pronipote, allora giovane re, che Kevan serviva come Primo Cavaliere.',
    },
    retyped: false,
  },
  {
    owner: 'margaery-tyrell',
    person: 'tommen-baratheon',
    at: 60,
    through: 73,
    type: { en: 'Husband', it: 'Marito' },
    words: { en: 'Her husband, then king,', it: 'Il marito, allora re,' },
    retyped: false,
  },
  {
    owner: 'qyburn',
    person: 'tommen-baratheon',
    at: 60,
    through: 61,
    type: LATE_KING,
    words: {
      en: 'Tommen, then the young king, who steps from a window',
      it: 'Tommen, allora giovane re, che si getta da una finestra',
    },
  },
]

/**
 * The pages both media shared, split so that the show's half swaps the stale
 * card and the books keep the rest: each as the episode and site chapter of
 * the pair, and the person whose card differs.
 */
const SPLITS: {
  chapter: number
  episode: number
  owner: string
  person: string
}[] = [
  {
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    episode: 8,
    chapter: 58,
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    episode: 9,
    chapter: 66,
  },
  {
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    episode: 9,
    chapter: 66,
  },
  { owner: 'ilyn-payne', person: 'robert-baratheon', episode: 7, chapter: 50 },
  { owner: 'ilyn-payne', person: 'robert-baratheon', episode: 9, chapter: 66 },
  { owner: 'pycelle', person: 'robert-baratheon', episode: 7, chapter: 50 },
  { owner: 'pycelle', person: 'robert-baratheon', episode: 9, chapter: 66 },
  {
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    episode: 33,
    chapter: 205,
  },
  {
    owner: 'dontos-hollard',
    person: 'joffrey-baratheon',
    episode: 33,
    chapter: 205,
  },
  {
    owner: 'meryn-trant',
    person: 'joffrey-baratheon',
    episode: 32,
    chapter: 204,
  },
  {
    owner: 'tommen-baratheon',
    person: 'joffrey-baratheon',
    episode: 32,
    chapter: 204,
  },
]

/**
 * The show-only snapshots this issue adds where the show had none, each a
 * copy of the page the episode before with one card swapped.
 */
const ADDED: { at: number; owner: string; person: string }[] = [
  { owner: 'viserys-targaryen', person: 'robert-baratheon', at: 7 },
  { owner: 'sansa-stark', person: 'joffrey-baratheon', at: 7 },
  { owner: 'eddard-stark', person: 'joffrey-baratheon', at: 32 },
  { owner: 'marillion', person: 'joffrey-baratheon', at: 32 },
]

/** The show's last episode and the books' last site chapter. */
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

/** The media of an owner's relationship entries at an episode. */
function sourcesAt(owner: string, episode: number): string[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => entry.episode === episode)
    .map(({ source }) => source ?? 'both')
}

/** A card's type and words at a count, as one text. */
function cardAt(
  pair: [string, string],
  at: ['chapter' | 'episode', number],
  locale: Locale,
): string {
  return `${typeOn(pair, at, locale) ?? ''} · ${cardOn(pair, at, locale) ?? ''}`
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

describe('Game of Thrones older stale cards on the crown, part 1', () => {
  it.each(ADDED)(
    'files a show-only snapshot for $owner at episode $at',
    ({ owner, at }) => {
      expect(snapshotEpisodes(owner, 'episode')).toContain(at)
      expect(snapshotEpisodes(owner, 'chapter')).not.toContain(at)
    },
  )

  // A split keeps the pair's episode in the show alone, so the books walk
  // the same pages as before.
  it.each(SPLITS)(
    'splits $owner’s page at episode $episode between the media',
    ({ owner, episode }) => {
      const shown = snapshotEpisodes(owner, 'episode')
      const sources = sourcesAt(owner, episode)

      expect(shown.filter((at) => at === episode)).toHaveLength(1)
      // No page both media share at that episode: an unsplit one fails.
      expect(sources.toSorted(byId)).toStrictEqual(['chapter', 'episode'])
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older stale cards on the crown, part 1, in %s',
  (locale) => {
    it.each(PINS)(
      'types $owner’s card on $person at episode $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ words }) => words !== undefined))(
      'opens $owner’s new words on $person at episode $at, and not before',
      ({ owner, person, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(
          cardOn([owner, person], ['episode', at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], ['episode', at], locale)).toContain(said)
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

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from episode $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], ['episode', at], locale)

        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < SHOW_END))(
      'ends $owner’s episode-$at card on $person after episode $through',
      ({ owner, person, at, through }) => {
        expect(
          cardAt([owner, person], ['episode', through + 1], locale),
        ).not.toBe(cardAt([owner, person], ['episode', at], locale))
      },
    )

    // The books keep every card they had: the show's new type and words
    // reach no chapter reader.
    const inBooks = PINS.filter((pin): pin is BookPin => pin.book !== undefined)

    it.each(inBooks)(
      'keeps $owner’s book card on $person at chapter $book',
      ({ owner, person, book }) => {
        expect(cardOn([owner, person], ['chapter', book], locale)).toBeDefined()
      },
    )

    it.each(inBooks.filter(({ retyped }) => retyped !== false))(
      'keeps $owner’s book type on $person at chapter $book',
      ({ owner, person, book, type }) => {
        expect(typeOn([owner, person], ['chapter', book], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(inBooks.filter(({ words }) => words !== undefined))(
      'keeps $owner’s book words on $person at chapter $book',
      ({ owner, person, book, words }) => {
        expect(
          cardOn([owner, person], ['chapter', book], locale),
        ).not.toContain(words?.[locale] ?? '')
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped !== false))(
      'keeps $owner’s episode-$at type on $person out of the last chapter',
      ({ owner, person, type }) => {
        expect(
          typeOn([owner, person], ['chapter', BOOKS_END], locale),
        ).not.toBe(type[locale])
      },
    )

    it.each(PINS.filter(({ words }) => words !== undefined))(
      'keeps $owner’s episode-$at words on $person out of the last chapter',
      ({ owner, person, words }) => {
        expect(
          cardOn([owner, person], ['chapter', BOOKS_END], locale) ?? '',
        ).not.toContain(words?.[locale] ?? '')
      },
    )

    // A split page is the books' page with one card swapped.
    it.each(SPLITS)(
      'shows $owner’s page at episode $episode as the books’ at $chapter, but for $person',
      ({ owner, person, episode, chapter }) => {
        const page = (at: ['chapter' | 'episode', number]): string[] =>
          people(owner, at, locale)
            .filter((id) => id !== person)
            .toSorted(byId)
            .map((id) => `${id}: ${cardAt([owner, id], at, locale)}`)

        expect(people(owner, ['episode', episode], locale)).toStrictEqual(
          people(owner, ['chapter', chapter], locale),
        )
        expect(page(['episode', episode])).toStrictEqual(
          page(['chapter', chapter]),
        )
        expect(cardAt([owner, person], ['episode', episode], locale)).not.toBe(
          cardAt([owner, person], ['chapter', chapter], locale),
        )
      },
    )

    // A new snapshot copies the one before it: every other card is the card
    // the page showed the episode before, type and words alike.
    it.each(ADDED)(
      'copies $owner’s other cards into the episode-$at snapshot',
      ({ owner, person, at }) => {
        const page = (count: number): string[] =>
          people(owner, ['episode', count], locale)
            .filter((id) => id !== person)
            .map(
              (id) =>
                `${id}: ${cardAt([owner, id], ['episode', count], locale)}`,
            )

        expect(people(owner, ['episode', at], locale)).toStrictEqual(
          people(owner, ['episode', at - 1], locale),
        )
        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )
  },
)

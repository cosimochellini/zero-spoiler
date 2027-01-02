import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The older show cards whose present state ("now", "is to marry") ends while
// the page still shows them (#2725, a batch of #2709). Each row is read
// against its episode's synopsis on the Game of Thrones Wiki: "The Climb"
// (26), where Olenna consents to Loras and Cersei, the matches Tywin ordered
// in "Kissed by Fire" (25), and Tyrion breaks the news to Sansa; "Second Sons"
// (28), where Tyrion weds Sansa; "Unbowed, Unbent, Unbroken" (46), where
// Sansa weds Ramsay; and "Mother's Mercy" (50), where Jon is killed by his
// brothers. A new snapshot copies the owner's previous show snapshot with
// only the card swapped; an "in place" row rewords the card in the snapshot
// that already opens at its episode. Every change is the show's alone, and
// docs/content-provenance/game-of-thrones-older-stale-cards.md lists each row
// ("Present states").
interface PresentPin {
  at: number
  /** The card's type at `at`, when the row retypes it. */
  type?: Record<Locale, string>
  /** The card the reader saw one episode before, when it is the same card. */
  before?: Record<Locale, string>
  owner: string
  person: string
  /** False when the card is swapped in a snapshot already filed. */
  snapshot?: false
  /** The last episode that shows the new card. */
  through: number
  words: Record<Locale, string>
}

const PINS: PresentPin[] = [
  {
    owner: 'loras-tyrell',
    person: 'sansa-stark',
    at: 26,
    through: 31,
    type: { en: 'Former intended bride', it: 'Ex promessa sposa' },
    words: {
      en: 'The Stark girl he was to marry. He talks happily of the feast and her gown, and agrees with her that the Red Keep is a terrible place.',
      it: 'La ragazza Stark che doveva sposare. Parla volentieri del banchetto e dell’abito di Sansa, e conviene con lei che la Fortezza Rossa è un posto terribile.',
    },
  },
  // Siblings of the Loras row (review round 1): the same two matches end at
  // 26 on Sansa's page and on Olenna's.
  {
    owner: 'sansa-stark',
    person: 'loras-tyrell',
    at: 26,
    through: 27,
    type: { en: 'Former intended husband', it: 'Ex promesso sposo' },
    words: {
      en: 'The Knight of Flowers. He talks of the feast and her gown more than of her, and agrees that the Red Keep is the worst place there is.',
      it: 'Il Cavaliere di Fiori. Parla del banchetto e dell’abito di Sansa più che di lei, e conviene che la Fortezza Rossa sia il posto peggiore che ci sia.',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'sansa-stark',
    at: 26,
    through: 31,
    snapshot: false,
    type: { en: 'Bride she wanted', it: 'Sposa che voleva' },
    before: {
      en: 'The Stark girl who would carry the North to whoever marries her. After Varys’s warning, the Tyrells mean to wed her to Loras.',
      it: 'La ragazza Stark che porterebbe il Nord a chi la sposa. Dopo l’avvertimento di Varys, i Tyrell vogliono darla in moglie a Loras.',
    },
    words: {
      en: 'The Stark girl who would carry the North to whoever marries her. After Varys’s warning, the Tyrells meant to wed her to Loras.',
      it: 'La ragazza Stark che porterebbe il Nord a chi la sposa. Dopo l’avvertimento di Varys, i Tyrell volevano darla in moglie a Loras.',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 28,
    through: 31,
    before: {
      en: 'His employer, who is to marry Sansa. Bronn tells him to get an heir on her and keep Shae on the side.',
      it: 'Il suo datore di lavoro, che dovrà sposare Sansa. Bronn gli consiglia di darle un erede e di tenersi Shae di nascosto.',
    },
    words: {
      en: 'His employer, who was then about to marry Sansa. Bronn tells him to get an heir on her and keep Shae on the side.',
      it: 'Il suo datore di lavoro, che allora stava per sposare Sansa. Bronn gli consiglia di darle un erede e di tenersi Shae di nascosto.',
    },
  },
  {
    owner: 'shae',
    person: 'tyrion-lannister',
    at: 28,
    through: 31,
    before: {
      en: 'Her lover, now to marry Sansa. She tells him she will not sleep with him once he is wed.',
      it: 'Il suo amante, che ora dovrà sposare Sansa. Gli dice che non dormirà più con lui quando sarà sposato.',
    },
    words: {
      en: 'Her lover, who was then about to marry Sansa. She tells him she will not sleep with him once he is wed.',
      it: 'Il suo amante, che allora stava per sposare Sansa. Shae gli dice che non dormirà più con lui quando sarà sposato.',
    },
  },
  {
    owner: 'margaery-tyrell',
    person: 'sansa-stark',
    at: 28,
    through: 31,
    words: {
      en: 'The Stark girl made to marry Tyrion. Margaery consoles her that he is far from the worst Lannister.',
      it: 'La ragazza Stark costretta a sposare Tyrion. Margaery la consola dicendole che lui è tutt’altro che il peggiore dei Lannister.',
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'sansa-stark',
    at: 46,
    through: 73,
    before: {
      en: 'The girl he once meant to marry, now his uncle’s wife. She was at the feast when he died.',
      it: 'La ragazza che un tempo doveva sposare, ora moglie di suo zio. Era al banchetto quando è morto.',
    },
    words: {
      en: 'The girl he once meant to marry, then his uncle’s wife. She was at the feast when he died.',
      it: 'La ragazza che un tempo doveva sposare, poi moglie di suo zio. Era al banchetto quando Joffrey è morto.',
    },
  },
  {
    owner: 'ygritte',
    person: 'jon-snow',
    at: 50,
    through: 73,
    before: {
      en: 'Her lover, now fighting for the Watch. In the battle at Castle Black she has Jon at the end of her arrow and hesitates. A boy of the castle shoots her, and she dies in Jon’s arms.',
      it: 'Il suo amante, che ora combatte per i Guardiani della notte. Nella battaglia di Castello Nero Ygritte ha Jon sotto tiro ed esita. Un ragazzo del castello la colpisce con una freccia, e lei muore tra le braccia di Jon.',
    },
    words: {
      en: 'Her lover, then fighting for the Watch. In the battle at Castle Black she has Jon at the end of her arrow and hesitates. A boy of the castle shoots her, and she dies in Jon’s arms.',
      it: 'Il suo amante, che allora combatteva per i Guardiani della notte. Nella battaglia di Castello Nero Ygritte ha Jon sotto tiro ed esita. Un ragazzo del castello la colpisce con una freccia, e lei muore tra le braccia di Jon.',
    },
  },
]

/** The new snapshots, as episodes; an "in place" row files none. */
const NEW_SNAPSHOTS = PINS.filter(
  ({ before, snapshot }) => before !== undefined && snapshot !== false,
).map(({ owner, person, at }) => ({ owner, person, at }))

/** The show's last episode and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

const { archive } = loadedSeries('game-of-thrones')

/** An owner's relationship snapshots. */
function snapshotsOf(owner: string): Dated<Relationship[]>[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive.datedOf(entity, 'relationships')
}

/** A card's type and words at an episode, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['episode', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['episode', count], locale) ?? ''}`
}

describe('Game of Thrones older show cards whose present state ended', () => {
  it.each(NEW_SNAPSHOTS)(
    'files $owner’s show snapshot at episode $at',
    ({ owner, at }) => {
      expect(
        snapshotsOf(owner)
          .filter((entry) => toldIn(entry, 'episode'))
          .map(({ episode }) => episode),
      ).toContain(at)
    },
  )

  // Each new snapshot is the show's alone, with chapter 344 only to order it.
  it.each(NEW_SNAPSHOTS)(
    'files $owner’s episode-$at snapshot for the show alone, at chapter 344',
    ({ owner, at }) => {
      const entries = snapshotsOf(owner)
        .filter((entry) => entry.episode === at && toldIn(entry, 'episode'))
        .map((entry) => ({
          chapter: entry.chapter,
          books: toldIn(entry, 'chapter'),
        }))

      expect(entries).toStrictEqual([{ chapter: BOOKS_END, books: false }])
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older show cards whose present state ended, in %s',
  (locale) => {
    it.each(PINS)(
      'opens $owner’s new words on $person at episode $at',
      ({ owner, person, at, words }) => {
        expect(
          cardOn([owner, person], ['episode', at - 1], locale) ?? '',
        ).not.toBe(words[locale])
        expect(cardOn([owner, person], ['episode', at], locale)).toBe(
          words[locale],
        )
      },
    )

    it.each(PINS.filter(({ before }) => before !== undefined))(
      'shows $owner’s old words on $person through episode $at − 1',
      ({ owner, person, at, before }) => {
        expect(cardOn([owner, person], ['episode', at - 1], locale)).toBe(
          before?.[locale],
        )
      },
    )

    it.each(
      PINS.filter(
        ({ before, type }) => before !== undefined && type === undefined,
      ),
    )(
      'keeps $owner’s type on $person across episode $at',
      ({ owner, person, at }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          typeOn([owner, person], ['episode', at - 1], locale),
        )
      },
    )

    it.each(PINS.filter(({ type }) => type !== undefined))(
      'types $owner’s card on $person at episode $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type?.[locale],
        )
        expect(typeOn([owner, person], ['episode', at - 1], locale)).not.toBe(
          type?.[locale],
        )
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from episode $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], at, locale)
        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], count, locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < SHOW_END))(
      'replaces $owner’s card on $person after episode $through',
      ({ owner, person, at, through }) => {
        expect(
          cardOn([owner, person], ['episode', through + 1], locale),
        ).not.toBe(cardOn([owner, person], ['episode', at], locale))
      },
    )

    it.each(NEW_SNAPSHOTS)(
      'keeps $owner’s people, in order, at episode $at',
      ({ owner, at }) => {
        expect(people(owner, ['episode', at], locale)).toStrictEqual(
          people(owner, ['episode', at - 1], locale),
        )
      },
    )

    // A new snapshot copies the one before it: every other card is the card
    // the page showed the episode before, type and words alike.
    it.each(NEW_SNAPSHOTS)(
      'copies $owner’s other cards into the episode-$at snapshot',
      ({ owner, person, at }) => {
        const others = people(owner, ['episode', at], locale).filter(
          (id) => id !== person,
        )
        const page = (count: number): string[] =>
          others.map((id) => `${id}: ${cardAt([owner, id], count, locale)}`)

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )

    // The books keep their cards: no new words reach a book reader.
    it.each(PINS)(
      'keeps $owner’s new words on $person out of the books',
      ({ owner, person, words }) => {
        for (let chapter = 1; chapter <= BOOKS_END; chapter += 1) {
          expect(
            cardOn([owner, person], ['chapter', chapter], locale),
            `chapter ${String(chapter)}`,
          ).not.toBe(words[locale])
        }
      },
    )

    // Joffrey's card on Sansa is told in both media; the books keep it.
    it('keeps Joffrey’s book card on Sansa at the books’ end', () => {
      const pin = PINS.find(({ owner }) => owner === 'joffrey-baratheon')

      expect(
        cardOn(
          ['joffrey-baratheon', 'sansa-stark'],
          ['chapter', BOOKS_END],
          locale,
        ),
      ).toBe(pin?.before?.[locale])
    })
  },
)

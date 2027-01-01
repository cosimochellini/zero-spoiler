import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The older book cards whose present state ("now", "still") ends while the
// page still shows them (#2726, a batch of #2709). Each row is read against
// its chapter's summary on A Wiki of Ice and Fire: Arya IX (121), where
// Harrenhal falls and Amory is fed to the bear; Theon IV (124), where the
// wolves are gone from the godswood; Davos IV (180), where Stannis receives
// Davos and names him Hand; Arya XIII (218), where Arya leaves the Hound;
// Tyrion XI (221), where Tyrion escapes and kills Tywin; Cersei IV (243),
// where the Mountain's head goes to Dorne; Cersei X (269), where the council
// drops Qyburn; and Cersei I (326), where Kevan governs as Lord Regent. A new
// snapshot copies the owner's previous book snapshot with only the card
// swapped; an "in place" row rewords the card in the snapshot that already
// opens at its chapter. Every change is the books' alone, and
// docs/content-provenance/game-of-thrones-older-stale-cards.md lists each row
// ("Present states").
interface PresentPin {
  at: number
  /** The card the reader saw one chapter before, when it is the same card. */
  before?: Record<Locale, string>
  /** The episode that orders a new snapshot; none for an "in place" row. */
  order?: number
  owner: string
  person: string
  /** The last site chapter that shows the new card. */
  through: number
  words: Record<Locale, string>
}

const PINS: PresentPin[] = [
  {
    owner: 'arya-stark',
    person: 'amory-lorch',
    at: 121,
    order: 16,
    through: 137,
    before: {
      en: 'The knight who killed Yoren, now castellan of Harrenhal as the host marches out.',
      it: 'Il cavaliere che ha ucciso Yoren, ora castellano di Harrenhal mentre l’esercito parte.',
    },
    words: {
      en: 'The knight who killed Yoren, left castellan of Harrenhal when the host marched out.',
      it: 'Il cavaliere che ha ucciso Yoren, lasciato castellano di Harrenhal quando l’esercito è partito.',
    },
  },
  {
    owner: 'arya-stark',
    person: 'rorge',
    at: 121,
    order: 16,
    through: 137,
    before: {
      en: 'The noseless man from the wagon, one of Amory’s men. He tells her she is not so brave now that he is out of chains.',
      it: 'L’uomo senza naso del carro, uno degli uomini di Amory. Le dice che non è più così coraggiosa ora che lui è senza catene.',
    },
    words: {
      en: 'The noseless man from the wagon, then one of Amory’s men. Rorge tells her she is not so brave now that he is out of chains.',
      it: 'L’uomo senza naso del carro, allora uno degli uomini di Amory. Rorge le dice che non è più così coraggiosa ora che lui è senza catene.',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'shaggydog',
    at: 124,
    order: 16,
    through: 271,
    before: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves are now kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Ora i lupi sono tenuti nel parco degli dèi.',
    },
    words: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves were then kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Allora i lupi erano tenuti nel parco degli dèi.',
    },
  },
  {
    owner: 'salladhor-saan',
    person: 'stannis-baratheon',
    at: 180,
    order: 25,
    through: 344,
    before: {
      en: 'The king who still has not paid him, and who sees no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che non vede nessuno tranne Melisandre.',
    },
    words: {
      en: 'The king who still has not paid him, and who for a time saw no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che per un periodo non ha visto nessuno tranne Melisandre.',
    },
  },
  // In place: the Tickler's own snapshot opens at Arya XIII (218).
  {
    owner: 'tickler',
    person: 'arya-stark',
    at: 218,
    through: 344,
    words: {
      en: 'A prisoner from the march to Harrenhal, then travelling with the Hound. At the inn at the crossroads she kills the Tickler, stabbing him again and again and asking him the questions he asked his prisoners.',
      it: 'Una prigioniera della marcia verso Harrenhal, allora in viaggio con il Mastino. Alla locanda all’incrocio uccide Messer Sottile a pugnalate, facendogli le domande che lui faceva ai prigionieri.',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 221,
    order: 39,
    through: 241,
    before: {
      en: 'The man he served, now accused of the king’s murder. Bronn will not stand for him against the Mountain.',
      it: 'L’uomo che ha servito, ora accusato dell’omicidio del re. Bronn non si batterà per lui contro la Montagna.',
    },
    words: {
      en: 'The man he served, then accused of the king’s murder. Bronn will not stand for him against the Mountain.',
      it: 'L’uomo che Bronn ha servito, allora accusato dell’omicidio del re. Non si batterà per lui contro la Montagna.',
    },
  },
  {
    owner: 'lollys-stokeworth',
    person: 'tyrion-lannister',
    at: 221,
    order: 39,
    through: 241,
    before: {
      en: 'The dwarf her mother once wanted for her, now accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, ora accusato dell’omicidio del re.',
    },
    words: {
      en: 'The dwarf her mother once wanted for her, then accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, allora accusato dell’omicidio del re.',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'oberyn-martell',
    at: 243,
    order: 42,
    through: 344,
    before: {
      en: 'The Dornish prince who fought him as Tyrion’s champion. The Mountain killed him, and now lies screaming from the wounds of Oberyn’s poisoned spear.',
      it: 'Il principe dorniano che lo ha affrontato come campione di Tyrion. La Montagna lo ha ucciso, e ora urla per le ferite della lancia avvelenata di Oberyn.',
    },
    words: {
      en: 'The Dornish prince who fought him as Tyrion’s champion. The Mountain killed him, then lay screaming from the wounds of Oberyn’s poisoned spear.',
      it: 'Il principe dorniano che lo ha affrontato come campione di Tyrion. La Montagna lo ha ucciso, poi è rimasto a urlare per le ferite della lancia avvelenata di Oberyn.',
    },
  },
  // In place: Pycelle's own snapshots open at Cersei X (269) and Cersei I
  // (326), and both carry the new card.
  {
    owner: 'pycelle',
    person: 'qyburn',
    at: 269,
    through: 343,
    before: {
      en: 'A man the Citadel stripped of a maester’s chain, now raised to lord and seated in Varys’s place. Pycelle is near apoplexy.',
      it: 'Un uomo a cui la Cittadella ha tolto la catena di maestro, ora nominato lord e seduto al posto di Varys. Pycelle è furibondo.',
    },
    words: {
      en: 'A man the Citadel stripped of a maester’s chain, then raised to lord and seated for a time in Varys’s place. Pycelle is near apoplexy.',
      it: 'Un uomo a cui la Cittadella ha tolto la catena di maestro, poi nominato lord e seduto per un periodo al posto di Varys. Pycelle è furibondo.',
    },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    at: 326,
    order: 48,
    through: 336,
    before: {
      en: 'The Grand Maester, who governs the realm with Harys Swyft after Cersei’s fall. Their council drops Qyburn, though Qyburn still runs the whisperers for them.',
      it: 'Il Gran Maestro, che governa il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio estromette Qyburn, che però per loro dirige ancora i sussurratori.',
    },
    words: {
      en: 'The Grand Maester, who governed the realm with Harys Swyft after Cersei’s fall. Their council dropped Qyburn, though for a time he went on running the whisperers for them.',
      it: 'Il Gran Maestro, che ha governato il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio ha estromesso Qyburn, che però per un periodo ha continuato a dirigere per loro i sussurratori.',
    },
  },
]

/** The new snapshots, as site chapters; an "in place" row files none. */
interface NewSnapshot {
  at: number
  order: number
  owner: string
  person: string
}

const NEW_SNAPSHOTS: NewSnapshot[] = PINS.flatMap(
  ({ owner, person, at, order }) =>
    order === undefined ? [] : { owner, person, at, order },
)

/** The books' last site chapter and the show's last episode. */
const BOOKS_END = 344
const SHOW_END = 73

const { archive } = loadedSeries('game-of-thrones')

/** An owner's relationship snapshots. */
function snapshotsOf(owner: string): Dated<Relationship[]>[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive.datedOf(entity, 'relationships')
}

/** A card's type and words at a site chapter, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['chapter', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['chapter', count], locale) ?? ''}`
}

/** Every episode of the show. */
const EPISODES = Array.from({ length: SHOW_END }, (_, index) => index + 1)

describe('Game of Thrones older book cards whose present state ended', () => {
  // Each new snapshot is the books' alone, at its chapter, with an episode
  // only to order it.
  it.each(NEW_SNAPSHOTS)(
    'files $owner’s chapter-$at snapshot for the books alone, at episode $order',
    ({ owner, at, order }) => {
      const entries = snapshotsOf(owner)
        .filter((entry) => entry.chapter === at && toldIn(entry, 'chapter'))
        .map((entry) => ({
          episode: entry.episode,
          show: toldIn(entry, 'episode'),
        }))

      expect(entries).toStrictEqual([{ episode: order, show: false }])
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older book cards whose present state ended, in %s',
  (locale) => {
    it.each(PINS)(
      'opens $owner’s new words on $person at chapter $at',
      ({ owner, person, at, words }) => {
        expect(
          cardOn([owner, person], ['chapter', at - 1], locale) ?? '',
        ).not.toBe(words[locale])
        expect(cardOn([owner, person], ['chapter', at], locale)).toBe(
          words[locale],
        )
      },
    )

    it.each(PINS.filter(({ before }) => before !== undefined))(
      'shows $owner’s old words on $person through chapter $at − 1',
      ({ owner, person, at, before }) => {
        expect(cardOn([owner, person], ['chapter', at - 1], locale)).toBe(
          before?.[locale],
        )
      },
    )

    it.each(PINS.filter(({ before }) => before !== undefined))(
      'keeps $owner’s type on $person across chapter $at',
      ({ owner, person, at }) => {
        expect(typeOn([owner, person], ['chapter', at], locale)).toBe(
          typeOn([owner, person], ['chapter', at - 1], locale),
        )
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from chapter $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], at, locale)
        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], count, locale),
            `chapter ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < BOOKS_END))(
      'replaces $owner’s card on $person after chapter $through',
      ({ owner, person, at, through }) => {
        expect(
          cardOn([owner, person], ['chapter', through + 1], locale),
        ).not.toBe(cardOn([owner, person], ['chapter', at], locale))
      },
    )

    it.each(NEW_SNAPSHOTS)(
      'keeps $owner’s people, in order, at chapter $at',
      ({ owner, at }) => {
        expect(people(owner, ['chapter', at], locale)).toStrictEqual(
          people(owner, ['chapter', at - 1], locale),
        )
      },
    )

    // A new snapshot copies the one before it: every other card is the card
    // the page showed the chapter before, type and words alike. Arya's two
    // cards change together at 121.
    it.each(NEW_SNAPSHOTS)(
      'copies $owner’s other cards into the chapter-$at snapshot',
      ({ owner, at }) => {
        const swapped = new Set(
          PINS.filter((pin) => pin.owner === owner && pin.at === at).map(
            ({ person }) => person,
          ),
        )
        const others = people(owner, ['chapter', at], locale).filter(
          (id) => !swapped.has(id),
        )
        const page = (count: number): string[] =>
          others.map((id) => `${id}: ${cardAt([owner, id], count, locale)}`)

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )

    // The show keeps its cards: no new words reach a show reader.
    it.each(PINS)(
      'keeps $owner’s new words on $person out of the show',
      ({ owner, person, words }) => {
        for (const episode of EPISODES) {
          expect(
            cardOn([owner, person], ['episode', episode], locale) ?? '',
            `episode ${String(episode)}`,
          ).not.toBe(words[locale])
        }
      },
    )
  },
)

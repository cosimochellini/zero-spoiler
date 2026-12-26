import type { PowerBody, Seat } from '~/data/features'
import type { OnePieceVocabulary } from '~/data/series/one-piece/records/saga'

/**
 * Kaido of the Beasts drops onto the Kid Pirates' hideout: chapter 795,
 * episode 739, where the archive already prints his crew and his rank on
 * his record. The crew opens with his seat.
 */
const TOLD = { revealedAtEpisode: 739, revealedAtChapter: 795 }

/**
 * The rank is first told at ch. 921 p.13, ep 912. Jack is one of Kaido's three
 * closest men from ch. 808 p.4, ep 757, but the seats wait for their title.
 */
const ALL_STARS_TOLD = { revealedAtEpisode: 912, revealedAtChapter: 921 }

/** Two of Kaido's six strongest Headliners set out: ch. 929 p.17–18, ep 923. */
const TOBIROPPO_TOLD = { revealedAtEpisode: 923, revealedAtChapter: 929 }

/**
 * The other four walk in together at ch. 977 p.16–17, and are introduced at
 * ch. 978 p.15–17; both are episode 982.
 */
const WITH_THE_REST = { episode: 982, chapter: 977 }

const ALL_STAR = { en: 'All-Star', it: 'All-Star' }
const TOBIROPPO = { en: 'Tobiroppo', it: 'Tobiroppo' }

/** One of the three All-Stars, held as `holders` say. */
function allStar(holders: Seat['holders']): Seat {
  return { told: ALL_STARS_TOLD, title: ALL_STAR, holders }
}

/** One of the six Tobiroppo, held as `holders` say. */
function tobiroppo(holders: Seat['holders']): Seat {
  return { told: TOBIROPPO_TOLD, title: TOBIROPPO, holders }
}

/**
 * The Beasts Pirates (#1092), a crew under its leader, alone until the rank
 * of his three All-Stars is told; then the six Tobiroppo. The rank of governor-general is told only at ch 922
 * (p.10, ep 913), so the lead seat is titled Leader, as Cross Guild's is.
 * Drake's seat empties when he is found out, Page One's and Ulti's when they
 * follow Yamato, and no one takes them. Kaido falls
 * at Wano, but the story never says the crew ends.
 */
export const BEASTS_PIRATES: PowerBody<OnePieceVocabulary> = {
  ...TOLD,
  id: 'beasts-pirates',
  kind: 'crew',
  description: [
    {
      chapter: 795,
      episode: 739,
      value: {
        en: 'The crew of one of the four Emperors. Its captain is known as the strongest creature in the world.',
        it: 'La ciurma di uno dei quattro Imperatori. Il suo capitano è noto come la creatura più forte del mondo.',
      },
    },
    {
      chapter: 929,
      episode: 923,
      value: {
        en: 'A crew with a strict order: three All-Stars on top, and below them the Tobiroppo, its strongest officers.',
        it: 'Una ciurma con un ordine rigido: tre All-Star in cima e sotto di loro i Tobiroppo, i suoi ufficiali più forti.',
      },
    },
  ],
  seats: [
    {
      told: TOLD,
      title: { en: 'Leader', it: 'Capo' },
      holders: [{ episode: 739, chapter: 795, value: 'kaido' }],
    },
    allStar([{ episode: 912, chapter: 921, value: 'jack' }]),
    // Ch. 925 p.16–17: Queen's and King's captions call them All-Stars.
    // Episode 918 adapts the scene, but the archive files the anime as
    // dropping the captions (King's record): Queen's rank waits for his
    // record, at episode 930, and King's for his own words at episode 985.
    // Both records open at chapter 935.
    allStar([{ episode: 930, chapter: 925, value: 'queen' }]),
    allStar([{ episode: 985, chapter: 925, value: 'king' }]),
    tobiroppo([
      { episode: 923, chapter: 929, value: 'page-one' },
      // On the covers of ch. 1148 and 1146 he and Ulti follow Yamato: no
      // episode adapts them yet.
      { episode: 1180, chapter: 1148, source: 'chapter', value: null },
    ]),
    tobiroppo([
      { episode: 923, chapter: 929, value: 'x-drake' },
      // Ch. 990 p.14–17: found out as a spy and declared an enemy.
      { episode: 1001, chapter: 990, value: null },
    ]),
    // Their records open at chapter 980; the seats wait for them.
    tobiroppo([
      { ...WITH_THE_REST, value: 'ulti' },
      { episode: 1180, chapter: 1146, source: 'chapter', value: null },
    ]),
    tobiroppo([{ ...WITH_THE_REST, value: 'whos-who' }]),
    tobiroppo([{ ...WITH_THE_REST, value: 'black-maria' }]),
    tobiroppo([{ ...WITH_THE_REST, value: 'sasaki' }]),
  ],
}

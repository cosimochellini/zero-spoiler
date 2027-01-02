import type { PowerBody } from '~/data/features'
import type { ThronesVocabulary } from '~/data/series/game-of-thrones/records/saga'

/**
 * The small council is first named in "Lord Snow" (episode 3), where Ned is
 * called to its meeting, and in Catelyn IV (site chapter 19), where
 * Littlefinger is the king's master of coin. The body opens there, with the
 * king, his Hand and the master of coin.
 */
const NAMED = { revealedAtEpisode: 3, revealedAtChapter: 19 }

/**
 * Ned's first council meeting: "Lord Snow" (episode 3) and Eddard IV (site
 * chapter 21), with Varys the master of whisperers, Renly the master of laws
 * and Grand Maester Pycelle at the table.
 */
const AT_THE_TABLE = { revealedAtEpisode: 3, revealedAtChapter: 21 }

/**
 * Cersei's council in A Feast for Crows, the books' alone. Cersei IV (site
 * chapter 243) seats Harys Swyft as Hand, Orton Merryweather as justiciar,
 * Aurane Waters as grand admiral and Qyburn as master of whisperers. Cersei IX
 * (265) makes Orton Hand and Harys lord treasurer after Gyles Rosby's death,
 * and Cersei X (269) has Orton and Aurane fled and Qyburn off the council.
 * The episodes only order them, as these characters' role steps do.
 */
const CERSEIS_COUNCIL = {
  episode: 42,
  chapter: 243,
  source: 'chapter',
} as const
const REMADE = { episode: 46, chapter: 265, source: 'chapter' } as const
const FALLEN = { episode: 47, chapter: 269, source: 'chapter' } as const

/**
 * Kevan's council, the books' alone: he tells the imprisoned Cersei who now
 * holds each seat in Cersei I of A Dance with Dragons (site chapter 326).
 * Episode 48 only orders it, as Mace Tyrell's role step there does.
 */
const KEVANS_COUNCIL = { episode: 48, chapter: 326, source: 'chapter' } as const

/**
 * The Great Sept burns in "The Winds of Winter" (episode 60), the show's
 * alone: Kevan, Mace and Pycelle die in it, Tommen dies after it, and Cersei
 * takes the throne with Qyburn as her Hand. The books kill Pycelle and Kevan
 * in their epilogue (site chapter 344) instead, which the status steps give
 * as one pair for both media.
 */
const THE_SEPT = { episode: 60, chapter: 344, source: 'episode' } as const

/**
 * Cersei and Qyburn die in "The Bells" (episode 72), past the books, through
 * their status steps. Daenerys takes the city but is never crowned, and dies
 * in the next episode: a claimant takes no seat, so the seats stay vacant.
 */
const THE_BELLS = { episode: 72, chapter: 344, source: 'episode' } as const

/**
 * King Bran's council, the show's alone (owner, #2660): the lords in the
 * Dragonpit hail him king, he names Tyrion his Hand, and the council meets
 * with Bronn as master of coin, Davos as master of ships and Sam as Grand
 * Maester, "The Iron Throne" (episode 73). Bran says the council still lacks
 * masters of whisperers and laws. Their role steps share the pair.
 */
const THE_COUNCIL = { episode: 73, chapter: 344, source: 'episode' } as const

/**
 * The Iron Throne and the small council (#2506): the king or queen on the
 * throne, and the six seats of the council beneath: the Hand, the masters of
 * coin, whisperers, laws and ships, and the Grand Maester.
 *
 * A death the story tells empties a seat, as One Piece's and Hunter x
 * Hunter's do, even past episode 60 (owner, #2504). A holder who flees the
 * court to claim the throne (Renly), is removed or replaced, or is arrested
 * for the king's murder (Tyrion) leaves it; one who is only missing keeps it
 * until the story names another (Varys). An acting holder takes no seat, as
 * Feitan does not take the Phantom Troupe's (#1445): Tyrion as acting Hand.
 * A claimant to the throne is not its holder (Stannis, Renly, Robb, Balon).
 * A title only a book's appendix gives (Kevan as master of laws, Mace as
 * master of ships in the books) is left out: no chapter tells it. Every
 * holding is in `docs/content-provenance/game-of-thrones-ranks-throne.md`.
 *
 * Season 7 (#2574) moves no seat: Cersei keeps the throne, with Qyburn as
 * Hand, and names no one else to her council. Euron commands her fleet,
 * not as master of ships, and Tyrion is Daenerys's Hand, not the crown's.
 *
 * Season 8 (#2660): the throne and the Hand fall vacant at 72, and King
 * Bran's council fills five seats at 73. The new description says what the
 * finale makes of the body: an elected crown of six kingdoms, its throne
 * melted.
 */
export const IRON_THRONE: PowerBody<ThronesVocabulary> = {
  ...NAMED,
  id: 'iron-throne',
  kind: 'chain',
  description: [
    {
      episode: 3,
      chapter: 19,
      value: {
        en: 'The throne of the Seven Kingdoms, with the Hand and the small council who govern the realm in the crown’s name.',
        it: 'Il trono dei Sette Regni, con il Primo Cavaliere e il Concilio ristretto che governano il reame in nome della corona.',
      },
    },
    // A dragon melts the throne, the North leaves the realm, and the lords
    // choose the king, hailed Lord of the Six Kingdoms: "The Iron Throne".
    {
      ...THE_COUNCIL,
      value: {
        en: 'The crown of the Six Kingdoms, now chosen by the lords, with the Hand and the small council who govern the realm in the king’s name. A dragon melted the throne itself.',
        it: 'La corona dei Sei Regni, ora scelta dai lord, con il Primo Cavaliere e il Concilio ristretto che governano il reame in nome del re. Il trono vero e proprio è stato fuso da un drago.',
      },
    },
  ],
  seats: [
    {
      told: NAMED,
      title: { en: 'Monarch', it: 'Monarca' },
      holders: [
        { episode: 3, chapter: 19, value: 'robert-baratheon' },
        // Robert dies of the boar and Joffrey is proclaimed: "You Win or You
        // Die" (episode 7), Eddard XIV (site chapter 50).
        { episode: 7, chapter: 50, value: 'joffrey-baratheon' },
        // Poisoned at his wedding feast: "The Lion and the Rose" (episode
        // 32), Tyrion VIII (site chapter 204).
        { episode: 32, chapter: 204, value: null },
        // Crowned in "First of His Name" (episode 35); the books first have
        // him sign as King Tommen in Jaime IX (site chapter 216).
        { episode: 35, chapter: 216, value: 'tommen-baratheon' },
        // Tommen dies after the sept burns, and Qyburn crowns Cersei.
        { ...THE_SEPT, value: 'cersei-lannister' },
        { ...THE_BELLS, value: null },
        { ...THE_COUNCIL, value: 'bran-stark' },
      ],
    },
    {
      told: NAMED,
      title: { en: 'Hand', it: 'Primo Cavaliere' },
      holders: [
        // Hand since the road south ("The Kingsroad", episode 2; Catelyn II,
        // site chapter 7), as his role step is; the seat opens here.
        { episode: 3, chapter: 19, value: 'eddard-stark' },
        // He takes off the badge when Robert orders Daenerys killed: "The
        // Wolf and the Lion" (episode 5), Eddard VIII (site chapter 34).
        { episode: 5, chapter: 34, value: null },
        // Robert pins it on him again: "A Golden Crown" (episode 6), Eddard
        // IX (site chapter 40).
        { episode: 6, chapter: 40, value: 'eddard-stark' },
        // Arrested in the throne room: episode 7, Eddard XIV (site chapter
        // 50).
        { episode: 7, chapter: 50, value: null },
        // Joffrey's court names Lord Tywin Hand in Sansa IV (site chapter
        // 58); in "Fire and Blood" (episode 10) Tywin sends Tyrion to act in
        // his stead. Acting takes no seat.
        { episode: 10, chapter: 58, value: 'tywin-lannister' },
        // Shot by Tyrion: "The Children" (episode 40), Tyrion XI (site
        // chapter 221). Cersei leaves the seat vacant in the show.
        { episode: 40, chapter: 221, value: null },
        { ...CERSEIS_COUNCIL, value: 'harys-swyft' },
        { ...REMADE, value: 'orton-merryweather' },
        { ...FALLEN, value: null },
        { ...KEVANS_COUNCIL, value: 'mace-tyrell' },
        // Pycelle offers Kevan the seat after Cersei's arrest: "Hardhome"
        // (episode 48), the show's alone; the chapter matches his role step.
        {
          episode: 48,
          chapter: 326,
          source: 'episode',
          value: 'kevan-lannister',
        },
        // Kevan burns in the sept; Qyburn, "who is now her Hand", crowns
        // Cersei (The Winds of Winter's synopsis).
        { ...THE_SEPT, value: 'qyburn' },
        { ...THE_BELLS, value: null },
        // Daenerys's Hand resigns and is arrested; Bran names him his own.
        { ...THE_COUNCIL, value: 'tyrion-lannister' },
      ],
    },
    {
      told: NAMED,
      title: { en: 'Master of Coin', it: 'Maestro del conio' },
      holders: [
        { episode: 3, chapter: 19, value: 'petyr-baelish' },
        // Littlefinger leaves for the Vale and Tywin names Tyrion: "Walk of
        // Punishment" (episode 23), Tyrion III (site chapter 163).
        { episode: 23, chapter: 163, value: 'tyrion-lannister' },
        // Arrested for the king's murder at the feast (his status step).
        { episode: 32, chapter: 204, value: null },
        // Cersei asks Gyles Rosby to be her master of coin on the ride back
        // from the sept: Cersei II (site chapter 233), the books' alone, at
        // his gate and step pair (episode 41 only orders it).
        { episode: 41, chapter: 233, source: 'chapter', value: 'gyles-rosby' },
        // Tommen makes Mace master of coin too: "The House of Black and
        // White" (episode 42), the show's alone; the chapter matches his
        // role step.
        { episode: 42, chapter: 243, source: 'episode', value: 'mace-tyrell' },
        // Gyles dies, and Cersei makes Harys her lord treasurer.
        { ...REMADE, value: 'harys-swyft' },
        { ...THE_SEPT, value: null },
        // Lord of Highgarden too, among the Lords Paramount.
        { ...THE_COUNCIL, value: 'bronn' },
      ],
    },
    {
      told: AT_THE_TABLE,
      title: { en: 'Master of Whisperers', it: 'Maestro dei sussurri' },
      holders: [
        // He vanishes from the Red Keep with Tyrion's escape and keeps the
        // seat until the story names another.
        { episode: 3, chapter: 21, value: 'varys' },
        // Named in "The House of Black and White" (episode 42) and Cersei
        // IV (site chapter 243).
        { episode: 42, chapter: 243, value: 'qyburn' },
        // Qyburn tells Cersei he is off the council, still running Varys's
        // whisperers for it.
        { ...FALLEN, value: null },
        { ...THE_BELLS, value: null },
      ],
    },
    {
      told: AT_THE_TABLE,
      title: { en: 'Master of Laws', it: 'Maestro delle leggi' },
      holders: [
        { episode: 3, chapter: 21, value: 'renly-baratheon' },
        // He flees the city as Robert dies, and later claims the throne
        // himself: episode 7, Eddard XIV (site chapter 50). The show leaves
        // the seat vacant.
        { episode: 7, chapter: 50, value: null },
        { ...CERSEIS_COUNCIL, value: 'orton-merryweather' },
        // Raised to Hand.
        { ...REMADE, value: null },
        { ...KEVANS_COUNCIL, value: 'randyll-tarly' },
      ],
    },
    {
      // The show first names the office in "The Laws of Gods and Men"
      // (episode 36), where Mace already holds it. The books first name it
      // when Jaime asks about the rumour that Cersei will give it to Aurane
      // Waters: Jaime II (site chapter 242).
      told: { revealedAtEpisode: 36, revealedAtChapter: 242 },
      title: { en: 'Master of Ships', it: 'Maestro delle navi' },
      holders: [
        { episode: 36, chapter: 242, source: 'episode', value: 'mace-tyrell' },
        { ...CERSEIS_COUNCIL, value: 'aurane-waters' },
        // He sails off with the new dromonds.
        { ...FALLEN, value: null },
        { ...KEVANS_COUNCIL, value: 'paxter-redwyne' },
        // Mace burns in the sept.
        { ...THE_SEPT, value: null },
        // Euron commanded Cersei's fleet without the office (#2574).
        { ...THE_COUNCIL, value: 'davos-seaworth' },
      ],
    },
    {
      told: AT_THE_TABLE,
      title: { en: 'Grand Maester', it: 'Gran Maestro' },
      holders: [
        // Tyrion has him thrown in a cell in "What Is Dead May Never Die"
        // (episode 13) and A Clash of Kings (site chapter 99); he stays
        // Grand Maester, and keeps the seat.
        { episode: 3, chapter: 21, value: 'pycelle' },
        // He dies in the sept in the show, and at Varys's hand in the books'
        // epilogue: his status step.
        { episode: 60, chapter: 344, value: null },
        { ...THE_COUNCIL, value: 'samwell-tarly' },
      ],
    },
  ],
}

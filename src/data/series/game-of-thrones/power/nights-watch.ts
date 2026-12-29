import type { PowerBody } from '~/data/features'
import type { ThronesVocabulary } from '~/data/series/game-of-thrones/records/saga'

/**
 * Three rangers of the Night's Watch ride beyond the Wall in the prologue of
 * both media: episode 1, site chapter 1. The body opens with its name; no
 * seat is told yet.
 */
const NAMED = { revealedAtEpisode: 1, revealedAtChapter: 1 }

/**
 * Castle Black: "Lord Snow" (episode 3) and Jon III (site chapter 20). Both
 * name Lord Commander Mormont and Benjen's office, First Ranger, as Benjen
 * leaves on a ranging.
 */
const AT_CASTLE_BLACK = { revealedAtEpisode: 3, revealedAtChapter: 20 }

/**
 * The officers' supper with Tyrion: Tyrion III (site chapter 22), where
 * Maester Aemon sits with Mormont and Bowen Marsh is the Lord Steward. The
 * show has Aemon at Mormont's side in "Lord Snow" (episode 3).
 */
const AT_SUPPER = { revealedAtEpisode: 3, revealedAtChapter: 22 }

/**
 * The show's mutiny and its end, told by the show alone, past the books: Jon
 * dies in "Mother's Mercy" (episode 50; the books leave him presumed dead at
 * site chapter 341), wakes in "Home" (52), and in "Oathbreaker" (53) hangs
 * the mutineers and leaves the Watch. The chapter only orders them, as the
 * status steps of the same scenes do.
 */
const KILLED = { episode: 50, chapter: 341, source: 'episode' } as const
const WOKEN = { episode: 52, chapter: 344, source: 'episode' } as const
const HANGED = { episode: 53, chapter: 344, source: 'episode' } as const

/**
 * The Night's Watch officers (#2508): the Lord Commander on top, the heads
 * of its three orders beneath him, and the maester of Castle Black.
 *
 * A death the story tells empties a seat, as One Piece's and Hunter x
 * Hunter's do. A holder who is missing (Benjen) or left for dead and never
 * told dead (Jon in the books) keeps it. An acting Lord Commander takes no
 * seat, as Feitan does not take the Phantom Troupe's (#1445): Alliser Thorne
 * after Mormont's death and after Jon's, and Edd after Jon leaves, both the
 * show's alone. The castle commanders, Cotter Pyke and Denys Mallister, are
 * not among the five seats.
 */
export const NIGHTS_WATCH: PowerBody<ThronesVocabulary> = {
  ...NAMED,
  id: 'nights-watch',
  kind: 'chain',
  description: [
    {
      episode: 1,
      chapter: 1,
      value: {
        en: 'A sworn order that guards the Wall, a huge barrier of ice in the far north of the realm, and sends its rangers out into the wild lands beyond it.',
        it: 'Un ordine di confratelli giurati che sorveglia la Barriera, un’immensa muraglia di ghiaccio all’estremo nord del reame, e manda i suoi ranger nelle terre selvagge al di là.',
      },
    },
  ],
  seats: [
    {
      told: AT_CASTLE_BLACK,
      title: { en: 'Lord Commander', it: 'Lord Comandante' },
      holders: [
        { episode: 3, chapter: 20, value: 'jeor-mormont' },
        // The mutineers kill him at Craster's Keep: "And Now His Watch Is
        // Ended" (episode 24), Samwell II (site chapter 177).
        { episode: 24, chapter: 177, value: null },
        // The brothers choose him: "The House of Black and White" (episode
        // 42), Jon XII (site chapter 223).
        { episode: 42, chapter: 223, value: 'jon-snow' },
        { ...KILLED, value: null },
        { ...WOKEN, value: 'jon-snow' },
        // He gives his cloak to Edd and leaves; the show names no successor
        // in the stage, only Edd in command of the castle.
        { ...HANGED, value: null },
      ],
    },
    {
      told: AT_CASTLE_BLACK,
      title: { en: 'First Ranger', it: 'Primo Ranger' },
      holders: [
        // He goes missing beyond the Wall in both media and keeps the seat:
        // Mormont says so in Jon I of A Clash of Kings (site chapter 80).
        { episode: 3, chapter: 20, value: 'benjen-stark' },
        // Jon names Ser Alliser First Ranger: "High Sparrow" (episode 43),
        // the show's alone; the chapter matches his role step.
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          value: 'alliser-thorne',
        },
        // Hanged in "Oathbreaker".
        { ...HANGED, value: null },
      ],
    },
    {
      // The swearing in the godswood: "You Win or You Die" (episode 7), Jon
      // VI (site chapter 49).
      told: { revealedAtEpisode: 7, revealedAtChapter: 49 },
      title: { en: 'First Builder', it: 'Primo Costruttore' },
      holders: [
        { episode: 7, chapter: 49, value: 'othell-yarwyck' },
        // Hanged in "Oathbreaker"; the books keep him alive.
        { ...HANGED, value: null },
      ],
    },
    {
      // The books' Lord Steward (site chapter 22) is the show's First
      // Steward, a title no episode in the stage speaks, so the seat says
      // neither, as his role step does. The show tells his office with his
      // first time on screen, "The Wars to Come" (episode 41); "You Win or
      // You Die" only names him.
      told: { revealedAtEpisode: 41, revealedAtChapter: 22 },
      title: { en: 'Head of the stewards', it: 'Capo degli attendenti' },
      holders: [
        { episode: 41, chapter: 22, value: 'bowen-marsh' },
        // He stabs Jon in both media and keeps the seat; the show hangs him
        // in "Oathbreaker".
        { ...HANGED, value: null },
      ],
    },
    {
      told: AT_SUPPER,
      title: { en: 'Maester of Castle Black', it: 'Maestro di Castello Nero' },
      holders: [
        // The books send him to Oldtown (site chapter 231) with no other
        // maester named, and he keeps the seat until he dies.
        { episode: 3, chapter: 22, value: 'aemon' },
        // He dies: "The Gift" (episode 47), Samwell IV of A Feast for Crows
        // (site chapter 261). Neither medium names a successor in the stage.
        { episode: 47, chapter: 261, value: null },
      ],
    },
  ],
}

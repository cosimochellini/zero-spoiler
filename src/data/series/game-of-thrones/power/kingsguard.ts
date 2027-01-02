import type { Holding, PowerBody, Seat } from '~/data/features'
import type { ThronesVocabulary } from '~/data/series/game-of-thrones/records/saga'
import type { Gated } from '~/lib/progress/spoiler'

/**
 * The king's party reaches Winterfell with a knight of his guard among them:
 * episode 1, chapter 5, the Kingsguard's own gate (`records/factions.ts`).
 */
const NAMED = { revealedAtEpisode: 1, revealedAtChapter: 5 }

/**
 * Barristan Selmy's dismissal, in the throne room: "The Pointy End"
 * (episode 8) and Sansa V of A Game of Thrones (site chapter 58). Jaime
 * Lannister takes his command and Sandor Clegane his white cloak in the same
 * scene.
 */
const DISMISSAL = { episode: 8, chapter: 58 }

/**
 * King Bran's Kingsguard, the show's alone: "The Iron Throne" (episode 73).
 * Brienne's and Podrick's role steps and Kingsguard tags share the pair.
 */
const BRANS_GUARD = { episode: 73, chapter: 344, source: 'episode' } as const

const BROTHER = { en: 'Sworn brother', it: 'Confratello giurato' }

/** A sworn brother's seat, told with its first holder. */
function brother(told: Gated, ...holders: Holding[]): Seat {
  return { told, title: BROTHER, holders }
}

/**
 * The Kingsguard (#2507), a crew of seven under its Lord Commander. The seats
 * are told one by one, each with the first knight the story names in it: no
 * count of seven is filed. A brother who is dismissed or deserts leaves his
 * seat, and one who dies empties it, as the Zoldyck butler's does (#1444);
 * a captive, a knight sent away or one missing keeps it, and an acting
 * commander takes none. The show and the books part after the Blackwater:
 * the books refill every seat by name, the show names only Gregor Clegane,
 * in Meryn Trant's, and dismisses Jaime with no one named after him. Past
 * episode 60 or chapter 344 (epic #2504) only two things move a seat: a
 * death, through its status step (Gregor's, at 72), and King Bran's guard.
 * Season 7 (#2574) names no new knight and no Lord Commander. The finale
 * (#2660, owner ruling) names two at 73: Brienne as Lady Commander and
 * Podrick as a sworn brother, and they are the whole of King Bran's guard, so
 * Boros's seat and the unnamed knight's fall vacant there. The scenes behind every pin are in
 * `docs/content-provenance/game-of-thrones-ranks-kingsguard.md`.
 */
export const KINGSGUARD: PowerBody<ThronesVocabulary> = {
  ...NAMED,
  id: 'kingsguard',
  kind: 'crew',
  description: [
    {
      episode: 1,
      chapter: 5,
      value: {
        en: 'Knights sworn to protect the king, who wear white cloaks. One of them is the queen’s brother.',
        it: 'Cavalieri giurati a proteggere il re, con il mantello bianco. Uno di loro è il fratello della regina.',
      },
    },
    {
      ...DISMISSAL,
      value: {
        en: 'Knights sworn to protect the king, in white cloaks. They serve for life, yet one Lord Commander was dismissed as too old.',
        it: 'Cavalieri giurati a proteggere il re, con il mantello bianco. Servono a vita, eppure un Lord Comandante è stato congedato perché ritenuto troppo vecchio.',
      },
    },
  ],
  seats: [
    {
      // The page stands the lead first (`leadsFirst`), so the command is told
      // with the body and stays unnamed until its holder is.
      told: NAMED,
      title: { en: 'Lord Commander', it: 'Lord Comandante' },
      holders: [
        // He introduces himself to Sansa as Lord Commander: "Lord Snow"
        // (episode 3) has him so on the small council; Sansa I (16).
        { episode: 3, chapter: 16, value: 'barristan-selmy' },
        { ...DISMISSAL, value: 'jaime-lannister' },
        // The show alone: after the standoff at the Great Sept, Tommen takes
        // the white cloak from him, "Blood of My Blood" (56), and the show
        // names no one in his place. The books keep him Lord Commander.
        { episode: 56, chapter: 344, source: 'episode', value: null },
        // The show alone: Brienne, the first Lady Commander of King Bran's
        // Kingsguard, fills in Jaime's page of the Book of Brothers, "The
        // Iron Throne" (73; owner, #2660). Her role step says so.
        { ...BRANS_GUARD, value: 'brienne-of-tarth' },
      ],
    },
    brother(
      NAMED,
      { episode: 1, chapter: 5, value: 'jaime-lannister' },
      // Named to the Kingsguard in Barristan's place as Jaime is raised.
      { ...DISMISSAL, value: 'sandor-clegane' },
      // He leaves the battle and the city, his white cloak left behind in
      // Sansa VII (136): "Blackwater" (19). The show refills the seat with a
      // knight it never names, so it stays vacant there (owner, 2026-12-29).
      { episode: 19, chapter: 136, value: null },
      // The books alone: Joffrey names Loras Tyrell to the Kingsguard as the
      // heroes of the Blackwater are presented, Sansa VIII (139). Episode 20
      // only orders it.
      { episode: 20, chapter: 139, source: 'chapter', value: 'loras-tyrell' },
      // The show alone: Podrick, now a knight, leaves the small council with
      // King Bran as one of his Kingsguard (owner, #2660). He takes the first
      // seat the show left vacant, as Gregor took Meryn's.
      { ...BRANS_GUARD, value: 'podrick-payne' },
    ),
    brother(
      { revealedAtEpisode: 8, revealedAtChapter: 30 },
      { episode: 8, chapter: 30, value: 'meryn-trant' },
      // The show alone: Arya kills him in Braavos, "Mother's Mercy" (50).
      // The books never do, so chapter 344 orders it.
      { episode: 50, chapter: 344, source: 'episode', value: null },
      // The show alone: the giant in white first called a knight of the
      // Kingsguard, "No One" (58; owner ruling, #2502).
      { episode: 58, chapter: 344, source: 'episode', value: 'gregor-clegane' },
      // His death ends the holding past episode 60 too (epic #2504): Sandor
      // throws him into the fire in "The Bells" (72), his status step.
      { episode: 72, chapter: 344, source: 'episode', value: null },
    ),
    brother(
      { revealedAtEpisode: 19, revealedAtChapter: 34 },
      { episode: 19, chapter: 34, value: 'boros-blount' },
      // The books alone: Tyrion XI of A Clash of Kings (123) tells he was
      // stripped of his white cloak for yielding Tommen, and Joffrey gives it
      // to Osmund Kettleblack. The show never dismisses him.
      {
        episode: 19,
        chapter: 123,
        source: 'chapter',
        value: 'osmund-kettleblack',
      },
      // The show alone: King Bran's guard is Brienne and Podrick (#2660),
      // so Cersei's last knight leaves the white. No death is filed: the
      // episode does not name him.
      { ...BRANS_GUARD, value: null },
    ),
    brother(
      { revealedAtEpisode: 19, revealedAtChapter: 52 },
      // Podrick kills him in "Blackwater" (19), the episode that names him,
      // so the show never seats him: the seat opens there vacant, and stays
      // so, refilled by a knight the show never names. In the
      // books he holds it from Sansa IV (52) until he is told drowned in
      // Tyrion XV (141), after Sansa VIII.
      { episode: 19, chapter: 52, source: 'chapter', value: 'mandon-moore' },
      { episode: 19, chapter: 141, source: 'episode', value: null },
      { episode: 19, chapter: 141, source: 'chapter', value: null },
      // The books alone: Boros Blount wears the white again by Tyrion II of
      // A Storm of Swords (156). Episode 21 only orders it.
      { episode: 21, chapter: 156, source: 'chapter', value: 'boros-blount' },
    ),
    // The show names him only in "Two Swords" (31), as Jaime posts the
    // Kingsguard for the wedding, and never shows which knight he is: the
    // seat stands there with no one named (as the Ten Dons', #1446). In the
    // books he is at Barristan's dismissal, Sansa V (58), and holds the seat
    // until the riot kills him, Tyrion IX of A Clash of Kings (115); Balon
    // Swann replaces him in Tyrion XI (123). His record opens only at Sansa
    // II (92), so the seat waits unnamed until then.
    brother(
      { revealedAtEpisode: 31, revealedAtChapter: 58 },
      {
        episode: 31,
        chapter: 58,
        source: 'chapter',
        value: 'preston-greenfield',
      },
      { episode: 31, chapter: 115, source: 'chapter', value: null },
      { episode: 31, chapter: 123, source: 'chapter', value: 'balon-swann' },
      // The show alone: the unnamed knight is not among King Bran's guard.
      { ...BRANS_GUARD, value: null },
    ),
    // The books alone: the show never names a seventh knight.
    brother(
      { revealedAtEpisode: 8, revealedAtChapter: 58, source: 'chapter' },
      { ...DISMISSAL, source: 'chapter', value: 'arys-oakheart' },
      // Killed on the Greenblood, The Queenmaker of A Feast for Crows (247).
      { episode: 8, chapter: 247, source: 'chapter', value: null },
      // Tommen names Qyburn's champion to the Kingsguard in his place,
      // Cersei II of A Dance with Dragons (337).
      { episode: 50, chapter: 337, source: 'chapter', value: 'robert-strong' },
    ),
  ],
}

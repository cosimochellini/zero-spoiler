import type { HunterEntity } from './saga'

/**
 * Hunter x Hunter's factions (#2020): one record per group of
 * `~/i18n/dictionaries/hunter-x-hunter/groups`, under the group's own id and
 * label, spread into the arc that names each (`../sagas`). A group with a body
 * on the ranks page opens with it. Members are tagged on their affiliation
 * entries, or hold a seat. The scenes behind every gate, and who is left out
 * and why, are in `docs/content-provenance/hunter-x-hunter-factions.md`.
 */

/** Named in the Hunter Exam. */
export const HUNTER_EXAM_FACTIONS: HunterEntity[] = [
  {
    // Kurapika tells the captain whom he means to catch.
    id: 'phantom-troupe',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 2,
    name: { it: 'Brigata Fantasma', en: 'Phantom Troupe' },
    summary: {
      it: 'Il gruppo che ha ucciso il clan di Kurapika. Lui vuole diventare Hunter per catturarne i membri.',
      en: 'The group that killed Kurapika’s clan. He wants to become a Hunter so he can capture them.',
    },
    visual: { art: 'phantom-troupe', tint: 'violet' },
  },
  {
    // The Association's airship stops above the Second Phase; Netero jumps.
    id: 'hunter-association',
    kind: 'faction',
    revealedAtEpisode: 6,
    revealedAtChapter: 12,
    name: { it: 'Associazione Hunter', en: 'Hunter Association' },
    summary: {
      it: 'L’organizzazione degli Hunter, che tiene l’esame per diventarlo. Il suo presidente, Netero, arriva in dirigibile durante la seconda prova.',
      en: 'The organisation of the Hunters, which holds the exam to become one. Its chairman, Netero, arrives by airship during the Second Phase.',
    },
    visual: { art: 'hunter-association', tint: 'azure' },
  },
  {
    // The tour guide names the family on the way to its mountain.
    id: 'zoldyck-family',
    kind: 'faction',
    revealedAtEpisode: 22,
    revealedAtChapter: 39,
    name: { it: 'Famiglia Zoldick', en: 'Zoldyck family' },
    summary: {
      it: 'La famiglia di assassini di Killua. Abita sul Monte Kucruu, dietro un grande cancello, e la bestia che fa la guardia uccide gli intrusi.',
      en: 'Killua’s family of assassins. They live on Kukuroo Mountain, behind a great gate, and the beast on guard there kills intruders.',
    },
    visual: { art: 'zoldyck-family', tint: 'lavender' },
  },
]

/** Named in Yorknew City. */
export const YORKNEW_CITY_FACTIONS: HunterEntity[] = [
  {
    // Neon arrives in the city with the bodyguards her family has hired.
    id: 'nostrade-family',
    kind: 'faction',
    revealedAtEpisode: 41,
    revealedAtChapter: 71,
    name: { it: 'Famiglia Nostrad', en: 'Nostrade family' },
    summary: {
      it: 'La famiglia di Neon. Ha assunto Kurapika e altri come guardie del corpo della ragazza.',
      en: 'Neon’s family. It has hired Kurapika and others as the girl’s bodyguards.',
    },
    visual: { art: 'nostrade-family', tint: 'pink' },
  },
  {
    // Uvogin tells Chrollo what the auctioneer said.
    id: 'ten-dons',
    kind: 'faction',
    revealedAtEpisode: 43,
    revealedAtChapter: 74,
    name: { it: 'Dieci Anziani', en: 'Ten Dons' },
    summary: {
      it: 'I dieci capi della mafia. Le Bestie dell’Ombra eseguono i loro ordini.',
      en: 'The ten leaders of the Mafia. The Shadow Beasts carry out their orders.',
    },
    visual: { art: 'ten-dons', tint: 'wine' },
  },
  {
    // The same call: one of them had already emptied the vault.
    id: 'shadow-beasts',
    kind: 'faction',
    revealedAtEpisode: 43,
    revealedAtChapter: 74,
    name: { it: 'Bestie dell’Ombra', en: 'Shadow Beasts' },
    summary: {
      it: 'Un gruppo scelto al servizio dei Dieci Anziani. Uno di loro ha svuotato il caveau dell’asta prima che arrivassero i ladri.',
      en: 'An elite group in the service of the Ten Dons. One of them emptied the auction’s vault before the thieves reached it.',
    },
    visual: { art: 'shadow-beasts', tint: 'ocher' },
  },
]

/** Named in the Chimera Ant arc. */
export const CHIMERA_ANT_FACTIONS: HunterEntity[] = [
  {
    // Kite's team recognises what the severed leg looks like.
    id: 'chimera-ants',
    kind: 'faction',
    revealedAtEpisode: 77,
    revealedAtChapter: 187,
    name: { it: 'Formichimere', en: 'Chimera Ants' },
    summary: {
      it: 'Insetti così pericolosi da essere tenuti in quarantena. La zampa trovata su una spiaggia è di una delle loro regine, molto più grande di qualsiasi altra conosciuta.',
      en: 'Insects so dangerous that they are kept under quarantine. The leg found on a beach belongs to one of their queens, far larger than any known before.',
    },
    visual: { art: 'chimera-ants', tint: 'vermilion' },
  },
  {
    // Netero's video message leaves the vote to them; they meet at 319.
    id: 'zodiacs',
    kind: 'faction',
    revealedAtEpisode: 136,
    revealedAtChapter: 318,
    name: { it: 'Zodiaco', en: 'Zodiacs' },
    summary: {
      it: 'In un messaggio video Netero annuncia che sarà un’elezione a scegliere il suo successore, e affida a loro i dettagli.',
      en: 'In a video message, Netero announces that an election will choose his successor, and he leaves the details to them.',
    },
    visual: { art: 'zodiacs', tint: 'yellow' },
  },
]

/**
 * Kakin's three Mafia families, the manga's alone: the men the Troupe beats
 * on the ship explain them at chapter 371.
 */
const KAKIN_FAMILIES = {
  kind: 'faction',
  source: 'chapter',
  revealedAtEpisode: 148,
  revealedAtChapter: 371,
} as const

/** Named in Kakin. */
export const KAKIN_FACTIONS: HunterEntity[] = [
  {
    ...KAKIN_FAMILIES,
    id: 'xi-yu-family',
    name: { it: 'Famiglia Xi-Yu', en: 'Xi-Yu Family' },
    summary: {
      it: 'Una delle tre famiglie mafiose di Cakin, la più potente. Il principe Chowrai è tra i suoi benefattori.',
      en: 'One of Kakin’s three Mafia families, and the most powerful. Prince Zhang Lei is one of its benefactors.',
    },
    visual: { art: 'xi-yu-family', tint: 'teal' },
  },
  {
    ...KAKIN_FAMILIES,
    id: 'heil-ly-family',
    name: { it: 'Famiglia Heil-Ly', en: 'Heil-Ly Family' },
    summary: {
      it: 'Una delle tre famiglie mafiose di Cakin. Il principe Tserriednich è tra i suoi benefattori.',
      en: 'One of Kakin’s three Mafia families. Prince Tserriednich is one of its benefactors.',
    },
    visual: { art: 'heil-ly-family', tint: 'magenta' },
  },
  {
    ...KAKIN_FAMILIES,
    id: 'cha-r-family',
    name: { it: 'Famiglia Cha-R', en: 'Cha-R Family' },
    summary: {
      it: 'Una delle tre famiglie mafiose di Cakin. Il principe Loozlus è tra i suoi benefattori.',
      en: 'One of Kakin’s three Mafia families. Prince Luzurus is one of its benefactors.',
    },
    visual: { art: 'cha-r-family', tint: 'red' },
  },
]

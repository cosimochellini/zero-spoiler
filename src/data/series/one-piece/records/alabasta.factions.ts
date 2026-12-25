import type { OnePieceEntity } from './saga'

/**
 * The crews, kingdoms and families of the Alabasta saga's characters (#2010),
 * after the groups `./factions` files for the ranks page and the fruit
 * eaters. They open where the story names them, some of them sagas later. The
 * scenes behind every gate are in
 * `docs/content-provenance/one-piece-factions-alabasta.md`.
 */
export const ALABASTA_CREWS: OnePieceEntity[] = [
  {
    // Mr. 3 tells his partners whose captains the two duellists were.
    id: 'giant-warrior-pirates',
    kind: 'faction',
    revealedAtEpisode: 71,
    revealedAtChapter: 118,
    name: { it: 'Pirati Giganti Guerrieri', en: 'Giant Warrior Pirates' },
    summary: {
      it: 'Una ciurma di giganti. I suoi due capitani, Dori e Brogi, si sfidano a duello da cent’anni.',
      en: 'A crew of giants. Its two captains, Dorry and Brogy, have been fighting a duel for a hundred years.',
    },
    visual: { art: 'giant-warrior-pirates', tint: 'cyan' },
  },
  {
    // They board the Going Merry, with their captain.
    id: 'bliking-pirates',
    kind: 'faction',
    revealedAtEpisode: 79,
    revealedAtChapter: 133,
    name: { it: 'Pirati Bliking', en: 'Bliking Pirates' },
    summary: {
      it: 'La ciurma di Wapol, decine di uomini su una nave che viaggia sott’acqua. Abbordano la Going Merry in cerca della rotta per Drum.',
      en: 'Wapol’s crew, dozens of men on a ship that travels under water. They board the Going Merry in search of the way to Drum.',
    },
    visual: { art: 'bliking-pirates', tint: 'violet' },
  },
  {
    // Dalton tells who its king was, and how he fled.
    id: 'drum-kingdom',
    kind: 'faction',
    revealedAtEpisode: 80,
    revealedAtChapter: 133,
    name: { it: 'Regno di Drum', en: 'Drum Kingdom' },
    summary: {
      it: 'Un regno su un’isola innevata, dove è rimasto un solo medico. Il suo re, Wapol, è fuggito quando un pugno di pirati lo ha attaccato, e la gente è contenta di essersene liberata.',
      en: 'A kingdom on a snowy island with a single doctor left. Its king, Wapol, fled when a handful of pirates attacked, and the people are glad to be rid of him.',
    },
    visual: { art: 'drum-kingdom', tint: 'lavender' },
  },
  {
    // Vivi remembers how she met Kohza.
    id: 'sand-sand-clan',
    kind: 'faction',
    revealedAtEpisode: 100,
    revealedAtChapter: 164,
    name: { it: 'Gruppo Suna-Suna', en: 'Sand-Sand Clan' },
    summary: {
      it: 'Una banda di bambini di Alubarna, undici anni fa. Kosa era il capo e Bibi la sua vice.',
      en: 'A gang of children in Alubarna, eleven years ago. Kohza was its leader and Vivi his second.',
    },
    visual: { art: 'sand-sand-clan', tint: 'orange' },
  },
  {
    // Vivi tells the crew who leads it.
    id: 'alabasta-rebel-army',
    kind: 'faction',
    revealedAtEpisode: 100,
    revealedAtChapter: 164,
    name: {
      it: 'Esercito ribelle di Alabasta',
      en: 'Rebel Army of Alabasta',
    },
    summary: {
      it: 'Cittadini di Alabasta in armi contro il loro re, che accusano della siccità. Li guida Kosa.',
      en: 'Citizens of Alabasta in arms against their king, whom they blame for the drought. Kohza leads them.',
    },
    visual: { art: 'alabasta-rebel-army', tint: 'vermilion' },
  },
  {
    // They come between Vivi and Mr. 2, with their captain.
    id: 'super-spot-billed-duck-squad',
    kind: 'faction',
    revealedAtEpisode: 113,
    revealedAtChapter: 183,
    name: {
      it: 'Squadra di anatre combattenti',
      en: 'Super Spot-Billed Duck Squad',
    },
    summary: {
      it: 'Le anatre più veloci di Alabasta, grandi abbastanza da portare una persona in sella. Il loro capitano è Karl.',
      en: 'The fastest ducks in Alabasta, big enough to carry a rider each. Karoo is their captain.',
    },
    visual: { art: 'super-spot-billed-duck-squad', tint: 'yellow' },
  },
  {
    // Ace remembers how he met Whitebeard. Sengoku names the crew a chapter
    // earlier; its flag is seen here.
    id: 'spade-pirates',
    kind: 'faction',
    revealedAtEpisode: 461,
    revealedAtChapter: 552,
    name: { it: 'Pirati di Picche', en: 'Spade Pirates' },
    summary: {
      it: 'La prima ciurma di Ace, che ne era il capitano prima di entrare tra gli uomini di Barbabianca.',
      en: 'Ace’s first crew. He was its captain before he became one of Whitebeard’s men.',
    },
    visual: { art: 'spade-pirates', tint: 'red' },
  },
  {
    // Doflamingo tells Law about the twenty kings.
    id: 'nefertari-family',
    kind: 'faction',
    revealedAtEpisode: 653,
    revealedAtChapter: 722,
    name: { it: 'Famiglia Nefertari', en: 'Nefertari family' },
    summary: {
      it: 'La famiglia reale di Alabasta, una delle venti che fondarono il Governo Mondiale. Fu l’unica a non trasferirsi a Mary Geoise.',
      en: 'The royal family of Alabasta, one of the twenty that founded the World Government. It was the only one that did not move to Mary Geoise.',
    },
    visual: { art: 'nefertari-family', tint: 'azure' },
  },
  {
    // Wapol gets ready to leave for the Reverie.
    id: 'black-drum-kingdom',
    kind: 'faction',
    revealedAtEpisode: 778,
    revealedAtChapter: 823,
    name: { it: 'Regno di Black Drum', en: 'Black Drum Kingdom' },
    summary: {
      it: 'Il paese di cui Wapol è re, dopo aver perso Drum. Si prepara a partire per la Reverie.',
      en: 'The country Wapol is king of, after losing Drum. He is getting ready to leave for the Reverie.',
    },
    visual: { art: 'black-drum-kingdom', tint: 'wine' },
  },
]

import type { OnePieceEntity } from './saga'

/**
 * The groups the East Blue's characters add (#2009), by the saga that names
 * each: `./factions` spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-east-blue.md`.
 */
export const EAST_BLUE_GROUPS = {
  eastBlue: [
    {
      // Koby tells Luffy whose ship he scrubs.
      id: 'alvida-pirates',
      kind: 'faction',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Pirati di Alvida', en: 'Alvida Pirates' },
      summary: {
        it: 'La ciurma di Alvida. Kobi ci fa il mozzo contro la sua volontà, e sogna di scappare.',
        en: 'Alvida’s crew. Koby is its cabin boy against his will, and dreams of getting away.',
      },
      visual: { art: 'alvida-pirates', tint: 'pink' },
    },
    {
      // The three children find Usopp in his tree.
      id: 'usopp-pirates',
      kind: 'faction',
      revealedAtEpisode: 9,
      revealedAtChapter: 23,
      name: { it: 'Pirati di Usop', en: 'Usopp Pirates' },
      summary: {
        it: 'Usop e tre bambini del suo villaggio. Giocano a fare i pirati, e lui è il capitano.',
        en: 'Usopp and three children from his village. They play at being pirates, and he is their captain.',
      },
      visual: { art: 'usopp-pirates', tint: 'green' },
    },
    {
      // Usopp knows the name of their old captain, below the cliff.
      id: 'black-cat-pirates',
      kind: 'faction',
      revealedAtEpisode: 10,
      revealedAtChapter: 26,
      name: { it: 'Pirati del Gatto Nero', en: 'Black Cat Pirates' },
      summary: {
        it: 'La ciurma di Jango. La sua nave è vicina al Villaggio di Shirop, pronta ad attaccare.',
        en: 'Jango’s crew. Its ship is close to Syrup Village, ready to attack.',
      },
      visual: { art: 'black-cat-pirates', tint: 'lavender' },
    },
    {
      // Held to Krieg’s own record, whose name it says.
      id: 'krieg-pirates',
      kind: 'faction',
      revealedAtEpisode: 22,
      revealedAtChapter: 50,
      name: { it: 'Pirati di Creek', en: 'Krieg Pirates' },
      summary: {
        it: 'La ciurma di Don Creek, temuta in tutto l’East Blue. Arriva al Baratie con una nave malridotta e cento uomini affamati.',
        en: 'Don Krieg’s crew, feared all over the East Blue. It reaches the Baratie with a battered ship and a hundred starving men.',
      },
      visual: { art: 'krieg-pirates', tint: 'ocher' },
    },
    {
      // Zoro is brought before Arlong.
      id: 'arlong-pirates',
      kind: 'faction',
      revealedAtEpisode: 31,
      revealedAtChapter: 71,
      name: { it: 'Pirati di Arlong', en: 'Arlong Pirates' },
      summary: {
        it: 'I pirati di Arlong. Sono uomini-pesce, e considerano inferiori gli umani. La loro base è Arlong Park, e hanno già distrutto un villaggio lì vicino.',
        en: 'Arlong’s pirates. They are fish-men, and think humans are inferior. Arlong Park is their base, and they have already destroyed a village nearby.',
      },
      visual: { art: 'arlong-pirates', tint: 'red' },
    },
  ],
  summitWar: [
    {
      // Rayleigh’s record names it; he tells the crew himself at 400 / 506.
      id: 'roger-pirates',
      kind: 'faction',
      revealedAtEpisode: 398,
      revealedAtChapter: 504,
      name: { it: 'Pirati di Roger', en: 'Roger Pirates' },
      summary: {
        it: 'La ciurma di Gold Roger, il Re dei Pirati. Silvers Rayleigh, il vecchio della casa d’aste, ne era il primo ufficiale.',
        en: 'The crew of Gold Roger, the King of the Pirates. Silvers Rayleigh, the old man at the auction house, was its first mate.',
      },
      visual: { art: 'roger-pirates', tint: 'sand' },
    },
  ],
  wholeCake: [
    {
      // The company feasts, and five giants are missing.
      id: 'buggys-delivery',
      kind: 'faction',
      revealedAtEpisode: 752,
      revealedAtChapter: 803,
      name: { it: 'Bagy’s Delivery', en: 'Buggy’s Delivery' },
      summary: {
        it: 'L’azienda di Bagy: manda pirati a combattere per chi paga. Gli affari vanno bene, ma i suoi cinque giganti si sono appena licenziati.',
        en: 'Buggy’s company: it sends pirates to fight for whoever pays. Business is good, but its five giants have just quit.',
      },
      visual: { art: 'buggys-delivery', tint: 'violet' },
    },
  ],
  wano: [
    {
      // Koby and X Drake talk in private.
      id: 'sword',
      kind: 'faction',
      revealedAtEpisode: 957,
      revealedAtChapter: 956,
      name: { it: 'SWORD', en: 'SWORD' },
      summary: {
        it: 'Un’unità segreta della Marina. X Drake ne è il capitano: è sempre stato dalla parte dei marine.',
        en: 'A secret unit of the Marines. X Drake is its captain: he has been on their side all along.',
      },
      visual: { art: 'sword', tint: 'cyan' },
    },
  ],
} satisfies Record<string, OnePieceEntity[]>

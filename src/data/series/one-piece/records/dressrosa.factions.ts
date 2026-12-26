import type { OnePieceEntity } from './saga'

/**
 * The groups the Dressrosa saga's characters add (#2016): `./factions`
 * spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-dressrosa.md`.
 */
export const DRESSROSA_GROUPS: OnePieceEntity[] = [
  {
    // Two of the big names in the colosseum's waiting room.
    id: 'funk-brothers',
    kind: 'faction',
    revealedAtEpisode: 633,
    revealedAtChapter: 704,
    name: { it: 'Fratelli Funk', en: 'Funk Brothers' },
    summary: {
      it: 'Due fratelli assassini, uno basso e uno enorme, iscritti insieme al torneo del colosseo.',
      en: 'Two assassin brothers, one short and one huge, entered together in the colosseum tournament.',
    },
    visual: { art: 'funk-brothers', tint: 'orange' },
  },
  {
    // They stand up for Lucy in the same room.
    id: 'chinjao-family',
    kind: 'faction',
    revealedAtEpisode: 633,
    revealedAtChapter: 708,
    name: { it: 'Famiglia Chinjao', en: 'Chinjao family' },
    summary: {
      it: 'Una banda arrivata al colosseo dal proprio paese: un vecchio con la testa ammaccata e due giovani.',
      en: 'A gang come to the colosseum from its own country: an old man with a dented head and two young men.',
    },
    visual: { art: 'chinjao-family', tint: 'sand' },
  },
  {
    // Dagama and his king are among the same big names.
    id: 'prodence-kingdom',
    kind: 'faction',
    revealedAtEpisode: 633,
    revealedAtChapter: 704,
    name: { it: 'Regno di Prodence', en: 'Prodence Kingdom' },
    summary: {
      it: 'Un regno il cui re si è iscritto di persona al torneo del colosseo, insieme a un suo gladiatore.',
      en: 'A kingdom whose king has entered the colosseum tournament himself, with a gladiator of his.',
    },
    visual: { art: 'prodence-kingdom', tint: 'ocher' },
  },
  {
    // Luffy walks its streets on the day its king is said to have resigned.
    id: 'dressrosa-kingdom',
    kind: 'faction',
    revealedAtEpisode: 632,
    revealedAtChapter: 702,
    name: { it: 'Regno di Dressrosa', en: 'Kingdom of Dressrosa' },
    summary: {
      it: 'Un regno su un’isola del Nuovo Mondo, dove le persone vivono accanto a giocattoli animati.',
      en: 'An island kingdom of the New World, where people live beside toys that move and talk.',
    },
    visual: { art: 'dressrosa-kingdom', tint: 'yellow' },
  },
  {
    // Cavendish presents himself to Lucy.
    id: 'beautiful-pirates',
    kind: 'faction',
    revealedAtEpisode: 634,
    revealedAtChapter: 704,
    name: { it: 'Pirati Splendidi', en: 'Beautiful Pirates' },
    summary: {
      it: 'La ciurma di Cavendish, detto il principe, che al colosseo vuole vincere il premio del torneo.',
      en: 'The crew of Cavendish, called the prince, who is at the colosseum to win the tournament’s prize.',
    },
    visual: { art: 'beautiful-pirates', tint: 'pink' },
  },
  {
    // Gambia is named as one of its officers.
    id: 'barto-club',
    kind: 'faction',
    revealedAtEpisode: 634,
    revealedAtChapter: 705,
    name: { it: 'Pirati Barto Club', en: 'Barto Club' },
    summary: {
      it: 'Una ciurma di pirati arrivata al colosseo. Uno dei suoi ufficiali affronta un marine sotto copertura e finisce a terra.',
      en: 'A pirate crew come to the colosseum. One of its officers confronts an undercover Marine and is knocked out.',
    },
    visual: { art: 'barto-club', tint: 'green' },
  },
  {
    // The announcer presents its leader in Block C.
    id: 'happo-navy',
    kind: 'faction',
    revealedAtEpisode: 645,
    revealedAtChapter: 715,
    name: { it: 'Naviglio degli Otto Tesori', en: 'Happo Navy' },
    summary: {
      it: 'Una flotta con secoli di combattimenti alle spalle. Il suo tredicesimo capo è sul ring.',
      en: 'A fleet with centuries of fighting behind it. Its thirteenth leader is in the ring.',
    },
    visual: { art: 'happo-navy', tint: 'teal' },
  },
  {
    // The old gladiator takes his helmet off in the dungeon.
    id: 'riku-family',
    kind: 'faction',
    revealedAtEpisode: 658,
    revealedAtChapter: 726,
    name: { it: 'Famiglia Riku', en: 'Riku family' },
    summary: {
      it: 'La famiglia reale che ha governato Dressrosa per secoli, finché Do Flamingo non le ha tolto il trono.',
      en: 'The royal family that ruled Dressrosa for centuries, until Doflamingo took its throne.',
    },
    visual: { art: 'riku-family', tint: 'wine' },
  },
  {
    // Orlumbus is introduced in Block D.
    id: 'yonta-maria-grand-fleet',
    kind: 'faction',
    revealedAtEpisode: 665,
    revealedAtChapter: 733,
    name: { it: 'Grande Flotta Yonta Maria', en: 'Yonta Maria Grand Fleet' },
    summary: {
      it: 'La flotta di Orlumbus, un ammiraglio che combatte nell’ultimo blocco del colosseo.',
      en: 'The fleet of Orlumbus, an admiral who fights in the colosseum’s last block.',
    },
    visual: { art: 'yonta-maria-grand-fleet', tint: 'blue' },
  },
  {
    // Rosinante steals the fruit from their hideout. The chapters name them two
    // chapters later, as they die (unanchored).
    id: 'barrels-pirates',
    kind: 'faction',
    revealedAtEpisode: 704,
    revealedAtChapter: 767,
    unanchored: true,
    name: { it: 'Pirati Barrels', en: 'Barrels Pirates' },
    summary: {
      it: 'Pirati rintanati in una città fantasma, con un frutto del diavolo da vendere.',
      en: 'Pirates holed up in a ghost town, with a Devil Fruit to sell.',
    },
    visual: { art: 'barrels-pirates', tint: 'violet' },
  },
  {
    // They offer themselves to Luffy on Orlumbus's ship.
    id: 'xxx-gym-alliance',
    kind: 'faction',
    revealedAtEpisode: 744,
    revealedAtChapter: 799,
    name: {
      it: 'Alleanza della Palestra di Arti Marziali XXX',
      en: 'XXX Gym Martial Arts Alliance',
    },
    summary: {
      it: 'Quattro combattenti del colosseo che si alleano per seguire Rufy.',
      en: 'Four fighters from the colosseum who band together to follow Luffy.',
    },
    visual: { art: 'xxx-gym-alliance', tint: 'red' },
  },
  {
    // The cover of chapter 896 prints the name; the anime first says it when
    // Road is unmasked, so far apart that the record is unanchored.
    id: 'new-giant-warrior-pirates',
    kind: 'faction',
    revealedAtEpisode: 1159,
    revealedAtChapter: 896,
    unanchored: true,
    name: {
      it: 'Nuovi Pirati Giganti Guerrieri',
      en: 'New Giant Warrior Pirates',
    },
    summary: {
      it: 'Cinque giganti, un tempo mercenari, che riportano in mare il nome di una vecchia ciurma.',
      en: 'Five giants, once mercenaries, who bring an old crew’s name back to sea.',
    },
    visual: { art: 'new-giant-warrior-pirates', tint: 'azure' },
  },
]

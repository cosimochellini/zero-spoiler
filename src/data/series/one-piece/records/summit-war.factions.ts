import type { OnePieceEntity } from './saga'

/**
 * The groups the Summit War saga's characters add (#2014): `./factions`
 * spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-summit-war.md`.
 */
export const SUMMIT_WAR_GROUPS: OnePieceEntity[] = [
  {
    // Law and Bepo are introduced on Sabaody.
    id: 'heart-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati Heart', en: 'Heart Pirates' },
    summary: {
      it: 'La ciurma di Trafalgar Law, un capitano che è anche chirurgo. Ne fa parte Bepo, un orso bianco in tuta da lavoro.',
      en: 'The crew of Trafalgar Law, a captain who is also a surgeon. Bepo, a white bear in a boiler suit, is one of them.',
    },
    visual: { art: 'heart-pirates', tint: 'orange' },
  },
  {
    // Kid and Killer, in the same scene.
    id: 'kid-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati di Kidd', en: 'Kid Pirates' },
    summary: {
      it: 'La ciurma di Eustass Kidd. Vi combatte Killer, che nasconde il volto sotto un elmo.',
      en: 'The crew of Eustass Kid. Killer, who hides his face under a helmet, fights in it.',
    },
    visual: { art: 'kid-pirates', tint: 'red' },
  },
  {
    // Apoo, in the same scene.
    id: 'on-air-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati On-Air', en: 'On Air Pirates' },
    summary: {
      it: 'La ciurma di Scratchmen Apoo, uno dei capitani riuniti a Sabaody.',
      en: 'The crew of Scratchmen Apoo, one of the captains gathered on Sabaody.',
    },
    visual: { art: 'on-air-pirates', tint: 'magenta' },
  },
  {
    // Hawkins, in the same scene.
    id: 'hawkins-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati di Hawkins', en: 'Hawkins Pirates' },
    summary: {
      it: 'La ciurma di Basil Hawkins, uno dei capitani riuniti a Sabaody.',
      en: 'The crew of Basil Hawkins, one of the captains gathered on Sabaody.',
    },
    visual: { art: 'hawkins-pirates', tint: 'lavender' },
  },
  {
    // Drake, in the same scene.
    id: 'drake-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati di Drake', en: 'Drake Pirates' },
    summary: {
      it: 'La ciurma di X Drake, un capitano che prima era un marine.',
      en: 'The crew of X Drake, a captain who used to be a Marine.',
    },
    visual: { art: 'drake-pirates', tint: 'yellow' },
  },
  {
    // Urouge, in the same scene.
    id: 'fallen-monk-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati Monaci Corrotti', en: 'Fallen Monk Pirates' },
    summary: {
      it: 'La ciurma di Urouge, uno dei capitani riuniti a Sabaody.',
      en: 'The crew of Urouge, one of the captains gathered on Sabaody.',
    },
    visual: { art: 'fallen-monk-pirates', tint: 'sand' },
  },
  {
    // Bege, in the same scene.
    id: 'fire-tank-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati Firetank', en: 'Fire Tank Pirates' },
    summary: {
      it: 'La ciurma di Capone Bege, un capitano basso vestito da boss mafioso.',
      en: 'The crew of Capone Bege, a short captain dressed like a mafia boss.',
    },
    visual: { art: 'fire-tank-pirates', tint: 'wine' },
  },
  {
    // Bonney, in the same scene.
    id: 'bonney-pirates',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Pirati di Bonney', en: 'Bonney Pirates' },
    summary: {
      it: 'La ciurma di Jewelry Bonney, l’unica donna fra i capitani riuniti a Sabaody.',
      en: 'The crew of Jewelry Bonney, the only woman among the captains gathered on Sabaody.',
    },
    visual: { art: 'bonney-pirates', tint: 'pink' },
  },
  {
    // Named at 390 / 496. Held to Duval’s own record.
    id: 'rosy-life-riders',
    kind: 'faction',
    revealedAtEpisode: 391,
    revealedAtChapter: 497,
    name: { it: 'Bellavita Riders', en: 'Rosy Life Riders' },
    summary: {
      it: 'La banda di Duval, un tempo chiamata Tobiuo Riders. Cavalcano pesci volanti giganti sul mare intorno a Sabaody.',
      en: 'Duval’s gang, once called the Flying Fish Riders. They ride giant flying fish over the sea around Sabaody.',
    },
    visual: { art: 'rosy-life-riders', tint: 'flamingo' },
  },
  {
    // Hatchan names them at 390 / 496 and tells what they are at 391 / 497.
    // Held to the first of them with a record.
    id: 'world-nobles',
    kind: 'faction',
    nameSaidAt: 390,
    revealedAtEpisode: 394,
    revealedAtChapter: 501,
    name: { it: 'Nobili Mondiali', en: 'World Nobles' },
    summary: {
      it: 'I discendenti dei fondatori del Governo Mondiale, detti anche Draghi Celesti. Se qualcuno fa del male a uno di loro, arriva un ammiraglio.',
      en: 'The descendants of the World Government’s founders, also called Celestial Dragons. If anyone harms one of them, an admiral comes.',
    },
    visual: { art: 'world-nobles', tint: 'ivory' },
  },
  {
    // Named at 408 / 514. Held to the first of them with a record.
    id: 'kuja-tribe',
    kind: 'faction',
    revealedAtEpisode: 409,
    revealedAtChapter: 515,
    name: { it: 'Tribù Kuja', en: 'Kuja tribe' },
    summary: {
      it: 'Le donne di un’isola della Fascia di Bonaccia dove nessun uomo può mettere piede. Sono guerriere e portano con sé serpenti vivi.',
      en: 'The women of an island in the Calm Belt where no man may set foot. They are warriors and carry live snakes.',
    },
    visual: { art: 'kuja-tribe', tint: 'teal' },
  },
  {
    // Sengoku names them from the scaffold.
    id: 'spade-pirates',
    kind: 'faction',
    revealedAtEpisode: 460,
    revealedAtChapter: 551,
    name: { it: 'Pirati di Picche', en: 'Spade Pirates' },
    summary: {
      it: 'La ciurma di cui Portuguese D. Ace era capitano prima di navigare con Barbabianca.',
      en: 'The crew Portgas D. Ace captained before he sailed under Whitebeard.',
    },
    visual: { art: 'spade-pirates', tint: 'orange' },
  },
  {
    // They ride into the plaza of Marineford.
    id: 'maelstrom-spider-pirates',
    kind: 'faction',
    revealedAtEpisode: 481,
    revealedAtChapter: 572,
    name: { it: 'Pirati dell’Aracnovortice', en: 'Maelstrom Spider Pirates' },
    summary: {
      it: 'La ciurma di Squardo, un capitano alleato di Barbabianca. A Marineford lancia nella piazza una nave a pale per coprire la fuga degli altri.',
      en: 'The crew of Squard, a captain allied to Whitebeard. At Marineford it drives a paddle ship into the plaza to cover the others’ escape.',
    },
    visual: { art: 'maelstrom-spider-pirates', tint: 'ivory' },
  },
  {
    // Garp leaves Luffy at their hut.
    id: 'dadan-family',
    kind: 'faction',
    revealedAtEpisode: 493,
    revealedAtChapter: 582,
    name: { it: 'Famiglia Dadan', en: 'Dadan Family' },
    summary: {
      it: 'I briganti di montagna guidati da Curly Dadan. Garp affida loro due bambini da crescere, prima Ace e poi Rufy.',
      en: 'The mountain bandits led by Curly Dadan. Garp leaves them two boys to bring up, Ace first and then Luffy.',
    },
    visual: { art: 'dadan-family', tint: 'ocher' },
  },
  {
    // Named at 494 / 583. Held to Bluejam’s own record.
    id: 'bluejam-pirates',
    kind: 'faction',
    revealedAtEpisode: 495,
    revealedAtChapter: 584,
    name: { it: 'Pirati di Bluejam', en: 'Bluejam Pirates' },
    summary: {
      it: 'La ciurma di Bluejam, un pirata famigerato sull’isola di Rufy. Polchemy era uno dei suoi uomini.',
      en: 'The crew of Bluejam, a notorious pirate on Luffy’s home island. Porchemy was one of his men.',
    },
    visual: { art: 'bluejam-pirates', tint: 'blue' },
  },
]

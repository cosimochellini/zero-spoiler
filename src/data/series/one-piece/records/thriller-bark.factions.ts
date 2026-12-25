import type { OnePieceEntity } from './saga'

/**
 * The groups the Thriller Bark saga's characters add (#2013): `./factions`
 * spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-thriller-bark.md`.
 */
export const THRILLER_BARK_GROUPS: OnePieceEntity[] = [
  {
    // The Risky Brothers say whose crew they are. Held to their own record.
    id: 'rolling-pirates',
    kind: 'faction',
    revealedAtEpisode: 370,
    revealedAtChapter: 476,
    name: { it: 'Pirati Rolling', en: 'Rolling Pirates' },
    summary: {
      it: 'La ciurma di Laura. Moria ha rubato le loro ombre. Fermano Rufy nella foresta di Thriller Bark e gli prestano quelle che hanno catturato.',
      en: 'Lola’s crew. Moria has stolen their shadows. They stop Luffy in the forest of Thriller Bark and lend him the shadows they have caught.',
    },
    visual: { art: 'rolling-pirates', tint: 'magenta' },
  },
  {
    // Lola recognises its chairman. Held to Spoil's own record.
    id: 'thriller-bark-victims-association',
    kind: 'faction',
    revealedAtEpisode: 375,
    revealedAtChapter: 483,
    name: {
      it: 'Associazione vittime del furto d’ombra',
      en: 'Thriller Bark Victims’ Association',
    },
    summary: {
      it: 'Persone a cui Moria aveva rubato l’ombra, a Thriller Bark. Spoil ne è il presidente. Quando le ombre tornano, ringraziano la ciurma di Rufy.',
      en: 'People on Thriller Bark whose shadows Moria had stolen. Spoil is the chairman. When the shadows come back, they thank Luffy’s crew.',
    },
    visual: { art: 'thriller-bark-victims-association', tint: 'sand' },
  },
  {
    // Brook remembers his crew of fifty years ago.
    id: 'rumbar-pirates',
    kind: 'faction',
    revealedAtEpisode: 379,
    revealedAtChapter: 487,
    name: { it: 'Pirati Rumbar', en: 'Rumbar Pirates' },
    summary: {
      it: 'La ciurma di Brook di cinquant’anni fa. Veniva dal West Blue e cantava in ogni occasione. Ha lasciato Lovon ai Promontori Gemelli, con la promessa di tornare.',
      en: 'Brook’s crew of fifty years ago. It came from the West Blue and sang at every chance. It left Laboon at Twin Cape and promised to come back.',
    },
    visual: { art: 'rumbar-pirates', tint: 'green' },
  },
]

import type { OnePieceEntity } from './saga'

/**
 * The groups the East Blue's characters add (#2009), under the saga that names
 * each: `./factions` spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-east-blue.md`.
 */

/** Named in the East Blue. */
export const EAST_BLUE_CREWS: OnePieceEntity[] = [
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
]

import type { SagaFactionPins } from './factionMembers'

/**
 * What the East Blue's characters add to One Piece's factions (#2009), against
 * pins taken from `docs/content-provenance/one-piece-factions-east-blue.md`:
 * their own groups, and their part in the groups filed before.
 */
export const EAST_BLUE_FACTIONS: SagaFactionPins = {
  gates: [['alvida-pirates', 1, 2]],
  members: {
    'alvida-pirates': [
      ['alvida', [1, 47], [2, 98]],
      ['koby', [1, 3], [2, 7]],
    ],
  },
  redrawn: {},
}

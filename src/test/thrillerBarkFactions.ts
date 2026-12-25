import type { SagaFactionPins } from './factionMembers'

/**
 * What the Thriller Bark saga's characters add to One Piece's factions
 * (#2013), against pins taken from
 * `docs/content-provenance/one-piece-factions-thriller-bark.md`: their own
 * groups, and their part in the groups filed before.
 */
export const THRILLER_BARK_FACTIONS: SagaFactionPins = {
  gates: [
    ['rolling-pirates', 370, 476],
    ['thriller-bark-victims-association', 375, 483],
    ['rumbar-pirates', 379, 487],
  ],
  members: {
    'rolling-pirates': [
      ['lola', [370], [476]],
      ['risky-brothers', [370], [476]],
    ],
    'thriller-bark-victims-association': [
      ['lola', [375], [483]],
      ['risky-brothers', [375], [483]],
      ['spoil', [375], [483]],
    ],
    'rumbar-pirates': [
      ['brook', [379, 381], [487, 489]],
      ['laboon', [379, 381], [487, 489]],
      ['yorki', [380, 381], [487, 489]],
    ],
    // Each zombie is told as a member when the shadow leaves it.
    'thriller-bark-pirates': [
      ['hogback', [349], [455]],
      ['tararan', [349, 349], [456, 456]],
      ['kumashi', [360, 360], [465, 465]],
      ['ryuma', [362, 362], [467, 467]],
      ['victoria-cindry', [373, 373], [481, 481]],
      ['oars', [373, 373], [481, 481]],
      ['hildon', [373, 373], [481, 481]],
      ['cerberus-thriller-bark', [373, 373], [481, 481]],
      ['buhichuck', [373, 373], [481, 481]],
      ['john', [373, 373], [481, 481]],
      ['jigoro', [373, 373], [481, 481]],
      ['gyoro-nin-and-bao', [373, 373], [486, 486]],
    ],
  },
  redrawn: {},
}

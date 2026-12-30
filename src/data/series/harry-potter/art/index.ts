import type { Drawings, Redrawings } from '~/data/art/stroke'

import { CHARACTER_DRAWINGS, TURBAN_UNWOUND } from './characters'
import { HOUSE_DRAWINGS } from './houses'
import { HOGWARTS_CASTLE, LOCKED_DOOR, PLACE_DRAWINGS } from './places'

/** Every Harry Potter drawing, by its record's id. */
export const DRAWINGS = {
  ...CHARACTER_DRAWINGS,
  ...HOUSE_DRAWINGS,
  ...PLACE_DRAWINGS,
} satisfies Drawings

/** The id of a drawing filed here. */
export type ArtId = keyof typeof DRAWINGS

/** Later stages of a drawing. */
export const REDRAWINGS: Redrawings = {
  // The first-years see it from the lake.
  'hogwarts': [{ episode: 2, chapter: 6, film: 1, value: HOGWARTS_CASTLE }],
  // Harry and his friends find the door.
  'third-floor-corridor': [
    { episode: 8, chapter: 9, film: 1, untold: 'episode', value: LOCKED_DOOR },
  ],
  // The turban comes off in front of the mirror.
  'quirrell': [
    {
      episode: 8,
      chapter: 17,
      film: 1,
      untold: 'episode',
      value: TURBAN_UNWOUND,
    },
  ],
}

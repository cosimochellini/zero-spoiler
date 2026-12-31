import type { Drawings, Redrawings } from '~/data/art/stroke'

import { CHAMBER_OF_SECRETS_DRAWINGS, DOBBY_SOCK } from './chamber-of-secrets'
import { CHARACTER_DRAWINGS, TURBAN, TURBAN_UNWOUND } from './characters'
import { HOUSE_DRAWINGS } from './houses'
import { HOGWARTS_CASTLE, LOCKED_DOOR, PLACE_DRAWINGS } from './places'

/** Every Harry Potter drawing, by its record's id. */
export const DRAWINGS = {
  ...CHARACTER_DRAWINGS,
  ...HOUSE_DRAWINGS,
  ...PLACE_DRAWINGS,
  ...CHAMBER_OF_SECRETS_DRAWINGS,
} satisfies Drawings

/** The id of a drawing filed here. */
export type ArtId = keyof typeof DRAWINGS

/** Later stages of a drawing. */
export const REDRAWINGS: Redrawings = {
  // Harry tricks his master into freeing him.
  'dobby': [
    { episode: 8, chapter: 35, film: 2, untold: 'episode', value: DOBBY_SOCK },
  ],
  // The first-years see it from the lake.
  'hogwarts': [{ episode: 2, chapter: 6, film: 1, value: HOGWARTS_CASTLE }],
  // Harry and his friends find the door.
  'third-floor-corridor': [
    { episode: 8, chapter: 9, film: 1, untold: 'episode', value: LOCKED_DOOR },
  ],
  // He wears the turban from the first feast, and it comes off in front of the
  // mirror. The first stage is held in chapters alone: the show opens the
  // record and tells the feast in one episode, and the film tells it all.
  'quirrell': [
    { episode: 2, chapter: 7, source: 'chapter', value: TURBAN },
    {
      episode: 8,
      chapter: 17,
      film: 1,
      untold: 'episode',
      value: TURBAN_UNWOUND,
    },
  ],
}

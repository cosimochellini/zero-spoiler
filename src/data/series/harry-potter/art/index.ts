import type { Drawings, Redrawings } from '~/data/art/stroke'
import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { CHAMBER_OF_SECRETS_DRAWINGS, DOBBY_SOCK } from './chamber-of-secrets'
import { CHARACTER_DRAWINGS, TURBAN, TURBAN_UNWOUND } from './characters'
import { HOUSE_DRAWINGS } from './houses'
import { HOGWARTS_CASTLE, LOCKED_DOOR, PLACE_DRAWINGS } from './places'

/**
 * What a person of the second story shows until #2683 draws them: a bust with
 * a blank head and no face, as Game of Thrones' new characters showed. It
 * stands for nobody, so it tells a reader nothing.
 */
const PERSON: Stroke[] = [
  { d: circle(80, 58, 19) },
  { d: 'M72 76 V88 M88 76 V88', role: 'soft' },
  { d: 'M72 88 Q44 92 38 118 L36 150 M88 88 Q116 92 122 118 L124 150' },
  { d: 'M64 90 Q80 104 96 90', role: 'accent' },
  { d: 'M56 112 Q60 130 58 148 M104 112 Q100 130 102 148', role: 'soft' },
  { d: 'M30 150 H130', role: 'ambient' },
  shadow(80, 154, 46),
]

/** The same for a place, until #2683: a signpost with a blank board. */
const PLACE: Stroke[] = [
  { d: 'M76 60 V148 M84 60 V148' },
  { d: 'M40 62 H112 L126 78 L112 94 H40 Z', role: 'accent' },
  { d: 'M74 60 V48 H86 V60', role: 'soft' },
  { d: 'M60 148 Q70 140 80 148 Q92 140 102 148', role: 'soft' },
  { d: 'M50 72 H66 M50 84 H58', role: 'ambient' },
  shadow(80, 154, 40),
]

/** Every Harry Potter drawing, by its record's id. */
export const DRAWINGS = {
  ...CHARACTER_DRAWINGS,
  ...HOUSE_DRAWINGS,
  ...PLACE_DRAWINGS,
  ...CHAMBER_OF_SECRETS_DRAWINGS,
  // #2679: the wizarding world, until #2683 draws it.
  'james-potter': PERSON,
  'lily-potter': PERSON,
  'miranda-goshawk': PERSON,
  'cornelius-fudge': PERSON,
  'madam-malkin': PERSON,
  'bill-weasley': PERSON,
  'charlie-weasley': PERSON,
  'mr-granger': PERSON,
  'mrs-granger': PERSON,
  'mr-mason': PERSON,
  'mrs-mason': PERSON,
  'mafalda-hopkirk': PERSON,
  'molly-weasley': PERSON,
  'arthur-weasley': PERSON,
  'lucius-malfoy': PERSON,
  'celestina-warbeck': PERSON,
  'perkins': PERSON,
  'mortlake': PERSON,
  'mundungus-fletcher': PERSON,
  'mr-borgin': PERSON,
  'hetty-bayliss': PERSON,
  'angus-fleet': PERSON,
  'ogden': PERSON,
  'gladys-gudgeon': PERSON,
  'veronica-smethley': PERSON,
  'madam-nettles': PERSON,
  'warlock-prod': PERSON,
  'the-burrow': PLACE,
  'flourish-and-blotts': PLACE,
  'quality-quidditch-supplies': PLACE,
  'knockturn-alley': PLACE,
  'borgin-and-burkes': PLACE,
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

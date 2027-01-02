import type { Drawings, Redrawings } from '~/data/art/stroke'

import {
  AZKABAN_CREATURE_DRAWINGS,
  AZKABAN_CREATURE_STAGES,
} from './azkaban-creatures'
import {
  AZKABAN_HOGWARTS_DRAWINGS,
  AZKABAN_HOGWARTS_STAGES,
} from './azkaban-hogwarts'
import {
  AZKABAN_WORLD_DRAWINGS,
  AZKABAN_WORLD_STAGES,
} from './azkaban-wizarding-world'
import { CHAMBER_OF_SECRETS_DRAWINGS } from './chamber-of-secrets'
import { CHARACTER_DRAWINGS, TURBAN, TURBAN_UNWOUND } from './characters'
import {
  CARVED_SNAKES,
  CHAMBER,
  CREATURE_DRAWINGS,
  MEMORY,
  PHOENIX,
  SLAIN_SNAKE,
} from './creatures'
import {
  GOBLET_HOGWARTS_DRAWINGS,
  GOBLET_HOGWARTS_STAGES,
} from './goblet-hogwarts'
import { GOBLET_LAST_DRAWINGS, GOBLET_LAST_STAGES } from './goblet-last'
import {
  GOBLET_MINISTRY_DRAWINGS,
  GOBLET_MINISTRY_STAGES,
} from './goblet-ministry'
import {
  GOBLET_TOURNAMENT_DRAWINGS,
  GOBLET_TOURNAMENT_STAGES,
} from './goblet-tournament'
import {
  GOBLET_WORLD_CUP_DRAWINGS,
  GOBLET_WORLD_CUP_STAGES,
} from './goblet-world-cup'
import { HALF_BLOOD_PRINCE_DRAWINGS } from './half-blood-prince'
import { HOGWARTS_PLACE_DRAWINGS, OPEN_PIPE } from './hogwarts-places'
import {
  GRYFFINDOR_SWORD,
  SLYTHERIN_STATUE,
  STAFF_DRAWINGS,
} from './hogwarts-staff'
import { HOUSE_DRAWINGS } from './houses'
import {
  PHOENIX_HOGWARTS_DRAWINGS,
  PHOENIX_HOGWARTS_STAGES,
} from './phoenix-hogwarts'
import { PHOENIX_LAST_DRAWINGS, PHOENIX_LAST_STAGES } from './phoenix-last'
import {
  PHOENIX_MINISTRY_DRAWINGS,
  PHOENIX_MINISTRY_STAGES,
} from './phoenix-ministry'
import { PHOENIX_ORDER_DRAWINGS, PHOENIX_ORDER_STAGES } from './phoenix-order'
import {
  PHOENIX_PORTRAITS_DRAWINGS,
  PHOENIX_PORTRAITS_STAGES,
} from './phoenix-portraits'
import { HOGWARTS_CASTLE, LOCKED_DOOR, PLACE_DRAWINGS } from './places'
import { STUDENT_DRAWINGS } from './students'
import { WIZARDING_WORLD_DRAWINGS } from './wizarding-world'

/** Every Harry Potter drawing, by its record's id. */
export const DRAWINGS = {
  ...CHARACTER_DRAWINGS,
  ...HOUSE_DRAWINGS,
  ...PLACE_DRAWINGS,
  ...STAFF_DRAWINGS,
  ...HOGWARTS_PLACE_DRAWINGS,
  ...CHAMBER_OF_SECRETS_DRAWINGS,
  ...WIZARDING_WORLD_DRAWINGS,
  ...STUDENT_DRAWINGS,
  ...CREATURE_DRAWINGS,
  ...HALF_BLOOD_PRINCE_DRAWINGS,
  ...PHOENIX_ORDER_DRAWINGS,
  ...PHOENIX_PORTRAITS_DRAWINGS,
  ...PHOENIX_MINISTRY_DRAWINGS,
  ...PHOENIX_HOGWARTS_DRAWINGS,
  ...PHOENIX_LAST_DRAWINGS,
  ...GOBLET_WORLD_CUP_DRAWINGS,
  ...GOBLET_MINISTRY_DRAWINGS,
  ...GOBLET_HOGWARTS_DRAWINGS,
  ...GOBLET_TOURNAMENT_DRAWINGS,
  ...GOBLET_LAST_DRAWINGS,
  ...AZKABAN_WORLD_DRAWINGS,
  ...AZKABAN_HOGWARTS_DRAWINGS,
  ...AZKABAN_CREATURE_DRAWINGS,
} satisfies Drawings

/** The id of a drawing filed here. */
export type ArtId = keyof typeof DRAWINGS

/** Later stages of a drawing. */
export const REDRAWINGS: Redrawings = {
  ...AZKABAN_WORLD_STAGES,
  ...GOBLET_WORLD_CUP_STAGES,
  ...GOBLET_MINISTRY_STAGES,
  ...GOBLET_HOGWARTS_STAGES,
  ...GOBLET_TOURNAMENT_STAGES,
  ...AZKABAN_HOGWARTS_STAGES,
  ...AZKABAN_CREATURE_STAGES,
  ...GOBLET_LAST_STAGES,
  ...PHOENIX_ORDER_STAGES,
  ...PHOENIX_PORTRAITS_STAGES,
  ...PHOENIX_MINISTRY_STAGES,
  ...PHOENIX_HOGWARTS_STAGES,
  ...PHOENIX_LAST_STAGES,
  // He comes to Harry in the Chamber.
  'fawkes': [
    { episode: 8, chapter: 34, film: 2, untold: 'episode', value: PHOENIX },
  ],
  // He steps out of the diary and says who he is.
  'tom-riddle': [
    { episode: 8, chapter: 34, film: 2, untold: 'episode', value: MEMORY },
  ],
  // Harry kills it.
  'chamber-monster': [
    { episode: 8, chapter: 34, film: 2, untold: 'episode', value: SLAIN_SNAKE },
  ],
  // Harry finds the way in, then the Chamber itself. A film reader gets both
  // at once, so the first is held in chapters alone.
  'chamber-of-secrets': [
    { episode: 8, chapter: 33, source: 'chapter', value: CARVED_SNAKES },
    { episode: 8, chapter: 34, film: 2, untold: 'episode', value: CHAMBER },
  ],
  // Harry reads the name on the sword.
  'godric-gryffindor': [
    {
      episode: 8,
      chapter: 35,
      film: 2,
      untold: 'episode',
      value: GRYFFINDOR_SWORD,
    },
  ],
  // Harry finds his statue.
  'salazar-slytherin': [
    {
      episode: 8,
      chapter: 34,
      film: 2,
      untold: 'episode',
      value: SLYTHERIN_STATUE,
    },
  ],
  // One of the sinks moves.
  'moaning-myrtles-bathroom': [
    { episode: 8, chapter: 33, film: 2, untold: 'episode', value: OPEN_PIPE },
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

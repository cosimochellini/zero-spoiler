import type { Drawings, Redrawings } from '~/data/art/stroke'
import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { CHAMBER_OF_SECRETS_DRAWINGS, DOBBY_SOCK } from './chamber-of-secrets'
import { CHARACTER_DRAWINGS, TURBAN, TURBAN_UNWOUND } from './characters'
import { HOUSE_DRAWINGS } from './houses'
import { HOGWARTS_CASTLE, LOCKED_DOOR, PLACE_DRAWINGS } from './places'

/**
 * What a person of the second story shows until its group is drawn (#2683
 * to #2686): a bust with a blank head and no face, as Game of Thrones' new
 * characters showed. It stands for nobody, so it tells a reader nothing.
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

/** The same for a creature: a collar with a blank tag, whatever it is. */
const CREATURE: Stroke[] = [
  { d: 'M38 62 Q80 28 122 62 Q132 92 96 98 M64 98 Q28 92 38 62' },
  { d: 'M48 66 Q80 42 112 66 Q118 84 94 88 M66 88 Q42 84 48 66', role: 'soft' },
  { d: circle(80, 98, 7) },
  { d: circle(80, 126, 21), role: 'accent' },
  { d: 'M68 122 Q72 113 80 112', role: 'ambient' },
  shadow(80, 154, 34),
]

/** The same for a place: a signpost with a blank board. */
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
  // #2680: the staff, the ghosts and the school, until #2684 draws them.
  'madam-pomfrey': PERSON,
  'madam-hooch': PERSON,
  'nearly-headless-nick': PERSON,
  'bloody-baron': PERSON,
  'fat-friar': PERSON,
  'sorting-hat': PERSON,
  'professor-sprout': PERSON,
  'fat-lady': PERSON,
  'patrick-delaney-podmore': PERSON,
  'wailing-widow': PERSON,
  'moaning-myrtle': PERSON,
  'professor-binns': PERSON,
  'godric-gryffindor': PERSON,
  'helga-hufflepuff': PERSON,
  'rowena-ravenclaw': PERSON,
  'salazar-slytherin': PERSON,
  'madam-pince': PERSON,
  'professor-sinistra': PERSON,
  'professor-dippet': PERSON,
  'gryffindor-common-room': PLACE,
  'hagrids-hut': PLACE,
  'hospital-wing': PLACE,
  'trophy-room': PLACE,
  'dungeons': PLACE,
  'quidditch-pitch': PLACE,
  'hogwarts-library': PLACE,
  'whomping-willow': PLACE,
  'snapes-office': PLACE,
  'greenhouse-three': PLACE,
  'filchs-office': PLACE,
  'second-floor-corridor': PLACE,
  'lockharts-office': PLACE,
  'moaning-myrtles-bathroom': PLACE,
  'headmasters-office': PLACE,
  'slytherin-common-room': PLACE,
  'staff-room': PLACE,
  'mcgonagalls-office': PLACE,
  // #2681: the students, until #2685 draws them.
  'lee-jordan': PERSON,
  'seamus-finnigan': PERSON,
  'lavender-brown': PERSON,
  'hannah-abbott': PERSON,
  'susan-bones': PERSON,
  'justin-finch-fletchley': PERSON,
  'terry-boot': PERSON,
  'millicent-bulstrode': PERSON,
  'oliver-wood': PERSON,
  'parvati-patil': PERSON,
  'pansy-parkinson': PERSON,
  'dean-thomas': PERSON,
  'angelina-johnson': PERSON,
  'alicia-spinnet': PERSON,
  'katie-bell': PERSON,
  'marcus-flint': PERSON,
  'adrian-pucey': PERSON,
  'bletchley': PERSON,
  'colin-creevey': PERSON,
  'ernie-macmillan': PERSON,
  'miss-fawcett': PERSON,
  'olive-hornby': PERSON,
  'penelope-clearwater': PERSON,
  // #2682: the creatures and the last chapters, until #2686 draws them.
  'scabbers': CREATURE,
  'mrs-norris': CREATURE,
  'fang': CREATURE,
  'hedwig': CREATURE,
  'errol': CREATURE,
  'fawkes': CREATURE,
  'tom-riddle': PERSON,
  'tom-riddles-father': PERSON,
  'marvolo': PERSON,
  'aragog': CREATURE,
  'mosag': CREATURE,
  'chamber-monster': CREATURE,
  'chamber-of-secrets': PLACE,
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

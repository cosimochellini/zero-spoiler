import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * What a person of the fourth story shows until #2788 to #2792 draw them: a
 * bust with a blank head and no face. It stands for nobody, so it tells
 * nothing.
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

/** The same for a place: a signpost with a blank board. */
const PLACE: Stroke[] = [
  { d: 'M76 60 V148 M84 60 V148' },
  { d: 'M40 62 H112 L126 78 L112 94 H40 Z', role: 'accent' },
  { d: 'M74 60 V48 H86 V60', role: 'soft' },
  { d: 'M60 148 Q70 140 80 148 Q92 140 102 148', role: 'soft' },
  { d: 'M50 72 H66 M50 84 H58', role: 'ambient' },
  shadow(80, 154, 40),
]

/** The same for a creature: an empty hook on a stable door. */
const CREATURE: Stroke[] = [
  { d: 'M44 40 H116 V150 H44 Z' },
  { d: 'M44 92 H116' },
  { d: `${circle(80, 70, 4)} M80 74 Q80 84 88 84`, role: 'accent' },
  { d: 'M62 92 V150 M80 92 V150 M98 92 V150', role: 'soft' },
  { d: 'M30 150 H130', role: 'ambient' },
  shadow(80, 156, 46),
]

/** The fourth story's drawings, placeholders until the issues above. */
export const GOBLET_OF_FIRE_DRAWINGS = {
  'the-goblet-of-fire': PLACE,
  'viktor-krum': PERSON,
  'stoatshead-hill': PLACE,
  'world-cup-campsite': PLACE,
  'world-cup-stadium': PLACE,
  'mr-roberts': PERSON,
  'mr-payne': PERSON,
  'kevin': PERSON,
  'archie': PERSON,
  'mrs-finnigan': PERSON,
  'roddy-pontner': PERSON,
  'agatha-timms': PERSON,
  'narcissa-malfoy': PERSON,
  'veela': CREATURE,
  'leprechauns': CREATURE,
  'dimitrov': PERSON,
  'ivanova': PERSON,
  'levski': PERSON,
  'zograf': PERSON,
  'vulchanov': PERSON,
  'volkov': PERSON,
  'connolly': PERSON,
  'ryan': PERSON,
  'troy': PERSON,
  'mullet': PERSON,
  'moran': PERSON,
  'quigley': PERSON,
  'aidan-lynch': PERSON,
  'hassan-mostafa': PERSON,
  'mrs-roberts': PERSON,
  'joey-jenkins': PERSON,
  'ministry-of-magic': PLACE,
  'bertha-jorkins': PERSON,
  'barty-crouch': PERSON,
  'ludo-bagman': PERSON,
  'otto-bagman': PERSON,
  'amos-diggory': PERSON,
  'basil': PERSON,
  'cuthbert-mockridge': PERSON,
  'gilbert-wimple': PERSON,
  'arnold-peasegood': PERSON,
  'bode': PERSON,
  'croaker': PERSON,
  'ali-bashir': PERSON,
  'bulgarian-minister': PERSON,
  'rita-skeeter': PERSON,
  'boris-the-bewildered': PERSON,
  'bozo': PERSON,
  'aberforth-dumbledore': PERSON,
  'mrs-fudge': PERSON,
  'ministry-courtroom': PLACE,
  'bodrod-the-bearded': PERSON,
  'urg-the-unclean': PERSON,
  'alastor-moody': PERSON,
  'igor-karkaroff': PERSON,
  'fleur-delacour': PERSON,
} satisfies Record<string, Stroke[]>

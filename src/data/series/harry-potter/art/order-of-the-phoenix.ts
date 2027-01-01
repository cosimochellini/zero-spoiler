import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * What a person of the fifth story shows until #2819 to #2823 draw them: a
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

/** The fifth story's drawings, placeholders until the issues above. */
export const ORDER_OF_THE_PHOENIX_DRAWINGS = {
  'the-order-of-the-phoenix': PLACE,
  'nymphadora-tonks': PERSON,
  'kingsley-shacklebolt': PERSON,
  'little-whinging': PLACE,
  'piers-polkiss': PERSON,
  'mrs-polkiss': PERSON,
  'mr-tibbles': CREATURE,
  'gordon': PERSON,
  'malcolm': PERSON,
  'dennis': PERSON,
  'bungy': CREATURE,
  'mary-dorkins': PERSON,
  'mark-evans': PERSON,
  'mr-prentice': PERSON,
  'hermes': CREATURE,
  'dedalus-diggle': PERSON,
  'elphias-doge': PERSON,
  'emmeline-vance': PERSON,
  'sturgis-podmore': PERSON,
  'hestia-jones': PERSON,
  'grimmauld-place': PLACE,
  'will': PERSON,
  'warty-harris': PERSON,
  'marlene-mckinnon': PERSON,
  'alice-longbottom': PERSON,
  'benjy-fenwick': PERSON,
  'edgar-bones': PERSON,
  'caradoc-dearborn': PERSON,
  'gideon-prewett': PERSON,
  'fabian-prewett': PERSON,
  'dorcas-meadowes': PERSON,
  'kreacher': PERSON,
  'mrs-black': PERSON,
  'andromeda-tonks': PERSON,
  'ted-tonks': PERSON,
  'phineas-nigellus': PERSON,
  'regulus-black': PERSON,
  'alphard-black': PERSON,
  'araminta-meliflua': PERSON,
  'elladora-black': PERSON,
  'everard': PERSON,
  'dilys-derwent': PERSON,
  'elfrida-cragg': PERSON,
  'urquhart-rackharrow': PERSON,
  'fortescue-headmaster': PERSON,
  'dolores-umbridge': PERSON,
  'luna-lovegood': PERSON,
} satisfies Record<string, Stroke[]>

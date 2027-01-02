import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * What a person of the sixth story shows until #2860 to #2863 draw them: a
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

/** The sixth story's drawings, placeholders until the issues above. */
export const HALF_BLOOD_PRINCE_DRAWINGS = {
  'the-half-blood-prince': PLACE,
  'herbert-chorley': PERSON,
  'prime-ministers-office': PLACE,
  'budleigh-babberton': PLACE,
  'dirk-cresswell': PERSON,
  'barnabas-cuffe': PERSON,
  'ambrosius-flume': PERSON,
  'ciceron-harkiss': PERSON,
  'weasleys-wizard-wheezes': PLACE,
  'arkie-philpott': PERSON,
  'verity': PERSON,
  'damocles': PERSON,
  'tiberius': PERSON,
  'bertie-higgs': PERSON,
  'proudfoot': PERSON,
  'savage': PERSON,
  'libatius-borage': PERSON,
  'hector-dagworth-granger': PERSON,
  'abraxas-malfoy': PERSON,
  'humphrey-belcher': PERSON,
  'auntie-muriel': PERSON,
  'gawain-robards': PERSON,
  'wilkie-twycross': PERSON,
  'octavius-pepper': PERSON,
  'odo': PERSON,
  'rosalind-antigone-bungs': PERSON,
  'rupert-brookstanton': PERSON,
  'horace-slughorn': PERSON,
  'gwenog-jones': PERSON,
  'blaise-zabini': PERSON,
  'romilda-vane': PERSON,
  'cormac-mclaggen': PERSON,
  'marcus-belby': PERSON,
  'demelza-robins': PERSON,
  'jimmy-peakes': PERSON,
  'ritchie-coote': PERSON,
  'melinda-bobbin': PERSON,
  'slughorns-office': PLACE,
  'leanne': PERSON,
  'vaisey': PERSON,
  'urquhart': PERSON,
  'harper': PERSON,
  'eldred-worple': PERSON,
  'sanguini': PERSON,
  'fergus': PERSON,
  'galatea-merrythought': PERSON,
  'cadwallader': PERSON,
  'montgomery-sisters': PERSON,
  'bertram-aubrey': PERSON,
  'merope-gaunt': PERSON,
  'fenrir-greyback': PERSON,
} satisfies Record<string, Stroke[]>

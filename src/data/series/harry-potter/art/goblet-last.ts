import { moved, type Redrawings } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { AZKABAN_CREATURE_STAGES } from './azkaban-creatures'

/**
 * The Riddle House and its village, the names of the old trials and the
 * graveyard, from the fourth story (#2792), as the Harry Potter Wiki gives the
 * books' descriptions. Where the books give a person no looks, the comment says
 * what is ours. No frame of a film or of the show was viewed. A chapter is the
 * site's: book 4 starts at 58.
 */
export const GOBLET_LAST_DRAWINGS = {
  // An old man and the walking stick, in tint, that his stiff leg needs:
  // chapter 58. The tufts of hair and the muffler are ours.
  'frank-bryce': [
    { d: 'M40 72Q34 28 70 25Q108 28 102 72' },
    {
      d: 'M39 58L27 63L33 71L24 81L36 84L34 92L43 95M103 58L115 63L109 71L118 81L106 84L108 92L99 95',
    },
    { d: 'M43 95L49 115L62 127H80L93 115L99 95' },
    { d: 'M46 72L52 66L66 73M96 72L90 66L76 73M71 74L63 95Q69 101 77 97' },
    {
      d: 'M52 44Q70 37 90 44M56 53Q70 47 86 53M49 87L58 91M93 87L84 91M56 105L62 113M86 105L80 113',
      role: 'soft',
    },
    { d: 'M52 119Q42 127 46 137Q71 150 97 137Q101 127 91 119' },
    { d: 'M60 143L54 174L72 174L76 145M62 166L60 174' },
    { d: 'M46 133L20 146L8 174M97 133L112 139' },
    {
      d: 'M136 188V112Q136 92 120 92Q105 92 104 108H112Q113 100 120 100Q128 100 128 112V128M128 160V188H136',
      role: 'accent',
    },
    {
      d: 'M141 130Q126 126 122 131Q119 136 124 138Q118 141 122 146Q118 150 123 153Q121 159 128 160Q138 161 142 156',
    },
    {
      d: 'M112 139L122 146M123 158L106 170V174M124 138H133M122 146H133M123 153H132',
    },
    { d: 'M28 168l8 -14M88 166l7 -12', role: 'ambient' },
    shadow(80, 190, 50),
  ],
  // A woman of the village with a tale to tell at the pub: chapter 58. The
  // headscarf, in tint, and the small glass are ours.
  'dot': [
    {
      d: 'M44 104Q30 78 38 50Q48 18 80 16Q112 18 122 50Q130 78 116 104L84 130L80 126L76 130Z',
      role: 'accent',
    },
    {
      d: 'M52 92Q46 66 56 54Q80 40 104 54Q114 66 108 92Q102 112 80 118Q58 112 52 92',
    },
    { d: 'M53 64Q58 76 68 66Q74 74 82 64Q90 72 96 62Q102 68 107 62' },
    { d: 'M58 79Q66 73 73 78M88 78Q95 73 103 79M80 78L76 92Q81 97 86 93' },
    { d: 'M58 93L67 96M103 93L94 96', role: 'soft' },
    { d: 'M76 130L58 142L66 152L80 134L94 152L102 142L84 130' },
    { d: 'M56 138L26 148L12 174M104 138L116 142' },
    { d: 'M80 146V174M52 46Q62 30 78 28M108 46Q100 34 90 30', role: 'soft' },
    { d: 'M122 108H146L142 128Q134 134 126 128ZM134 132V140M124 116H144' },
    {
      d: 'M124 140H142Q148 142 144 147Q148 150 143 154Q145 160 138 161H124Q116 156 118 146Z',
    },
    { d: 'M122 161L120 174M138 161L142 174M130 147H144M130 154H143' },
    { d: 'M30 168l7 -12M44 168l7 -12', role: 'ambient' },
    shadow(80, 188, 48),
  ],
  // The huge snake in her coils, the pattern down her back in tint: chapter
  // 58.
  'nagini': [
    {
      d: 'M76 42Q72 24 92 18Q112 14 130 26L146 38Q150 46 140 50L118 56Q108 58 102 54',
    },
    { d: 'M146 42L120 46M116 28L126 32M140 50V53' },
    { d: 'M146 44L156 50L154 56M156 50L160 50' },
    {
      d: 'M76 42Q78 62 96 78Q108 92 100 104M102 54Q106 66 120 80Q132 96 124 112',
    },
    {
      d: 'M100 104Q60 94 34 108Q12 122 28 136Q50 150 90 148Q138 146 146 128Q148 116 124 110',
    },
    { d: 'M58 118Q78 112 100 118Q112 124 100 129Q78 134 58 129Q46 124 58 118' },
    { d: 'M24 133Q2 146 14 162Q34 180 84 180Q138 180 152 160Q158 146 144 134' },
    { d: 'M14 162Q-2 174 8 184Q12 176 24 172' },
    {
      d: 'M84 34L92 26L100 34L92 42ZM90 56L98 52L104 62L96 68ZM106 80L114 78L118 90L110 94ZM34 120L44 112L54 114L42 124ZM38 138L50 132L60 142L48 146ZM78 148L90 138L102 147M112 145L122 134L134 138M28 160L40 152L52 164L40 172ZM66 170L80 160L94 170L80 179ZM108 169L120 158L132 164L122 176Z',
      role: 'accent',
    },
    {
      d: 'M62 104l-6 7M78 102l-5 8M140 150l-6 8M146 146l-3 5',
      role: 'ambient',
    },
    shadow(82, 192, 66),
  ],
  // A rich man with his chin up: the Riddles were snobs, chapter 58. The
  // whiskers and the cravat, in tint, are ours.
  'mr-riddle': [
    {
      d: 'M46 72Q32 40 54 24Q78 10 102 20Q120 32 115 56L107 42Q84 48 68 36L58 50L54 72Z',
    },
    { d: 'M62 102L74 120L90 122L106 108L112 84L115 56' },
    { d: 'M46 69Q36 66 37 78Q40 90 50 87' },
    { d: 'M54 72L62 77L66 95L78 105L73 117L60 103L50 87L48 72Z' },
    { d: 'M70 62L84 57M96 57L109 60M92 62L103 82L90 87' },
    { d: 'M110 92L102 97M56 78L62 94M58 30Q76 20 98 27', role: 'soft' },
    { d: 'M66 112L62 130M94 120L98 130' },
    { d: 'M60 122L48 138L70 150L80 138L94 150L112 138L100 122' },
    {
      d: 'M70 150L80 138L94 150L98 172L83 184L66 172ZM80 138L83 184',
      role: 'accent',
    },
    { d: 'M48 138L20 148L8 182M112 138L138 148L150 182' },
    { d: 'M44 142L38 158L58 182M116 142L122 158L106 182' },
    { d: 'M20 174l8 -14M76 158l6 -8M130 162l7 13', role: 'ambient' },
    shadow(80, 194, 52),
  ],
  // The lady of the big house under a wide hat: chapter 58. The hat, its band
  // and plume, and the pearls, in tint, are ours.
  'mrs-riddle': [
    { d: 'M8 66Q20 38 64 44Q118 50 152 30Q150 62 98 68Q40 72 8 66Z' },
    { d: 'M44 42Q42 14 74 14Q108 14 110 44M45 34Q78 42 109 34' },
    {
      d: 'M106 36Q124 6 148 8Q156 18 138 24Q146 28 130 34Q120 40 108 42M110 36L138 14',
    },
    { d: 'M50 70Q46 98 60 114L76 124L92 116Q106 98 104 68' },
    {
      d: 'M48 70Q34 78 38 92Q44 102 53 98M106 68Q120 74 118 88Q114 100 103 96',
    },
    {
      d: 'M58 82L71 79M84 79L97 80M78 80L74 98L82 100M64 103L70 108M92 102L87 108',
    },
    { d: 'M66 120V134M88 119V134' },
    {
      d: `${circle(58, 138, 4.5)} ${circle(67, 145, 4.5)} ${circle(78, 148, 4.5)} ${circle(89, 145, 4.5)} ${circle(97, 138, 4.5)}`,
      role: 'accent',
    },
    { d: 'M52 132L26 144L14 176M102 132L128 144L140 176' },
    { d: 'M40 139L52 162L78 174L104 162L115 139M78 174V178' },
    {
      d: 'M44 82Q42 90 48 94M112 80Q114 88 108 92M28 60Q48 56 66 58',
      role: 'soft',
    },
    { d: 'M26 168l8 -14M122 160l6 12', role: 'ambient' },
    shadow(78, 190, 48),
  ],
  // The empty manor, tiles gone from its roof and boards, in tint, over its
  // windows: chapter 58.
  'riddle-house': [
    { d: 'M14 150V78H146V150M6 78L24 42H60M100 42H136L154 78' },
    { d: 'M50 78V46L80 16L110 46V78M44 52L80 16L116 52' },
    { d: 'M28 42V22H40V42M120 42V26H132V42M26 22H42M118 26H134' },
    { d: 'M70 150V122Q80 110 90 122V150M64 150V154H96V150M86 136V138' },
    {
      d: 'M22 90H42V110H22ZM118 90H138V110H118ZM22 122H42V142H22ZM118 122H138V142H118ZM70 58H90V82H70ZM56 92H74V108H56ZM86 92H104V108H86Z',
      role: 'soft',
    },
    {
      d: 'M18 94L46 98M18 107L46 102M114 98L142 94M114 103L142 107M18 127L46 131M18 138L46 134M114 131L142 127M114 135L142 139M66 64L94 68M66 77L94 72M52 97L78 103M82 103L108 97',
      role: 'accent',
    },
    {
      d: 'M30 54H42V60H34V66H26M122 52L130 60L124 68L134 70M70 36L78 42L88 36',
    },
    { d: 'M50 70H60M100 70H110M46 66H52', role: 'soft' },
    {
      d: 'M0 152Q30 148 64 154M96 154Q130 148 160 152M4 152L8 138L12 152M50 152L54 140L60 153M102 153L108 141L112 152M148 151L152 136L156 151',
    },
    { d: 'M14 166Q46 158 72 168M88 164Q118 160 148 170', role: 'ambient' },
    { d: 'M112 72l8 -12M138 74l6 -8M14 74l6 -10', role: 'ambient' },
    shadow(80, 184, 64),
  ],
  // The village and its church below the hill, and on the hill the manor, in
  // tint: chapter 58.
  'little-hangleton': [
    { d: 'M0 112Q30 104 56 84Q78 60 104 58H150L160 62' },
    {
      d: 'M100 58V34L108 24H116L124 12L132 24H140L148 34V58M100 34H148M108 42V48M118 42V48M130 42V48M140 42V48M124 50V58',
      role: 'accent',
    },
    { d: 'M26 146V92H46V146M22 92L36 50L50 92ZM36 50V38M31 43H41' },
    { d: 'M46 146H78V118L62 104L46 118M78 146V118' },
    { d: 'M36 104V112M56 126V134M68 126V134', role: 'soft' },
    {
      d: 'M88 158V130L104 114L120 130V158ZM82 136L104 114L126 136M112 120V110H118V126',
    },
    { d: 'M100 158V144H108V158M94 136H98M110 136H114' },
    { d: 'M126 148V138L140 124L154 138V162H126M136 162V150H144V162' },
    { d: 'M2 168V146L14 132L24 144M2 152H18V168' },
    { d: 'M150 62Q132 74 142 88Q150 100 128 108Q112 112 104 114' },
    { d: 'M0 178Q40 168 70 176Q110 184 160 172' },
    {
      d: 'M62 96l8 -10M76 84l8 -10M90 74l7 -9M112 76l8 -8M150 110l6 -8',
      role: 'ambient',
    },
    shadow(80, 190, 62),
  ],
  // The village pub and its hanging sign: chapter 58. The book does not say
  // how it looks, so the front is ours, and so is the man hung by one foot on
  // the sign, in tint.
  'the-hanged-man': [
    { d: 'M8 78L26 40H98L112 78Z' },
    { d: 'M14 78V160H104V78M8 86H14M104 86H110' },
    { d: 'M34 40V22H48V40M31 22H51' },
    { d: 'M48 160V118Q59 106 70 118V160M66 138V141M44 160V165H74V160' },
    {
      d: 'M20 104H40V130H20ZM30 104V130M20 117H40M78 104H98V130H78ZM88 104V130M78 117H98',
    },
    { d: 'M104 54H150M104 66L118 54M120 54V64M144 54V64' },
    { d: 'M108 64H156V122H108Z' },
    {
      d: `M132 64V98M132 84L122 78L132 74M132 90L120 98L132 101L144 98L132 90M132 98V104 ${circle(132, 110, 5.5)}`,
      role: 'accent',
    },
    {
      d: 'M22 60H46M58 60H92M30 50H64M76 50H96M18 70H66M78 70H100',
      role: 'soft',
    },
    { d: 'M20 138H40M78 138H98M22 138V144H38V138M80 138V144H96V138' },
    {
      d: 'M116 160V138Q130 132 144 138V160Q130 166 116 160M116 145Q130 151 144 145M116 154Q130 160 144 154',
    },
    { d: 'M24 126l6 -8M82 126l6 -8M88 156l8 -12', role: 'ambient' },
    shadow(80, 182, 64),
  ],
  // The tall stone of the Riddles, in tint, among the leaning ones, and the
  // house on its hill: chapter 58. The yew is the books', the cross
  // is ours.
  'little-hangleton-graveyard': [
    { d: 'M0 74Q20 52 50 52M106 66Q112 70 116 76' },
    {
      d: 'M26 53V38L32 30H50L56 38V52M26 38H56M34 30V24H38V30M34 44V47M46 44V47',
    },
    {
      d: 'M52 152V72Q54 54 78 50Q102 54 104 72V152ZM44 152H112V162H44Z',
      role: 'accent',
    },
    {
      d: 'M102 64L112 72V152M60 76Q62 62 78 58Q94 62 96 76M78 74V104M68 84H88',
    },
    { d: 'M12 158L6 116Q8 102 22 102Q34 102 38 112L44 154M6 116L2 120L6 158' },
    { d: 'M118 166L124 128Q128 116 140 118Q152 122 150 134L144 170Z' },
    {
      d: 'M138 117V96M126 98Q112 92 120 78Q114 64 126 56Q128 38 138 26Q148 38 150 56Q162 64 156 78Q162 92 148 98Q138 102 126 98',
    },
    { d: 'M130 78L138 88L146 76M132 58L138 66L144 56', role: 'soft' },
    {
      d: 'M26 176V166Q34 156 42 166V178M66 180V172Q74 164 82 172V182',
      role: 'soft',
    },
    {
      d: 'M46 168L50 176M98 176L102 168L106 178M10 172L14 164L18 174M112 180L116 172L120 180',
    },
    {
      d: 'M105 92l6 -8M105 112l6 -8M105 132l6 -8M16 124l8 -10M18 138l8 -10M132 142l6 -10',
      role: 'ambient',
    },
    shadow(80, 192, 66),
  ],
  // The neighbour with her album of photographs, in tint, and a crutch for the
  // leg she breaks: chapter 2. The waved hair, the glasses and the shawl are
  // ours.
  'mrs-figg': [
    {
      d: 'M48 66Q34 66 36 52Q32 38 46 34Q50 18 66 20Q80 10 92 20Q108 18 112 34Q126 40 120 54Q122 66 110 66Q108 50 94 48Q80 56 66 46Q52 50 48 66Z',
    },
    { d: 'M49 66Q46 92 62 104Q79 113 96 104Q112 92 109 66' },
    {
      d: `${circle(66, 72, 9)} ${circle(92, 72, 9)} M75 71Q79 68 83 71M57 71L49 68M101 71L109 68`,
    },
    { d: 'M79 78L75 90Q80 94 85 90' },
    {
      d: 'M52 84L59 87M106 84L99 87M68 98L72 102M90 98L86 102M58 32Q66 26 72 34M84 32Q92 26 100 34',
      role: 'soft',
    },
    { d: 'M68 108L66 116M90 108L92 116' },
    { d: 'M66 114L79 128L92 114M66 114L36 126L20 146L14 180M92 114L118 124' },
    {
      d: 'M78 136Q56 126 30 134V176Q56 168 78 178Q100 168 122 176V134Q100 126 78 136ZM78 136V178',
      role: 'accent',
    },
    {
      d: 'M38 140L52 138V151L38 153ZM57 146L71 148V163L57 161ZM85 142L99 139V153L85 156ZM103 150L116 151V165L103 164Z',
    },
    { d: 'M28 148Q20 150 24 156Q18 160 24 164Q22 170 30 170' },
    {
      d: 'M122 112Q138 104 154 110L153 118Q138 113 124 120ZM130 118L137 190M148 116L143 190M133 144H146',
    },
    { d: 'M20 172l6 -12M44 126l10 -6', role: 'ambient' },
    shadow(80, 194, 52),
  ],
  // A boy with straw-coloured hair, in tint, over a freckled face, in the
  // chained chair of his trial: chapters 84 and 87.
  'mr-crouchs-son': [
    {
      d: 'M44 96L36 74Q30 42 54 28L50 18L66 22Q92 12 110 28Q130 42 124 72L116 96L110 70L104 100L94 68L86 90L78 64L70 100L60 70L54 98Z',
      role: 'accent',
    },
    { d: 'M45 96L51 110L68 126H88L106 110L114 96' },
    { d: 'M81 92L77 102L85 104' },
    {
      d: dots([
        [58, 104],
        [63, 108],
        [69, 106],
        [90, 106],
        [95, 109],
        [100, 105],
      ]),
    },
    { d: 'M68 126V138M88 126V138M70 114L74 118M90 114L86 118' },
    { d: 'M68 136L42 142L30 158M88 136L114 142L126 158M68 136L78 148L88 136' },
    {
      d: 'M20 180V72Q20 60 28 58M136 180V72Q136 60 128 58M28 180V84M128 180V84',
    },
    {
      d: `${ellipse(35, 162, 7, 4)} ${ellipse(48, 165, 7, 4)} ${ellipse(61, 167, 7, 4)} ${ellipse(74, 168, 7, 4)} ${ellipse(87, 168, 7, 4)} ${ellipse(100, 167, 7, 4)} ${ellipse(113, 165, 7, 4)} ${ellipse(124, 162, 6, 4)}`,
    },
    {
      d: 'M50 44Q44 56 48 72M70 32Q60 44 64 60M88 30Q96 42 92 56M108 40Q116 54 112 66',
      role: 'soft',
    },
    { d: 'M46 154V146M110 154V146M46 174V180M110 174V180', role: 'soft' },
    {
      d: 'M21 100l6 -8M21 124l6 -8M21 148l6 -8M129 100l6 -8M129 124l6 -8M129 148l6 -8',
      role: 'ambient',
    },
    shadow(78, 192, 58),
  ],
  // A frail, wispy witch with a handkerchief, in tint, for the son she visits
  // in prison: chapters 84 and 87.
  'mrs-crouch': [
    { d: 'M54 88Q44 58 62 44Q80 34 98 46Q112 60 104 88' },
    { d: 'M66 43Q62 26 78 24Q94 26 92 42M72 34Q78 30 86 34' },
    {
      d: 'M54 74Q40 78 44 92Q34 100 42 112M105 74Q118 80 112 94Q122 102 114 114M58 52Q44 48 38 56M100 50Q112 46 118 54',
    },
    { d: 'M56 74Q66 70 80 54Q92 70 103 74' },
    { d: 'M55 88Q58 108 70 116L80 121L86 118M103 88V92' },
    { d: 'M63 84L73 80M87 80L97 84M80 84L77 97L83 98' },
    { d: 'M62 96L66 102M74 156L66 178', role: 'soft' },
    { d: 'M73 119V132M84 120V130' },
    { d: 'M73 131L54 138Q38 146 32 178M114 132Q126 148 130 178' },
    { d: 'M70 133L62 142L76 150L88 146M76 150V178' },
    {
      d: 'M94 122Q84 112 92 103Q96 92 105 96Q116 94 117 104Q120 114 108 122M94 142Q88 152 84 166Q90 170 95 165Q100 172 106 166Q111 168 115 163Q112 152 107 142M98 118L97 111M103 118L105 107M98 146L97 153',
      role: 'accent',
    },
    {
      d: 'M94 122Q87 124 90 129Q86 133 91 136Q89 141 95 142H107Q114 134 108 122ZM90 129H99M91 136H99M112 138L122 178',
    },
    { d: 'M40 172l6 -12M114 160l5 10', role: 'ambient' },
    shadow(80, 190, 44),
  ],
  // A hooded Death Eater who would not be taken alive, his wand up: chapters
  // 84 and 87. The plain mask, in tint, is ours.
  'evan-rosier': [
    { d: 'M70 8Q36 30 32 78Q30 104 42 126M70 8Q108 28 110 78Q112 104 98 126' },
    { d: 'M70 26Q48 42 45 78Q44 104 54 122M70 26Q94 42 97 78Q98 104 88 122' },
    {
      d: 'M71 46Q50 50 50 76Q52 106 71 120Q90 106 92 76Q92 50 71 46ZM57 78L67 81M85 78L75 81',
      role: 'accent',
    },
    { d: 'M71 82V98M60 104L64 110M82 104L78 110', role: 'soft' },
    { d: 'M42 126Q54 142 71 144Q88 142 98 126' },
    { d: 'M42 126L16 142L6 180M98 126L112 134L120 146' },
    { d: 'M71 144V180M50 138L40 180M90 138L98 180' },
    {
      d: 'M126 122Q118 124 120 130Q116 133 120 138Q117 142 123 146L138 142Q142 134 136 124Z',
    },
    { d: 'M123 146L114 180M138 142L148 180M120 130L130 128M120 138L131 135' },
    { d: 'M125 122L146 24L150 25L134 122' },
    { d: 'M138 14L134 6M150 12L154 4M158 24H164', role: 'soft' },
    {
      d: 'M37 96l7 -12M37 110l8 -14M99 108l8 -14M100 92l8 -14M18 172l8 -14',
      role: 'ambient',
    },
    shadow(76, 192, 52),
  ],
  // One of the Slytherins Snape went around with at school, from behind, the
  // stripes of the house scarf in tint: chapter 84. The story gives no looks;
  // the scarf is ours.
  'wilkes': [
    {
      d: 'M50 94L42 78L46 50Q54 22 82 20Q112 22 116 52L118 80L108 94L102 84L94 96L84 86L76 96L66 86L58 96Z',
    },
    { d: 'M44 64Q34 62 36 74Q38 84 46 84M117 64Q126 62 124 74Q122 84 115 84' },
    {
      d: 'M82 20Q76 34 62 42M82 20Q90 34 104 40M82 32V60M62 54L58 74M102 54L106 74',
      role: 'soft',
    },
    { d: 'M52 96Q40 104 46 118Q80 134 114 118Q120 104 108 96' },
    { d: 'M88 125L84 178L106 180L110 120M88 180V186M95 180V187M102 180V187' },
    {
      d: 'M54 99L56 121M66 99L68 125M96 99L96 123M87 142L108 143M86 152L107 153M85 164L106 165',
      role: 'accent',
    },
    { d: 'M46 114L20 128L8 180M114 114L140 128L152 180' },
    { d: 'M50 120Q54 148 80 158M110 124Q114 130 112 138' },
    {
      d: 'M32 138Q38 158 34 180M128 138Q122 158 126 180M60 160L58 180',
      role: 'soft',
    },
    {
      d: 'M14 172l8 -14M20 176l8 -14M136 158l8 14M66 112l6 -6',
      role: 'ambient',
    },
    shadow(80, 192, 58),
  ],
  // A wizard who talked himself out of Azkaban, looking away over a collar, in
  // tint: chapter 84. His looks are ours.
  'avery': [
    {
      d: 'M104 34Q86 14 58 24Q36 36 40 68L48 84L56 78L54 62L66 66L70 48Q90 50 104 34Z',
    },
    { d: 'M104 34L108 56L122 78L110 82L109 98M54 72Q46 66 46 78Q50 88 58 84' },
    { d: 'M90 60L107 57M76 92L84 100' },
    { d: 'M48 40Q66 26 90 34M46 52Q54 40 68 40', role: 'soft' },
    {
      d: 'M44 86L30 78L24 126L66 158L112 126L120 92L104 100L82 120L58 110Z',
      role: 'accent',
    },
    { d: 'M58 110L66 158M82 120L66 158' },
    { d: 'M24 126L10 140L2 180M112 126L134 138L144 180' },
    { d: 'M66 158V180M78 152L92 180M54 150L44 180' },
    { d: circle(76, 170, 3) },
    { d: 'M34 92L31 118M112 102L106 120', role: 'soft' },
    {
      d: 'M36 120l8 -16M44 126l8 -16M10 174l8 -14M124 158l6 14',
      role: 'ambient',
    },
    shadow(74, 192, 52),
  ],
  // Thick dark hair, in tint, and the bars of Azkaban behind her: chapter 84.
  // Her looks are ahead of the record, from chapter 87.
  'mrs-lestrange': [
    {
      d: 'M78 26Q52 16 40 44Q28 62 32 92Q20 116 30 140Q22 150 14 152Q34 160 48 146Q56 128 50 108Q46 86 56 66Q72 56 78 26Q86 56 104 66Q114 86 108 108Q104 128 112 146Q126 160 146 152Q138 150 130 140Q140 116 128 92Q132 62 118 44Q104 16 78 26Z',
      role: 'accent',
    },
    { d: 'M54 72Q48 96 62 112L72 124H88L98 112Q110 96 106 72' },
    { d: 'M57 82L62 76L75 78M103 82L98 76L85 78M80 80L77 97L84 99' },
    { d: 'M60 98L68 108M100 98L92 108', role: 'soft' },
    { d: 'M72 124L70 140M88 124L90 140' },
    { d: 'M70 138L50 146M90 138L110 146M70 138L80 164L90 138M80 164V180' },
    { d: 'M40 156L28 180M120 156L132 180' },
    {
      d: 'M44 52Q36 74 42 96Q32 118 40 138M116 52Q124 74 118 96Q128 118 120 138M60 40Q54 50 52 62M100 40Q106 50 108 62',
      role: 'soft',
    },
    { d: 'M12 8V144M148 8V144M34 8V42M126 8V42M58 8V18M102 8V18M4 8H156' },
    { d: 'M12 160V180M148 160V180' },
    {
      d: 'M44 176l8 -16M108 160l7 16M34 104l4 -8M122 104l4 -8',
      role: 'ambient',
    },
    shadow(80, 192, 56),
  ],
  // A thickset man behind the bars of Azkaban, the one cuff in tint: chapter
  // 84. His looks are ahead of the record, from chapter 87. The cuff is ours.
  'mr-lestrange': [
    {
      d: 'M44 62Q38 28 62 28L74 22H92Q122 28 116 62L106 52L98 58L82 50L64 58L54 52Z',
    },
    { d: 'M44 62L46 96L58 116H102L114 96L116 62' },
    { d: 'M54 72L72 75M88 75L106 72M80 76L73 94H87' },
    {
      d: 'M54 100L62 110M106 100L98 110M62 116L66 122H94L98 116',
      role: 'soft',
    },
    { d: 'M52 110L48 128M108 110L112 128' },
    { d: 'M48 126L16 136L4 180M112 126L126 130' },
    { d: 'M48 126L80 150L112 126M80 150V180' },
    {
      d: 'M26 6V132M26 142V186M54 6V28M54 134V186M106 6V28M106 132V186M134 6V104M134 142V186M10 6H150M10 186H150',
    },
    {
      d: 'M126 108Q120 110 122 116Q118 120 122 124Q119 130 124 133L124 138H146Q150 124 146 112Q140 104 126 108ZM122 116H136M122 124H136M124 132H136',
    },
    { d: 'M122 140H148V152H122ZM148 146H154', role: 'accent' },
    { d: 'M124 152L114 180M148 152L154 180' },
    {
      d: 'M54 40l6 -6M66 42l8 -10M80 40l8 -10M94 42l8 -10M104 46l6 -8M14 172l8 -14',
      role: 'ambient',
    },
    shadow(80, 194, 60),
  ],
  // The first man Karkaroff names, for the people he tortured, with his wand
  // levelled and its flash in tint: chapter 87. The tall hat, the beard
  // and the flash are ours.
  'antonin-dolohov': [
    { d: 'M30 50L22 12Q56 0 90 12L82 50Q56 42 30 50ZM22 12Q56 22 90 12' },
    {
      d: 'M30 50V80M82 50V80M30 56Q20 54 21 66Q23 76 30 75M82 56Q92 54 91 66Q89 76 82 75',
    },
    { d: 'M30 80L40 76L56 82L72 76L82 80' },
    { d: 'M30 80L36 104L48 116L56 138L64 116L76 104L82 80' },
    { d: 'M36 58L50 63M76 58L62 63M57 60L51 74H61' },
    { d: 'M44 88L50 108M56 90V124M68 88L62 108', role: 'soft' },
    { d: 'M36 102L10 116L2 182M76 102L98 106L118 104V124L94 130L90 182' },
    { d: 'M48 130L44 182M66 128L72 182' },
    {
      d: 'M118 103H124Q132 100 134 106Q138 110 134 114Q137 120 130 123Q124 127 118 125M134 114H126',
    },
    { d: 'M133 105L150 84L153 87L136 109' },
    { d: 'M152 76L144 62L153 58L142 42L154 36L146 16', role: 'accent' },
    { d: 'M138 72L130 66M136 54L126 50M138 32L128 26', role: 'soft' },
    {
      d: 'M30 42l10 -18M42 38l9 -16M70 38l9 -16M8 174l8 -16M14 180l8 -16M100 124l8 -12',
      role: 'ambient',
    },
    shadow(66, 194, 56),
  ],
  // A name given to the court, and nothing of his looks: chapter 87. The wide
  // hat, its band in tint, the long moustache and the cloak are ours.
  'travers': [
    { d: 'M44 50L50 20Q66 8 80 16Q98 8 110 22L117 51' },
    { d: 'M47 35Q80 46 113 36L117 51Q80 60 44 50Z', role: 'accent' },
    { d: 'M44 46Q22 46 8 62Q40 80 80 80Q120 80 152 62Q138 46 116 46' },
    { d: 'M50 78L52 100L66 120H94L108 100L110 78' },
    { d: 'M80 82L75 97Q80 101 86 97' },
    {
      d: 'M80 103Q66 98 60 110L54 134Q66 126 70 114L80 108L90 114Q94 126 106 134L100 110Q94 98 80 103Z',
    },
    { d: 'M58 86L64 92M102 86L96 92M80 20V30M62 24L60 32', role: 'soft' },
    { d: 'M50 122L34 134L60 160L80 146L100 160L126 134L110 122' },
    { d: 'M34 134L18 146L10 182M126 134L142 146L150 182' },
    { d: 'M80 146V182M60 160L56 182M100 160L104 182' },
    {
      d: 'M96 30l6 -9M104 32l5 -7M34 70l8 -8M46 73l8 -9M18 174l8 -14M134 160l7 14',
      role: 'ambient',
    },
    shadow(80, 194, 56),
  ],
  // A hooded wizard and the wand he ruled people with, by the Imperius Curse:
  // chapter 87. His looks and the rings from the wand, in tint, are ours.
  'mulciber': [
    { d: 'M26 126Q12 92 26 54Q36 16 84 12Q74 22 84 32Q100 42 98 62' },
    { d: 'M84 32Q62 40 58 68Q56 92 66 112' },
    { d: 'M92 44Q100 54 98 66L110 80L99 84L98 96L86 104L68 98' },
    {
      d: 'M78 64L96 61M74 84L82 90M34 62Q40 42 56 30M30 88Q32 106 38 118',
      role: 'soft',
    },
    { d: 'M26 126Q44 138 66 112Q74 118 80 128' },
    { d: 'M26 126L8 146L2 184M80 128L104 140L110 148' },
    { d: 'M52 130L46 184M66 124L76 184' },
    {
      d: 'M110 134Q104 136 106 141Q102 145 107 149Q105 155 112 158L124 152Q128 142 122 134Z',
    },
    { d: 'M112 158L92 184M124 152L120 184M106 141H116M107 149H117' },
    { d: 'M112 134L130 84L134 86L120 134' },
    {
      d: `${ellipse(137, 70, 8, 5)} ${ellipse(139, 54, 12, 7)} ${ellipse(141, 34, 17, 9)}`,
      role: 'accent',
    },
    {
      d: 'M62 84l12 -18M64 98l8 -12M66 64l14 -18M10 176l8 -14M60 172l8 -14',
      role: 'ambient',
    },
    shadow(70, 194, 52),
  ],
  // A spy inside the Ministry: a cloak drawn up over half his face and a roll
  // of papers, in tint, under it, chapter 87. The book gives no looks, so the
  // neat hair, the cloak and the papers are ours.
  'augustus-rookwood': [
    { d: 'M44 64L42 36Q50 18 76 18L112 24Q120 36 114 64L106 46L62 42L52 48Z' },
    { d: 'M44 62L46 84M114 62L112 78' },
    { d: 'M54 62L70 65M88 65L104 62M80 64L76 78' },
    { d: 'M44 60Q34 58 36 70Q38 80 45 78M114 60Q124 58 122 70Q120 78 113 77' },
    { d: 'M62 42Q74 30 104 30M54 36Q62 26 76 24', role: 'soft' },
    { d: 'M26 92Q62 78 92 84L132 72L142 92L118 112Q84 128 40 124Z' },
    { d: 'M44 98Q74 92 98 98M54 110Q82 108 108 102', role: 'soft' },
    {
      d: 'M132 72Q128 62 136 60Q142 54 147 60Q155 62 152 70Q156 78 148 82L142 90M138 62L142 72M147 62L148 73',
    },
    { d: 'M26 92L14 124L6 182M142 92Q150 132 150 182' },
    { d: 'M40 124L32 182M118 112L128 182M60 126L58 146M58 166L56 182' },
    {
      d: `M50 148L102 132L108 148L56 165Z ${ellipse(53, 156.5, 5, 9)} M78 139L84 156`,
      role: 'accent',
    },
    { d: 'M108 148L100 182M76 160L78 182' },
    {
      d: 'M14 174l8 -16M20 178l8 -16M134 172l7 -14M136 120l6 -12',
      role: 'ambient',
    },
    shadow(80, 194, 58),
  ],
  // An Auror with his hat off, the clasp of his cloak in tint: chapter 87. The
  // story gives no looks, so they are ours.
  'frank-longbottom': [
    {
      d: 'M36 66Q26 50 38 38Q38 22 56 24Q68 10 84 20Q104 18 106 36Q116 48 106 66L100 48Q82 52 72 40Q60 52 44 50Z',
    },
    { d: 'M38 64Q36 92 52 106Q70 118 90 106Q106 92 104 64' },
    { d: 'M48 66L62 63M80 63L94 66M71 65L66 82Q71 86 77 83' },
    { d: 'M37 70Q28 68 29 80Q32 88 39 86M105 70Q114 68 113 80Q110 88 103 86' },
    {
      d: 'M52 90L60 96M90 90L82 96M50 34Q58 28 66 32M82 28Q92 28 96 36',
      role: 'soft',
    },
    { d: 'M58 110V120M84 110V120' },
    { d: 'M58 118L36 122L60 138M84 118L106 122L82 138' },
    { d: `${circle(71, 138, 10)} ${circle(71, 138, 4.5)}`, role: 'accent' },
    { d: 'M36 122L14 134L4 182M106 122L118 126M64 146L46 182M76 147L84 166' },
    { d: 'M102 160L112 126L106 106L122 112L136 126L144 160' },
    {
      d: 'M102 158Q84 160 82 168Q100 182 124 182Q148 182 158 168Q156 160 144 158Q124 168 102 158Z',
    },
    {
      d: 'M104 150Q124 158 142 150M112 126L124 130M106 106L114 117M28 142L24 182',
      role: 'soft',
    },
    {
      d: 'M126 128l7 9M132 126l5 7M10 174l8 -14M58 176l6 -12',
      role: 'ambient',
    },
    shadow(80, 194, 60),
  ],
  // A man as big as his son is, in the circle of Death Eaters, hooded and
  // masked: chapter 90. The folded arms and the shape of the mask, in tint, are
  // ours.
  'mr-crabbe': [
    { d: 'M52 88Q44 54 60 42Q80 32 100 42Q116 54 108 88Q80 106 52 88Z' },
    { d: 'M58 84Q53 60 65 52Q80 45 95 52Q107 60 102 84' },
    {
      d: 'M63 59Q80 53 97 59L99 77L90 91H70L61 77ZM66 69L76 72M94 69L84 72',
      role: 'accent',
    },
    { d: 'M53 74Q34 72 16 82Q2 94 2 124L10 156L8 184' },
    { d: 'M107 74Q126 72 144 82Q158 94 158 124L150 156L152 184' },
    { d: 'M80 98V128M62 94L56 126M98 94L104 126' },
    {
      d: 'M28 122Q20 140 30 154L112 144Q124 140 120 132Q116 126 106 128L50 134',
    },
    { d: 'M132 122Q140 142 130 158L58 166Q46 166 46 153' },
    { d: 'M44 166L42 184M80 164V184M116 160L118 184' },
    {
      d: 'M80 72V80M14 98Q24 92 32 102M146 98Q136 92 128 102M108 134H116M96 146L98 160',
      role: 'soft',
    },
    {
      d: 'M8 134l10 -16M12 144l8 -13M142 138l9 -15M144 148l8 -13M14 180l8 -14M136 180l8 -14',
      role: 'ambient',
    },
    shadow(80, 194, 74),
  ],
  // A large man with his hood down and his mask, in tint, in his hand: chapter
  // 90. The cropped hair and the heavy jaw are ours.
  'mr-goyle': [
    {
      d: 'M50 54Q48 26 76 24Q104 24 106 52L98 46L92 50L84 44L76 50L68 44L60 50Z',
    },
    { d: 'M50 54L46 84L50 106L66 116H92L108 106L112 84L106 52' },
    { d: 'M54 64L74 68M84 68L104 62M78 68Q68 86 76 90Q84 92 90 88' },
    { d: 'M50 62Q40 60 42 74Q44 82 47 82M107 60Q118 58 116 72Q114 80 111 80' },
    { d: 'M60 98L68 104M100 96L92 104M52 90L56 96', role: 'soft' },
    { d: 'M47 92Q24 98 34 116Q54 134 80 132Q112 130 124 114Q128 98 111 92' },
    { d: 'M44 108Q60 122 80 122Q104 120 114 106', role: 'soft' },
    { d: 'M34 112Q10 118 2 184M126 110Q150 118 158 184' },
    {
      d: 'M98 148V138Q78 130 56 138L54 158Q60 176 76 183Q84 180 90 175M62 152L72 155M89 151L82 154M77 156V166',
      role: 'accent',
    },
    {
      d: 'M108 147Q94 145 91 150Q89 155 94 157Q88 160 91 165Q88 169 93 172Q94 178 104 178L112 174Q116 158 108 147ZM94 157H103M91 165H103M93 172H102',
    },
    { d: 'M112 150L124 142M108 177L116 184' },
    {
      d: 'M30 136Q40 156 36 184M52 136L46 184M138 134Q130 154 134 184',
      role: 'soft',
    },
    {
      d: 'M10 174l8 -14M16 180l9 -16M142 172l7 -12M146 180l7 -12',
      role: 'ambient',
    },
    shadow(80, 194, 66),
  ],
  // A stooped man bowing low in front of his master, the hood in tint: chapter
  // 90. His bare face is ours.
  'mr-nott': [
    {
      d: 'M70 46Q92 34 114 50Q136 66 138 98Q126 104 118 98Q110 84 92 84Q76 72 70 46Z',
      role: 'accent',
    },
    { d: 'M124 99L130 112L140 120L126 122L127 130L116 134L104 124L96 108' },
    { d: 'M112 112L124 110M110 122L116 126' },
    { d: 'M70 46Q36 52 26 90Q16 132 10 182H98V164' },
    { d: 'M92 84L90 106L96 108M90 106Q100 124 98 144' },
    { d: 'M64 86Q50 122 62 148Q68 158 78 160L108 164L110 148L84 142' },
    {
      d: 'M110 149Q122 146 128 152L134 158Q132 164 126 162Q120 168 108 163M116 156H126',
    },
    {
      d: 'M44 82Q34 130 32 180M76 164Q72 172 74 182M54 152Q48 166 50 182',
      role: 'soft',
    },
    { d: 'M94 54Q112 62 122 84', role: 'soft' },
    { d: 'M98 182H112Q114 174 98 172' },
    {
      d: 'M18 172l10 -18M22 150l10 -18M28 126l8 -16M60 172l8 -14',
      role: 'ambient',
    },
    shadow(74, 192, 64),
  ],
} satisfies Record<string, Stroke[]>

/** His own face, older than the boy's: hair, lines and neck. */
const CROUCH_JUNIOR: Stroke[] = [
  {
    d: 'M44 74Q30 60 38 44Q36 26 58 26L56 16Q66 22 72 18Q94 10 104 26Q124 28 120 48Q128 62 114 74L108 54L96 60L90 46L76 62L66 48L54 60Z',
  },
  { d: 'M44 72L48 98L64 118H94L110 98L114 72' },
]

/**
 * The man who came out from under Moody's face: fair hair, a lined face, and
 * the magical eye he wore, in tint, rolled out in front of him with its strap.
 * Chapter 92, film 4.
 */
const MOODYS_IMPOSTOR: Stroke[] = [
  ...CROUCH_JUNIOR,
  { d: 'M54 70L72 74M86 74L104 70M80 76L74 94L83 96' },
  {
    d: 'M56 84L66 88M58 92L66 94M102 84L92 88M100 92L92 94M64 102L70 110M94 102L88 110',
    role: 'soft',
  },
  { d: 'M66 118V128M92 118V128' },
  { d: 'M66 126L36 136L26 148M92 126L122 136L134 148' },
  { d: 'M66 126L58 138M92 126L102 138' },
  {
    d: `${circle(80, 164, 20)} ${circle(80, 164, 10)} ${circle(80, 164, 3.5)}`,
    role: 'accent',
  },
  {
    d: 'M60 160Q14 156 16 168Q18 180 62 174M100 160Q146 156 144 168Q142 180 98 174',
  },
  { d: 'M60 168Q36 168 24 164M100 168Q124 168 136 164', role: 'soft' },
  { d: 'M50 44Q48 34 58 34M84 28Q92 30 94 38M108 38L112 50', role: 'soft' },
  { d: 'M86 180l9 -9M30 174l6 -5M122 174l6 -5', role: 'ambient' },
  shadow(80, 194, 54),
]

/**
 * The same man after the Dementor: the hair, and no face under it, a breath
 * going out of him in tint. Chapter 93, told in the book alone.
 */
const SOUL_TAKEN: Stroke[] = [
  ...CROUCH_JUNIOR,
  { d: 'M66 118V130M92 118V130' },
  { d: 'M66 128L34 146L22 182M92 128L124 146L136 182' },
  { d: 'M66 128L79 152L92 128M79 152V182' },
  {
    d: 'M79 92Q96 84 110 90Q128 98 138 84Q146 70 134 64Q124 62 126 72Q130 78 138 72M138 84Q154 66 146 40Q142 26 150 12',
    role: 'accent',
  },
  { d: 'M116 102Q134 108 148 92M152 56Q160 44 156 30', role: 'soft' },
  {
    d: 'M46 150L42 182M112 150L116 182M50 44Q48 34 58 34M84 28Q92 30 94 38',
    role: 'soft',
  },
  {
    d: 'M54 92l8 -12M58 104l14 -20M68 110l12 -16M28 174l6 -12',
    role: 'ambient',
  },
  shadow(80, 194, 52),
]

/**
 * Behind the bars with her son's looks, which she keeps to the end, and her
 * handkerchief on the ledge, in tint. Chapter 92, told in the book alone. The
 * handkerchief there is ours.
 */
const IN_HER_SONS_PLACE: Stroke[] = [
  { d: 'M14 148V60Q20 10 80 8Q140 10 146 60V148' },
  { d: 'M26 148V64Q32 22 80 20Q128 22 134 64V148' },
  ...moved(CROUCH_JUNIOR, 'translate(18.8 24) scale(0.78)'),
  { d: 'M62 82L74 85M87 85L99 82M81 86L77 99L84 101' },
  {
    d: 'M70 116V122L54 130L48 148M92 116V122L108 130L114 148M70 122L81 134L92 122',
  },
  { d: 'M36 148V38M51 148V28M80 40V20M109 148V28M124 148V38' },
  { d: 'M6 148H154V162H6Z' },
  {
    d: 'M56 148H104L98 158L92 160L88 170L84 172L80 182L76 172L72 170L68 160L62 158Z',
    role: 'accent',
  },
  { d: 'M70 152L76 164M90 152L84 164M64 94L70 97M98 94L92 97', role: 'soft' },
  {
    d: 'M14 84L26 86M16 110H26M14 130H26M146 84L134 86M134 110H146M134 130H146M36 24L44 34M124 24L116 34',
  },
  {
    d: 'M6 162V186M154 162V186M30 162V174M128 162V174M6 174H64M96 174H154',
    role: 'soft',
  },
  {
    d: 'M28 140l7 -12M28 120l7 -12M125 140l7 -12M125 120l7 -12',
    role: 'ambient',
  },
  shadow(80, 194, 64),
]

/**
 * He throws himself at his master's feet, hooded like the rest, his mask in
 * tint on the grass. Chapter 90. The mask on the grass is ours.
 */
const AVERY_KNEELING: Stroke[] = [
  { d: 'M90 100Q66 72 40 84Q14 98 10 134Q8 156 4 172H70' },
  {
    d: 'M90 100Q112 94 124 112Q134 128 128 146Q116 152 106 144Q96 128 82 126Q80 112 90 100Z',
  },
  { d: 'M82 126Q70 142 74 156L100 160' },
  { d: 'M106 144Q100 150 104 158Q114 164 120 158L126 147' },
  { d: 'M100 160L122 166Q134 164 138 168L146 170Q148 174 140 175H96L70 172' },
  {
    d: 'M44 94Q28 110 26 134Q24 156 20 172M60 102Q48 118 48 140Q48 158 44 172',
    role: 'soft',
  },
  { d: 'M70 172Q58 160 62 142', role: 'soft' },
  { d: 'M98 108Q112 110 118 128', role: 'soft' },
  {
    d: 'M118 182Q116 172 128 178Q146 178 158 184Q156 196 138 197Q122 196 118 182ZM129 185L136 187M150 187L144 189',
    role: 'accent',
  },
  { d: 'M20 184L24 176L28 185M50 186L54 177L58 186M84 187L88 179L92 188' },
  {
    d: 'M12 164l8 -16M16 142l8 -16M32 160l8 -14M52 158l7 -12',
    role: 'ambient',
  },
  { d: 'M4 190Q56 196 104 192', dashed: true, role: 'ambient' },
]

/**
 * A short, balding man with a pointed nose, and the silver hand, in tint, he
 * is given for the one he cut off: chapter 90, film 4.
 */
const SILVER_HAND = moved(
  [
    { d: 'M18 86Q12 52 38 42Q54 36 70 44Q84 54 83 78' },
    { d: 'M15 68L4 74L12 80L3 90L14 92L11 104L24 99' },
    { d: 'M22 98Q26 116 40 124L52 128L66 122Q78 114 82 96' },
    { d: 'M28 83L42 80M57 80L70 82M50 82L53 101L44 104L39 100' },
    {
      d: 'M36 52Q48 46 62 52M27 106L35 112M74 106L67 113M25 94L33 96',
      role: 'soft',
    },
    { d: 'M40 124L38 138M66 122L68 138' },
    { d: 'M38 136L14 146L4 182M68 136L88 146' },
    { d: 'M38 136L52 154L68 136M52 154V182' },
    {
      d: 'M103 130Q95 116 97 102L88 93Q84 85 91 85Q96 86 102 92L99 50Q99 43 105 43Q111 43 111 50L114 74L117 38Q117 31 123 31Q129 32 129 39L128 74L135 44Q137 38 142 39Q148 41 147 48L141 80L147 64Q150 58 154 60Q158 63 156 69L147 104Q145 120 139 130Z',
      role: 'accent',
    },
    { d: 'M98 130H142L145 144H95Z' },
    { d: 'M95 144L84 182M145 144L151 182' },
    {
      d: 'M105 54V66M123 44V58M140 52L137 64M106 104Q114 98 132 104M112 116Q118 106 120 96',
      role: 'soft',
    },
    { d: 'M134 26L138 16M151 38L158 30M104 32L98 22', role: 'soft' },
    { d: 'M14 174l8 -14M98 172l8 -16M130 122l8 -14', role: 'ambient' },
    shadow(78, 194, 54),
  ],
  'translate(160 0) scale(-1 1)',
)

/**
 * His grave, and his hat from the first drawing laid on the stone, its band in
 * tint: chapter 89, film 4. The hat on the stone and
 * the cross are ours.
 */
const RIDDLE_GRAVE: Stroke[] = [
  { d: 'M40 156V76Q42 64 54 62H102Q114 64 116 76V156' },
  { d: 'M116 72L126 80V156M102 62L112 66' },
  {
    d: 'M50 92V84Q52 74 62 72H94Q104 74 106 84V92M78 88V116M68 98H88',
    role: 'soft',
  },
  { d: 'M30 156H134V170H30Z' },
  {
    d: 'M46 56Q78 70 110 56Q118 50 110 46Q102 46 99 48Q102 20 88 20Q78 28 70 20Q54 20 57 48Q54 46 46 46Q38 50 46 56',
  },
  { d: 'M57 48Q78 59 99 48M56 39Q78 50 100 39', role: 'accent' },
  {
    d: 'M64 30l6 -5M118 100l6 -8M118 120l6 -8M118 140l6 -8M96 126l10 -14M96 142l10 -14',
    role: 'ambient',
  },
  {
    d: 'M6 178L12 160L16 178M18 180L23 168L27 180M138 180L142 166L146 180M148 178L154 158L158 178',
  },
  {
    d: 'M44 156Q58 148 52 132Q50 122 56 112M55 146Q66 148 68 138Q58 136 55 146M52 132Q42 130 42 120Q52 120 52 132M54 122Q64 124 66 114Q56 112 54 122',
  },
  { d: 'M42 178Q80 172 118 178', role: 'soft' },
  shadow(80, 190, 62),
]

/** Their later stages, and those of earlier people this story changes. */
export const GOBLET_LAST_STAGES: Redrawings = {
  // The potion wears off and he tells it all; then the Dementor comes, which
  // the film leaves out.
  'mr-crouchs-son': [
    {
      episode: 8,
      chapter: 92,
      film: 4,
      untold: 'episode',
      value: MOODYS_IMPOSTOR,
    },
    { episode: 8, chapter: 93, source: 'chapter', value: SOUL_TAKEN },
  ],
  // Her son tells how he got out.
  'mrs-crouch': [
    { episode: 8, chapter: 92, source: 'chapter', value: IN_HER_SONS_PLACE },
  ],
  // He comes when he is called.
  'avery': [
    { episode: 8, chapter: 90, source: 'chapter', value: AVERY_KNEELING },
  ],
  // His new hand, after the stage of the third story.
  'peter-pettigrew': [
    ...(AZKABAN_CREATURE_STAGES['peter-pettigrew'] ?? []),
    { episode: 8, chapter: 90, film: 4, untold: 'episode', value: SILVER_HAND },
  ],
  // Harry is tied to his headstone.
  'tom-riddles-father': [
    {
      episode: 8,
      chapter: 89,
      film: 4,
      untold: 'episode',
      value: RIDDLE_GRAVE,
    },
  ],
}

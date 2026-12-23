import { describe, expect, it } from 'vitest'

import { HUNTER_X_HUNTER_ARCHIVE as ARCHIVE } from '~/data/series/hunter-x-hunter/archive'
import type { Unit } from '~/test/gates'

import { readerFor } from './reader.server'

type Pin = [episode: number, chapter: number, value: string, source?: Unit]
type Timeline = [id: string, field: 'ability' | 'nen', pins: Pin[]]

// Fixed scene pins for the reviewed dossiers. Each ability value lists the
// links the character has by then.
const TIMELINES: Timeline[] = [
  // Rows earlier passes left out (#2154).
  ['ging-freecss', 'nen', [[38, 66, 'unknown']]],
  ['squala', 'nen', [[40, 68, 'manipulator', 'chapter']]],
  ['worm', 'nen', [[44, 76, 'unknown']]],
  ['rabid-dog', 'nen', [[44, 76, 'unknown']]],
  ['porcupine', 'nen', [[44, 76, 'unknown']]],
  ['leech', 'nen', [[44, 76, 'unknown']]],
  [
    'feitan',
    'nen',
    [
      [45, 77, 'unknown', 'chapter'],
      [97, 228, 'unknown', 'episode'],
    ],
  ],
  ['zepile', 'nen', [[48, 87, 'unknown']]],
  [
    'phinks',
    'nen',
    [
      [49, 90, 'unknown', 'chapter'],
      [96, 225, 'unknown', 'episode'],
    ],
  ],
  ['nobunaga', 'nen', [[50, 92, 'unknown']]],
  ['silva', 'nen', [[52, 99, 'unknown']]],
  ['giuliano', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['izunavi', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['shedule', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['yuhirai', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['keeney', 'nen', [[148, 381, 'unknown', 'chapter']]],
  ['tenftory', 'nen', [[148, 389, 'unknown', 'chapter']]],
  ['bille', 'nen', [[148, 394, 'conjurer', 'chapter']]],
  ['danjin', 'nen', [[148, 416, 'unknown', 'chapter']]],
  // Kakin, chapters 384–420 (#2173).
  [
    'tserriednich-hui-guo-rou',
    'ability',
    [[148, 385, 'laplace-devil', 'chapter']],
  ],
  ['longhi', 'ability', [[148, 401, 'moonlight-act', 'chapter']]],
  ['longhi', 'nen', [[148, 400, 'unknown', 'chapter']]],
  ['furykov', 'ability', [[148, 415, 'combo-master', 'chapter']]],
  ['theta', 'nen', [[148, 385, 'unknown', 'chapter']]],
  ['salkov', 'nen', [[148, 386, 'unknown', 'chapter']]],
  ['zakuro-custard', 'ability', [[148, 390, 'bloody-mary', 'chapter']]],
  ['zakuro-custard', 'nen', [[148, 390, 'manipulator', 'chapter']]],
  ['lynch-fullbokko', 'ability', [[148, 390, 'body-and-soul', 'chapter']]],
  ['lynch-fullbokko', 'nen', [[148, 390, 'emitter', 'chapter']]],
  ['padaille', 'ability', [[148, 391, 'fistful-of-weapons', 'chapter']]],
  ['padaille', 'nen', [[148, 391, 'conjurer', 'chapter']]],
  ['misha-hao', 'ability', [[148, 392, 'la-vie-en-rose', 'chapter']]],
  ['misha-hao', 'nen', [[148, 392, 'unknown', 'chapter']]],
  ['terebellum', 'ability', [[148, 399, 'sweet-home', 'chapter']]],
  ['terebellum', 'nen', [[148, 399, 'emitter', 'chapter']]],
  ['yokotani', 'ability', [[148, 399, 'lsdf', 'chapter']]],
  ['yokotani', 'nen', [[148, 399, 'conjurer', 'chapter']]],
  ['hinrigh', 'ability', [[148, 390, 'biohazard', 'chapter']]],
  ['hinrigh', 'nen', [[148, 390, 'conjurer', 'chapter']]],
  ['bill', 'ability', [[148, 388, 'erigeron', 'chapter']]],
  ['balsamilco', 'nen', [[148, 417, 'unknown', 'chapter']]],
  ['coventoba', 'nen', [[148, 417, 'unknown', 'chapter']]],
  ['beyond-netero', 'nen', [[148, 401, 'unknown', 'chapter']]],
  ['ladiolus', 'nen', [[148, 386, 'unknown', 'chapter']]],
  ['ladiolus', 'ability', [[148, 388, 'erigeron', 'chapter']]],
  ['maor', 'nen', [[148, 388, 'unknown', 'chapter']]],
  ['maor', 'ability', [[148, 388, 'erigeron', 'chapter']]],
  ['satobi', 'nen', [[148, 388, 'unknown', 'chapter']]],
  ['satobi', 'ability', [[148, 388, 'erigeron', 'chapter']]],
  ['yuri', 'nen', [[148, 388, 'unknown', 'chapter']]],
  ['yuri', 'ability', [[148, 388, 'erigeron', 'chapter']]],
  ['renko', 'nen', [[148, 397, 'unknown', 'chapter']]],
  ['voconte', 'nen', [[148, 393, 'emitter', 'chapter']]],
  ['tevelares', 'nen', [[148, 405, 'enhancer', 'chapter']]],
  ['quorolle', 'nen', [[148, 405, 'emitter', 'chapter']]],
  ['daemon', 'nen', [[148, 405, 'unknown', 'chapter']]],
  ['ridge', 'nen', [[148, 414, 'unknown', 'chapter']]],
  ['kanjidol', 'nen', [[148, 414, 'unknown', 'chapter']]],
  ['saquelle', 'nen', [[148, 415, 'unknown', 'chapter']]],
  // Kakin, chapters 371–383 (#2162).
  ['babimyna', 'nen', [[148, 371, 'unknown', 'chapter']]],
  ['hanzo', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['hanzo', 'ability', [[148, 372, 'hanzo-skill-4', 'chapter']]],
  ['tuffdy', 'nen', [[148, 372, 'unknown', 'chapter']]],
  ['tuffdy', 'ability', [[148, 372, 'the-touch', 'chapter']]],
  ['benjamin-hui-guo-rou', 'nen', [[148, 373, 'unknown', 'chapter']]],
  [
    'benjamin-hui-guo-rou',
    'ability',
    [[148, 373, 'benjamin-baton air-blow secret-window', 'chapter']],
  ],
  ['camilla-hui-guo-rou', 'nen', [[148, 373, 'unknown', 'chapter']]],
  ['camilla-hui-guo-rou', 'ability', [[148, 373, 'cats-name', 'chapter']]],
  ['vincent', 'ability', [[148, 373, 'air-blow', 'chapter']]],
  ['fugetsu-hui-guo-rou', 'ability', [[148, 374, 'magical-worm', 'chapter']]],
  [
    'tserriednich-hui-guo-rou',
    'nen',
    [
      [148, 366, 'unknown', 'chapter'],
      [148, 376, 'specialist', 'chapter'],
    ],
  ],
  [
    'morena',
    'nen',
    [
      [148, 378, 'unknown', 'chapter'],
      [148, 408, 'specialist', 'chapter'],
    ],
  ],
  ['morena', 'ability', [[148, 378, 'contagion', 'chapter']]],
  [
    'luini',
    'nen',
    [
      [148, 378, 'unknown', 'chapter'],
      [148, 393, 'emitter', 'chapter'],
    ],
  ],
  ['rihan', 'nen', [[148, 381, 'unknown', 'chapter']]],
  ['rihan', 'ability', [[148, 381, 'predator', 'chapter']]],
  ['yushohi', 'nen', [[148, 381, 'unknown', 'chapter']]],
  ['yushohi', 'ability', [[148, 381, 'stand-by-me', 'chapter']]],
  [
    'shikaku',
    'nen',
    [
      [148, 382, 'unknown', 'chapter'],
      [148, 388, 'manipulator', 'chapter'],
    ],
  ],
  ['shikaku', 'ability', [[148, 382, 'culdcept', 'chapter']]],
  ['halkenburg-hui-guo-rou', 'nen', [[148, 382, 'unknown', 'chapter']]],
  [
    'halkenburg-hui-guo-rou',
    'ability',
    [[148, 382, 'grimmel-the-dissonance', 'chapter']],
  ],
  ['kacho-hui-guo-rou', 'ability', [[148, 383, 'without-you', 'chapter']]],
  ['melody', 'nen', [[44, 77, 'unknown']]],
  // Kakin, chapters 340–370 (#2097).
  ['mizaistom-nana', 'nen', [[138, 326, 'unknown']]],
  ['mizaistom-nana', 'ability', [[138, 326, 'cross-game']]],
  ['saiyu', 'nen', [[139, 321, 'unknown']]],
  ['saiyu', 'ability', [[139, 321, 'priest-staff']]],
  ['marione', 'nen', [[148, 344, 'unknown', 'chapter']]],
  ['golem', 'nen', [[148, 347, 'unknown', 'chapter']]],
  ['sayird', 'nen', [[148, 361, 'emitter', 'chapter']]],
  ['sayird', 'ability', [[148, 361, 'little-eye', 'chapter']]],
  ['vincent', 'nen', [[148, 364, 'unknown', 'chapter']]],
  [
    'bill',
    'nen',
    [
      [148, 364, 'unknown', 'chapter'],
      [148, 388, 'enhancer', 'chapter'],
    ],
  ],
  ['musse', 'nen', [[148, 366, 'unknown', 'chapter']]],
  ['musse', 'ability', [[148, 366, 'secret-window', 'chapter']]],
  ['oito-hui-guo-rou', 'ability', [[148, 367, 'little-eye', 'chapter']]],
  ['oito-hui-guo-rou', 'nen', [[148, 369, 'unknown', 'chapter']]],
  [
    'furykov',
    'nen',
    [
      [148, 370, 'unknown', 'chapter'],
      [148, 413, 'specialist', 'chapter'],
    ],
  ],
  // Election (#2096).
  ['illumi', 'nen', [[142, 328, 'unknown']]],
  ['illumi', 'ability', [[142, 328, 'needle-people']]],
  ['tsubone', 'nen', [[142, 328, 'unknown']]],
  ['tsubone', 'ability', [[142, 328, 'riders-high']]],
  ['amane', 'nen', [[142, 328, 'unknown']]],
  ['canary', 'nen', [[142, 328, 'unknown']]],
  ['gotoh', 'nen', [[142, 327, 'unknown']]],
  ['gel', 'nen', [[137, 321, 'unknown']]],
  [
    'leorio-paradinight',
    'nen',
    [
      [44, 76, 'unknown', 'chapter'],
      [140, 325, 'unknown', 'episode'],
      [141, 326, 'emitter'],
    ],
  ],
  // Greed Island (#2094).
  [
    'gon-freecss',
    'ability',
    [
      [65, 145, 'rock paper'],
      [82, 193, 'rock paper scissors'],
    ],
  ],
  ['kalluto', 'nen', [[72, 170, 'unknown']]],
  ['binolt', 'ability', [[63, 138, 'scissor-hands']]],
  ['binolt', 'nen', [[63, 138, 'unknown']]],
  [
    'biscuit-krueger',
    'nen',
    [
      [62, 137, 'unknown'],
      [68, 158, 'transmuter', 'chapter'],
    ],
  ],
  [
    'biscuit-krueger',
    'ability',
    [
      [72, 171, 'magical-esthetician'],
      [86, 201, 'magical-esthetician piano-massage'],
    ],
  ],
  [
    'genthru',
    'ability',
    [[65, 144, 'little-flower countdown-bomb', 'chapter']],
  ],
  ['genthru', 'nen', [[65, 144, 'unknown', 'chapter']]],
  ['razor', 'nen', [[67, 145, 'unknown']]],
  ['razor', 'ability', [[69, 161, 'fourteen-devils']]],
  ['tsezguerra', 'nen', [[69, 160, 'unknown']]],
  // Chimera Ant, chapters 186–222 (#2095).
  ['kite', 'nen', [[76, 192, 'unknown']]],
  [
    'kite',
    'ability',
    [
      [76, 193, 'crazy-slots'],
      [83, 196, 'crazy-slots silent-waltz'],
    ],
  ],
  ['pokkle', 'nen', [[79, 190, 'unknown']]],
  [
    'pokkle',
    'ability',
    [
      // Chapter 190 shows both arrows; episode 80 adds the second.
      [79, 190, 'red-arrow', 'episode'],
      [80, 190, 'red-arrow orange-arrow'],
    ],
  ],
  [
    'rammot',
    'nen',
    [
      [82, 194, 'unknown'],
      [84, 198, 'enhancer'],
    ],
  ],
  ['neferpitou', 'nen', [[84, 198, 'specialist']]],
  ['palm-siberia', 'nen', [[86, 200, 'enhancer']]],
  [
    'shoot-mcmahon',
    'nen',
    [
      [86, 200, 'unknown'],
      [90, 212, 'manipulator'],
    ],
  ],
  ['shoot-mcmahon', 'ability', [[90, 212, 'hotel-rafflesia']]],
  ['knov', 'nen', [[86, 202, 'unknown']]],
  ['morel-mackernasey', 'nen', [[86, 202, 'unknown']]],
  ['knuckle-bine', 'nen', [[87, 203, 'unknown']]],
  ['knuckle-bine', 'ability', [[90, 210, 'hakoware']]],
  ['colt', 'nen', [[92, 214, 'unknown']]],
  ['netero', 'nen', [[92, 215, 'unknown']]],
  // Chimera Ant, chapters 223–260 (#2146).
  ['zazan', 'nen', [[96, 224, 'unknown']]],
  ['zazan', 'ability', [[96, 224, 'queen-shot']]],
  ['bonolenov', 'nen', [[96, 225, 'unknown']]],
  [
    'bonolenov',
    'ability',
    [
      // Episode 96 shows both pieces; chapter 225 the first alone.
      [96, 225, 'battle-cantabile-prologue', 'chapter'],
      [96, 227, 'battle-cantabile-prologue battle-cantabile-jupiter'],
      [
        148,
        405,
        'battle-cantabile-prologue battle-cantabile-jupiter metamorphosen',
        'chapter',
      ],
    ],
  ],
  ['phinks', 'ability', [[96, 226, 'ripper-cyclotron']]],
  ['kalluto', 'ability', [[96, 226, 'dance-of-the-serpents-bite']]],
  [
    'shalnark',
    'ability',
    [
      [53, 98, 'black-voice'],
      [96, 227, 'black-voice autopilot'],
    ],
  ],
  ['pike', 'nen', [[97, 227, 'unknown', 'chapter']]],
  ['pike', 'ability', [[97, 227, 'love-shower', 'chapter']]],
  ['feitan', 'ability', [[97, 229, 'pain-packer rising-sun']]],
  ['flutter', 'nen', [[100, 237, 'unknown']]],
  ['flutter', 'ability', [[100, 237, 'satellite-dragonflies super-eye']]],
  ['ikalgo', 'nen', [[101, 238, 'unknown']]],
  ['meleoron', 'nen', [[102, 242, 'unknown']]],
  [
    'meleoron',
    'ability',
    [
      [102, 242, 'perfect-plan', 'chapter'],
      [102, 243, 'perfect-plan gods-accomplice'],
    ],
  ],
  ['cheetu', 'nen', [[103, 245, 'unknown']]],
  ['shaiapouf', 'nen', [[105, 250, 'unknown']]],
  ['hagya', 'nen', [[106, 248, 'unknown']]],
  [
    'hagya',
    'ability',
    [
      [106, 248, 'rental-pod satellite-dragonflies super-eye'],
      [
        107,
        253,
        'rental-pod satellite-dragonflies super-eye inamura tornave',
        'chapter',
      ],
      [
        107,
        254,
        'rental-pod satellite-dragonflies super-eye inamura tornave big-wall',
      ],
    ],
  ],
  [
    'knov',
    'ability',
    [
      [86, 202, 'hide-and-seek'],
      [106, 251, 'hide-and-seek scream'],
    ],
  ],
  ['komugi', 'nen', [[108, 257, 'unknown']]],
  [
    'meruem',
    'nen',
    [
      [108, 257, 'unknown', 'episode'],
      // The manga shows his aura first at chapter 267 (#2147).
      [112, 267, 'unknown', 'chapter'],
    ],
  ],
  // Chimera Ant, chapters 261–318 (#2147).
  [
    'zeno',
    'ability',
    [
      [52, 99, 'dragon-head dragon-lance'],
      [111, 263, 'dragon-head dragon-lance dragon-dive'],
    ],
  ],
  [
    'neferpitou',
    'ability',
    [
      [86, 200, 'doctor-blythe'],
      [111, 264, 'doctor-blythe terpsichora'],
    ],
  ],
  [
    'netero',
    'ability',
    [
      [111, 264, 'hundred-type-guanyin-bodhisattva'],
      // Episode 122 shows both hands; chapter 288 the first alone.
      [122, 288, 'hundred-type-guanyin-bodhisattva first-hand', 'chapter'],
      [122, 290, 'hundred-type-guanyin-bodhisattva first-hand third-hand'],
      [
        125,
        291,
        'hundred-type-guanyin-bodhisattva first-hand third-hand ninety-ninth-hand',
      ],
      [
        126,
        297,
        'hundred-type-guanyin-bodhisattva first-hand third-hand ninety-ninth-hand zero-hand',
      ],
    ],
  ],
  ['menthuthuyoupi', 'nen', [[112, 267, 'unknown']]],
  [
    'shaiapouf',
    'ability',
    [
      [113, 270, 'spiritual-message'],
      [120, 284, 'spiritual-message beelzebub'],
    ],
  ],
  [
    'morel-mackernasey',
    'ability',
    [
      [86, 202, 'deep-purple'],
      [113, 270, 'deep-purple smoky-jail'],
    ],
  ],
  [
    'ikalgo',
    'ability',
    [
      [101, 238, 'fleadom living-dead-dolls'],
      [115, 273, 'fleadom living-dead-dolls satellite-dragonflies'],
      [118, 279, 'fleadom living-dead-dolls satellite-dragonflies super-eye'],
    ],
  ],
  ['welfin', 'nen', [[115, 276, 'unknown']]],
  ['welfin', 'ability', [[115, 276, 'missileman']]],
  ['bloster', 'nen', [[118, 279, 'unknown']]],
  [
    'killua',
    'ability',
    [
      [73, 178, 'lightning-palm', 'chapter'],
      [81, 191, 'thunderbolt', 'episode'],
      [81, 191, 'lightning-palm thunderbolt', 'chapter'],
      [119, 281, 'thunderbolt whirlwind speed-of-lightning', 'episode'],
      [
        119,
        281,
        'lightning-palm thunderbolt whirlwind speed-of-lightning',
        'chapter',
      ],
    ],
  ],
  [
    'palm-siberia',
    'ability',
    [
      [124, 293, 'black-widow'],
      [128, 301, 'black-widow wink-blue'],
    ],
  ],
  [
    'kurapika',
    'ability',
    [
      [40, 68, 'dowsing-chain'],
      [44, 77, 'dowsing-chain chain-jail'],
      [47, 83, 'dowsing-chain chain-jail emperor-time', 'chapter'],
      [
        47,
        84,
        'dowsing-chain chain-jail emperor-time holy-chain judgment-chain',
      ],
      [
        148,
        361,
        'dowsing-chain chain-jail emperor-time holy-chain judgment-chain steal-chain stealth-dolphin',
        'chapter',
      ],
    ],
  ],
  [
    'kurapika',
    'nen',
    [
      [39, 67, 'unknown', 'chapter'],
      [39, 67, 'conjurer', 'episode'],
      [47, 83, 'conjurer', 'chapter'],
    ],
  ],
  ['hisoka', 'ability', [[32, 54, 'bungee-gum texture-surprise']]],
  [
    'hisoka',
    'nen',
    [
      [28, 47, 'unknown'],
      [35, 60, 'transmuter'],
    ],
  ],
  ['zeno', 'nen', [[52, 99, 'unknown']]],
  [
    'gido',
    'ability',
    [
      [29, 49, 'battle-waltz'],
      [30, 50, 'battle-waltz tornado-top'],
      [34, 58, 'battle-waltz tornado-top shotgun-blues'],
    ],
  ],
  [
    'gido',
    'nen',
    [
      [29, 49, 'unknown'],
      [35, 60, 'enhancer'],
    ],
  ],
  ['riehlvelt', 'ability', [[34, 59, 'aura-burst']]],
  ['riehlvelt', 'nen', [[34, 59, 'unknown']]],
  ['kastro', 'ability', [[31, 53, 'tiger-bite-fist']]],
  [
    'kastro',
    'nen',
    [
      [31, 52, 'unknown'],
      [35, 60, 'enhancer'],
    ],
  ],
  ['basho', 'ability', [[40, 68, 'great-hiker']]],
  [
    'basho',
    'nen',
    [
      [40, 68, 'unknown', 'chapter'],
      [40, 68, 'conjurer', 'episode'],
    ],
  ],
  ['baise', 'ability', [[40, 68, 'instant-lover']]],
  [
    'baise',
    'nen',
    [
      [40, 68, 'unknown', 'episode'],
      [40, 68, 'manipulator', 'chapter'],
    ],
  ],
  ['shachmono-tocino', 'ability', [[40, 68, 'eleven-black-children']]],
  [
    'shachmono-tocino',
    'nen',
    [
      [40, 68, 'unknown'],
      [43, 73, 'emitter', 'chapter'],
    ],
  ],
  ['neon-nostrade', 'ability', [[41, 71, 'lovely-ghostwriter']]],
  [
    'neon-nostrade',
    'nen',
    [
      [41, 71, 'unknown'],
      [55, 110, 'specialist', 'chapter'],
    ],
  ],
  ['machi', 'ability', [[41, 71, 'nen-stitches']]],
  [
    'machi',
    'nen',
    [
      [41, 71, 'unknown'],
      [47, 78, 'transmuter', 'chapter'],
    ],
  ],
  ['shizuku', 'ability', [[43, 73, 'blinky']]],
  [
    'shizuku',
    'nen',
    [
      [43, 73, 'unknown'],
      [45, 77, 'conjurer', 'chapter'],
    ],
  ],
  ['uvogin', 'ability', [[44, 76, 'big-bang-impact']]],
  [
    'uvogin',
    'nen',
    [
      [44, 75, 'unknown'],
      [46, 79, 'enhancer', 'chapter'],
    ],
  ],
  ['franklin', 'ability', [[44, 76, 'double-machine-gun']]],
  [
    'franklin',
    'nen',
    [
      [44, 76, 'unknown', 'episode'],
      [44, 76, 'emitter', 'chapter'],
    ],
  ],
  [
    'shalnark',
    'nen',
    [
      [53, 98, 'unknown'],
      [54, 102, 'manipulator', 'chapter'],
    ],
  ],
  ['owl', 'ability', [[45, 77, 'fun-fun-cloth']]],
  ['owl', 'nen', [[45, 77, 'unknown']]],
  ['pakunoda', 'ability', [[56, 112, 'memory-bomb']]],
  [
    'pakunoda',
    'nen',
    [
      [50, 92, 'unknown'],
      [55, 105, 'specialist', 'chapter'],
    ],
  ],
  ['kortopi', 'ability', [[53, 100, 'gallery-fake']]],
  [
    'kortopi',
    'nen',
    [
      [53, 100, 'unknown'],
      [54, 103, 'conjurer', 'chapter'],
    ],
  ],
  [
    'chrollo',
    'ability',
    [
      [54, 97, 'skill-hunter indoor-fish', 'chapter'],
      [54, 99, 'skill-hunter indoor-fish fun-fun-cloth', 'chapter'],
      [54, 104, 'skill-hunter indoor-fish fun-fun-cloth lovely-ghostwriter'],
      [
        148,
        351,
        'skill-hunter indoor-fish fun-fun-cloth lovely-ghostwriter black-voice the-sun-and-moon double-face',
        'chapter',
      ],
      [
        148,
        352,
        'skill-hunter indoor-fish fun-fun-cloth lovely-ghostwriter black-voice the-sun-and-moon double-face gallery-fake order-stamp convert-hands',
        'chapter',
      ],
      [
        148,
        406,
        'skill-hunter indoor-fish fun-fun-cloth lovely-ghostwriter black-voice the-sun-and-moon double-face gallery-fake order-stamp convert-hands love-dial-6700',
        'chapter',
      ],
    ],
  ],
  [
    'chrollo',
    'nen',
    [
      [54, 97, 'unknown'],
      [54, 98, 'specialist', 'chapter'],
    ],
  ],
]

const UNITS: Unit[] = ['episode', 'chapter']

function ownerOf(
  id: string,
): NonNullable<ReturnType<typeof ARCHIVE.getEntity>> {
  const owner = ARCHIVE.getEntity(id)
  if (owner === undefined) {
    throw new Error(`Missing dossier: ${id}`)
  }
  return owner
}

describe.each(TIMELINES)('%s’s %s timeline', (id, field, pins) => {
  it('pins both dates of each step', () => {
    const steps = ARCHIVE.timelines.find(
      (row) => row.owner.id === id && row.field === field,
    )?.timeline
    expect(
      steps?.map(({ episode, chapter }) => [episode, chapter]),
    ).toStrictEqual(pins.map(([episode, chapter]) => [episode, chapter]))
  })

  const cases = UNITS.flatMap((unit) =>
    pins
      .filter((pin) => pin[3] === undefined || pin[3] === unit)
      .map(([episode, chapter, value], index, reached) => ({
        unit,
        at: unit === 'episode' ? episode : chapter,
        before: reached[index - 1]?.[2],
        after: value,
      })),
  )

  it.each(cases)('changes at $unit $at', ({ unit, at, before, after }) => {
    const valueAt = valueIn(id, field, unit)

    expect(valueAt(at - 1)).toStrictEqual(before)
    expect(valueAt(at)).toStrictEqual(after)
  })

  // A pin one medium alone tells must not reach the other: there the value
  // at the same scene is still the one that medium's own pins give.
  const held = pins
    .filter((pin) => pin[3] !== undefined)
    .map(([episode, chapter, value, source]) => {
      const unit: Unit = source === 'episode' ? 'chapter' : 'episode'
      const countOf = (pin: Pin): number =>
        unit === 'episode' ? pin[0] : pin[1]
      const at = unit === 'episode' ? episode : chapter
      const shown = pins.filter(
        (pin) =>
          (pin[3] === undefined || pin[3] === unit) && countOf(pin) <= at,
      )

      return { unit, at, value, still: shown.at(-1)?.[2] }
    })

  it.each(held)('keeps $value out of $unit $at', ({ unit, at, still }) => {
    expect(valueIn(id, field, unit)(at)).toStrictEqual(still)
  })
})

/** What a reader at `count` of one medium sees in a character's field. */
function valueIn(
  id: string,
  field: Timeline[1],
  unit: Unit,
): (count: number) => unknown {
  const owner = ownerOf(id)

  return (count) => {
    const bookmark =
      unit === 'episode' ?
        { mode: 'episode' as const, episode: count }
      : { mode: 'chapter' as const, chapter: count }
    const reader = readerFor(ARCHIVE, bookmark, 'en')
    const value = reader.archive.latestOf(reader, owner, field)
    return Array.isArray(value) ? value.join(' ') : value
  }
}

describe('the chapter table at Rammot’s awakening', () => {
  // His Nen row (82 / 194) is an anchor of both media: episode 82 adapts
  // chapter 192 from page 8 to chapter 194, so the table ends it there
  // (#2095), not at chapter 193.
  it('ends episode 82 at chapter 194', () => {
    expect(ARCHIVE.chapterAtEpisode(82)).toBe(194)
  })
})

describe('the chapter table at Flutter’s first abilities', () => {
  // His Nen and ability rows (100 / 237) are anchors of both media: episode
  // 100 adapts chapters 235 to 237, so the table ends it there (#2146), not
  // at chapter 235.
  it('ends episode 100 at chapter 237', () => {
    expect(ARCHIVE.chapterAtEpisode(100)).toBe(237)
  })
})
